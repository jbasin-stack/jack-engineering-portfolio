import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import clsx from 'clsx';
import { easing, fadeUpVariant } from '../../styles/motion';
import { milestones } from '../../data/timeline';
import type { TimelineMilestone } from '../../types/data';

/*
 * Weaving timeline.
 * Desktop: the path swings between a node in one half of the grid and a node
 * in the other half; each card sits in the half opposite its node, and the
 * path crosses the centre line only inside the gap between two cards.
 * Mobile: the same path weaves gently inside a narrow left rail.
 *
 * The page scrolls natively. A spring smooths the lit front so mouse-wheel
 * steps don't make it jump, and the front is drawn with pathLength (round
 * caps) so its leading edge follows the curve instead of being cut flat.
 */

const MD_QUERY = '(min-width: 768px)';

type Node = { x: number; y: number; side: 'left' | 'right'; top: number; bottom: number };
type Geometry = { width: number; height: number; nodes: Node[]; path: string };
type Lookup = { total: number; ys: number[]; ls: number[]; nodeLens: number[] };

// Glow stack: wide, faint layers down to a thin solid core give a soft falloff.
const GLOW_DESKTOP = [
  { w: 26, o: 0.05 },
  { w: 16, o: 0.09 },
  { w: 9, o: 0.16 },
  { w: 4.5, o: 0.42 },
  { w: 2.25, o: 1 },
];
const GLOW_MOBILE = [
  { w: 16, o: 0.06 },
  { w: 9, o: 0.12 },
  { w: 4, o: 0.4 },
  { w: 2, o: 1 },
];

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
      // Begin the swing before card A ends and finish it after card B starts.
      // With vertical tangents the path is still near its own side at those
      // points, so it clears both cards and crosses mid-gap.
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

function lengthAtY(ys: number[], ls: number[], y: number) {
  if (y <= ys[0]) return 0;
  if (y >= ys[ys.length - 1]) return ls[ls.length - 1];
  let lo = 0;
  let hi = ys.length - 1;
  while (hi - lo > 1) {
    const m = (lo + hi) >> 1;
    if (ys[m] < y) lo = m;
    else hi = m;
  }
  const t = ys[hi] === ys[lo] ? 0 : (y - ys[lo]) / (ys[hi] - ys[lo]);
  return ls[lo] + t * (ls[hi] - ls[lo]);
}

/** Sample the path so a scroll depth (y) can be turned into a length along it. */
function buildLookup(path: SVGPathElement | null, nodes: Node[]): Lookup | null {
  if (!path || typeof path.getTotalLength !== 'function') return null;
  let total = 0;
  try {
    total = path.getTotalLength();
  } catch {
    return null;
  }
  if (!total) return null;
  const steps = Math.max(200, Math.ceil(total / 8));
  const ys: number[] = [];
  const ls: number[] = [];
  let maxY = -Infinity;
  for (let i = 0; i <= steps; i++) {
    const l = (total * i) / steps;
    // y never decreases along this path; the running max guards float noise
    maxY = Math.max(maxY, path.getPointAtLength(l).y);
    ys.push(maxY);
    ls.push(l);
  }
  const nodeLens = nodes.map((n) => lengthAtY(ys, ls, n.y));
  return { total, ys, ls, nodeLens };
}

