import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import clsx from 'clsx';
import { easing } from '../../styles/motion';
import { milestones } from '../../data/timeline';
import type { TimelineMilestone } from '../../types/data';

/*
 * Weaving timeline.
 * Desktop: a glowing path swings between a node in one half of the grid and a
 * node in the other half; each card sits in the half opposite its node, and the
 * path only crosses the centre line inside the gap between two cards.
 * Mobile: the same path weaves gently inside a narrow left rail.
 * The page scrolls natively; the path's lit portion is a clip that tracks a
 * line 60% down the viewport. Only transform and opacity animate.
 */

const MD_QUERY = '(min-width: 768px)';

type Node = { x: number; y: number; side: 'left' | 'right'; top: number; bottom: number };
type Geometry = { width: number; height: number; nodes: Node[]; path: string };

function yearOf(date: string) {
  return date.match(/\d{4}/)?.[0] ?? date;
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && !!window.matchMedia?.(MD_QUERY).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia?.(MD_QUERY);
    if (!mq) return;
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return isDesktop;
}

function buildPath(nodes: Node[], height: number, desktop: boolean) {
  if (nodes.length === 0) return '';
  const first = nodes[0];
  const d: string[] = [`M ${first.x} 0`, `L ${first.x} ${first.y}`];
  for (let i = 1; i < nodes.length; i++) {
    const a = nodes[i - 1];
    const b = nodes[i];
    if (desktop) {
      // Start the swing before card A ends and finish it after card B starts.
      // With vertical tangents the path is still within ~30% of its own side
      // at those points, so it clears both cards and crosses mid-gap.
      const reach = Math.min(72, (b.y - a.y) / 3);
      const ys = Math.max(a.y, a.bottom - reach);
      const ye = Math.min(b.y, b.top + reach);
      const mid = (ys + ye) / 2;
      d.push(`L ${a.x} ${ys}`, `C ${a.x} ${mid} ${b.x} ${mid} ${b.x} ${ye}`, `L ${b.x} ${b.y}`);
    } else {
      const mid = (a.y + b.y) / 2;
      d.push(`C ${a.x} ${mid} ${b.x} ${mid} ${b.x} ${b.y}`);
    }
  }
  d.push(`L ${nodes[nodes.length - 1].x} ${height}`);
  return d.join(' ');
}