export function Timeline() {
  const reduceMotion = !!useReducedMotion();
  const isDesktop = useIsDesktop();
  const trackRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const lookupRef = useRef<Lookup | null>(null);
  const [geo, setGeo] = useState<Geometry>({ width: 0, height: 0, nodes: [], path: '' });
  const [litCount, setLitCount] = useState(0);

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
      const side: Node['side'] = i % 2 === 0 ? 'left' : 'right';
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
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.6, restDelta: 0.0002 });
  const progress = reduceMotion ? scrollYProgress : smooth;

  const litLength = useMotionValue(0);
  const litFraction = useTransform(litLength, (l) => {
    const total = lookupRef.current?.total ?? 0;
    return total ? l / total : 0;
  });
  const litOpacity = useTransform(litLength, (l) => (l < 1 ? 0 : 1));

  // Glowing head that rides the front of the lit path
  const headX = useMotionValue(0);
  const headY = useMotionValue(0);
  const headOpacity = useMotionValue(0);

  const update = useCallback(
    (p: number) => {
      const lk = lookupRef.current;
      const path = pathRef.current;
      if (!lk || !path) return;
      const l = reduceMotion ? lk.total : lengthAtY(lk.ys, lk.ls, Math.min(1, Math.max(0, p)) * geo.height);
      litLength.set(l);
      const pt = path.getPointAtLength(l);
      headX.set(pt.x);
      headY.set(pt.y);
      headOpacity.set(reduceMotion || l < 1 || l > lk.total - 1 ? 0 : 1);
      const n = lk.nodeLens.filter((nl) => nl <= l + 0.5).length;
      setLitCount((prev) => (prev === n ? prev : n));
    },
    [geo.height, headOpacity, headX, headY, litLength, reduceMotion],
  );

  // Rebuild the y → length lookup whenever the path changes, then redraw
  useLayoutEffect(() => {
    lookupRef.current = buildLookup(pathRef.current, geo.nodes);
    update(progress.get());
  }, [geo, progress, update]);

  useMotionValueEvent(progress, 'change', update);

  const glow = isDesktop ? GLOW_DESKTOP : GLOW_MOBILE;
  let previousYear = '';

  return (
    <section id="timeline" className="relative overflow-hidden px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <motion.h2
          className="section-heading"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span aria-hidden="true" className="section-eyebrow">
            03
          </span>
          Timeline
        </motion.h2>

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
              <radialGradient id="tl-head-glow">
                <stop offset="0%" stopColor="var(--color-tl-glow)" stopOpacity="0.45" />
                <stop offset="100%" stopColor="var(--color-tl-glow)" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Unlit track (also the measured reference path) */}
            <path ref={pathRef} d={geo.path} fill="none" strokeWidth={2} className="stroke-tl-track" />

            {/* Lit path */}
            <motion.g fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: litOpacity }}>
              {glow.map((layer) => (
                <motion.path
                  key={layer.w}
                  d={geo.path}
                  strokeWidth={layer.w}
                  strokeOpacity={layer.o}
                  className="stroke-tl-glow"
                  style={{ pathLength: litFraction }}
                />
              ))}
            </motion.g>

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
                    strokeWidth={1.25}
                    strokeDasharray="2 6"
                    strokeLinecap="round"
                    className={clsx(
                      'stroke-tl-leader transition-opacity duration-300',
                      i < litCount ? 'opacity-100' : 'opacity-40',
                    )}
                  />
                );
              })}

            {/* Head glow */}
            <motion.g style={{ x: headX, y: headY, opacity: headOpacity }}>
              <circle r={isDesktop ? 22 : 14} fill="url(#tl-head-glow)" />
              <circle r={isDesktop ? 3.5 : 3} className="fill-tl-glow" />
            </motion.g>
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
                    lit ? 'tl-node-lit scale-100' : 'scale-90',
                  )}
                  style={{ left: node.x, top: node.y }}
                />
                {isDesktop && showYear && (
                  <span
                    className="absolute -translate-y-1/2 font-heading text-5xl font-semibold tabular-nums tracking-tight text-accent lg:text-6xl"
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
                  reduceMotion={reduceMotion}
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
  cardRef: (el: HTMLElement | null) => void;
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
        <span className="mb-3 block font-heading text-3xl font-semibold tabular-nums tracking-tight text-accent md:hidden">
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
          'rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5 md:p-6',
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
            className="mb-5 aspect-[16/10] w-full rounded-lg object-cover ring-1 ring-border"
          />
        )}
        <p className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-accent">
          {milestone.date}
        </p>
        <h3 className="mt-2 text-lg font-semibold leading-snug text-ink md:text-xl">{milestone.title}</h3>
        <p className="mt-2 text-base leading-relaxed text-silicon-600">{milestone.description}</p>
      </motion.article>
    </li>
  );
}