export function Timeline() {
  const reduceMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const clipId = useId().replace(/:/g, '');
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [geo, setGeo] = useState<Geometry>({ width: 0, height: 0, nodes: [], path: '' });
  const [litCount, setLitCount] = useState(reduceMotion ? milestones.length : 0);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const box = track.getBoundingClientRect();
    const width = box.width;
    const height = track.offsetHeight;
    const nodes: Node[] = cardRefs.current.map((card, i) => {
      const r = card?.getBoundingClientRect();
      const top = r ? r.top - box.top : 0;
      const bottom = r ? r.bottom - box.top : 0;
      const side: Node['side'] = isDesktop ? (i % 2 === 0 ? 'left' : 'right') : i % 2 === 0 ? 'left' : 'right';
      const x = isDesktop ? (side === 'left' ? width * 0.25 : width * 0.75) : side === 'left' ? 10 : 30;
      return { x, y: (top + bottom) / 2, side, top, bottom };
    });
    setGeo({ width, height, nodes, path: buildPath(nodes, height, isDesktop) });
  }, [isDesktop]);

  useLayoutEffect(() => {
    measure();
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(track);
    return () => ro.disconnect();
  }, [measure]);

  // Lit front follows a line 60% down the viewport through the track.
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 60%', 'end 60%'] });
  const clipScale = useTransform(scrollYProgress, (p) => (reduceMotion ? 1 : p));

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (reduceMotion || geo.height === 0) return;
    const front = p * geo.height;
    const n = geo.nodes.filter((node) => node.y <= front + 1).length;
    if (n !== litCount) setLitCount(n);
  });

  useEffect(() => {
    if (reduceMotion) setLitCount(milestones.length);
  }, [reduceMotion]);

  let previousYear = '';

  return (
    <section
      id="timeline"
      className="timeline-band relative overflow-hidden px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold text-tl-heading">Timeline</h2>

        <div ref={trackRef} className="relative mt-16 md:mt-20">
          {/* Path layer */}
          <svg
            aria-hidden="true"
            data-testid="timeline-connector"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            viewBox={`0 0 ${Math.max(geo.width, 1)} ${Math.max(geo.height, 1)}`}
            preserveAspectRatio="none"
          >
            <defs>
              <clipPath id={clipId}>
                <motion.rect
                  x={-40}
                  y={0}
                  width={geo.width + 80}
                  height={geo.height}
                  style={{ scaleY: clipScale, originY: 0, transformBox: 'fill-box' }}
                />
              </clipPath>
            </defs>

            {/* Unlit track */}
            <path d={geo.path} fill="none" strokeWidth={2} className="stroke-tl-track" />

            {/* Lit path: three stacked strokes give the glow without a blur filter */}
            <g clipPath={`url(#${clipId})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d={geo.path} strokeWidth={isDesktop ? 16 : 10} className="stroke-tl-glow opacity-15" />
              <path d={geo.path} strokeWidth={isDesktop ? 7 : 5} className="stroke-tl-glow opacity-40" />
              <path d={geo.path} strokeWidth={2.5} className="stroke-tl-core" />
            </g>

            {/* Dashed leaders from node to card (desktop only) */}
            {isDesktop &&
              geo.nodes.map((node, i) => {
                const toX = node.side === 'left' ? geo.width / 2 + 32 : geo.width / 2 - 32;
                return (
                  <line
                    key={i}
                    x1={node.x + (node.side === 'left' ? 14 : -14)}
                    x2={toX}
                    y1={node.y}
                    y2={node.y}
                    strokeWidth={1}
                    strokeDasharray="2 6"
                    className={clsx(
                      'stroke-tl-leader transition-opacity duration-300',
                      i < litCount ? 'opacity-100' : 'opacity-30',
                    )}
                  />
                );
              })}
          </svg>

          {/* Nodes and year markers */}
          {geo.nodes.map((node, i) => {
            const year = yearOf(milestones[i].date);
            const showYear = i === 0 || year !== yearOf(milestones[i - 1].date);
            const lit = i < litCount;
            return (
              <div key={i} aria-hidden="true">
                <span
                  data-testid="timeline-dot"
                  className={clsx(
                    'tl-node absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[opacity,transform] duration-300',
                    lit ? 'tl-node-lit scale-100 opacity-100' : 'scale-75 opacity-50',
                  )}
                  style={{ left: node.x, top: node.y }}
                />
                {isDesktop && showYear && (
                  <span
                    className={clsx(
                      'absolute -translate-y-1/2 font-heading text-5xl font-bold tabular-nums tracking-tight transition-opacity duration-300 lg:text-6xl',
                      'text-tl-year',
                      lit ? 'opacity-100' : 'opacity-60',
                    )}
                    style={
                      node.side === 'left'
                        ? { right: geo.width - node.x + 32, top: node.y }
                        : { left: node.x + 32, top: node.y }
                    }
                  >
                    {year}
                  </span>
                )}
              </div>
            );
          })}

          {/* Cards */}
          <ol className="relative">
            {milestones.map((milestone, i) => {
              const year = yearOf(milestone.date);
              const showYear = i === 0 || year !== previousYear;
              previousYear = year;
              return (
                <TimelineCard
                  key={milestone.title}
                  milestone={milestone}
                  index={i}
                  showYearMobile={showYear}
                  reduceMotion={!!reduceMotion}
                  cardRef={(el) => {
                    cardRefs.current[i] = el;
                  }}
                />
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({
  milestone,
  index,
  showYearMobile,
  reduceMotion,
  cardRef,
}: {
  milestone: TimelineMilestone;
  index: number;
  showYearMobile: boolean;
  reduceMotion: boolean;
  cardRef: (el: HTMLDivElement | null) => void;
}) {
  const cardOnRight = index % 2 === 0;
  const year = yearOf(milestone.date);

  return (
    <li
      className={clsx(
        'grid grid-cols-1 pl-12 md:grid-cols-2 md:gap-16 md:pl-0',
        index > 0 && 'mt-12 md:mt-24',
      )}
    >
      {showYearMobile && (
        <span className="mb-3 block font-heading text-3xl font-bold tabular-nums tracking-tight text-tl-year md:hidden">
          {year}
        </span>
      )}
      <motion.article
        ref={cardRef}
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, ease: easing.out }}
        className={clsx(
          'tl-card rounded-xl p-4 sm:p-5 md:p-6',
          cardOnRight ? 'md:col-start-2' : 'md:col-start-1 md:row-start-1',
        )}
      >
        {milestone.image && (
          <img
            src={milestone.image}
            alt={milestone.imageAlt ?? milestone.title}
            width={960}
            height={600}
            loading="lazy"
            decoding="async"
            className="tl-image mb-5 aspect-[16/10] w-full rounded-lg object-cover"
          />
        )}
        <p className="text-sm font-medium uppercase tracking-[0.08em] tabular-nums text-tl-date">
          {milestone.date}
        </p>
        <h3 className="mt-2 text-lg font-semibold leading-snug text-tl-title md:text-xl">
          {milestone.title}
        </h3>
        <p className="mt-2 text-base leading-relaxed text-tl-body">{milestone.description}</p>
      </motion.article>
    </li>
  );
}
