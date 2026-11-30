import { motion } from 'motion/react';
import { builds, outdoors } from '../../data/offTheClock';
import { fadeUpVariant, sectionVariants } from '../../styles/motion';

/** Hobbies: outdoors and photography, then things built for fun. */
export function OffTheClock() {
  const hasPhotos = outdoors.photos.length > 0;

  return (
    <motion.section
      id="off-the-clock"
      aria-label="Off the clock"
      className="px-6 py-24"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      <div className="mx-auto max-w-5xl">
        <motion.h2 className="section-heading" variants={fadeUpVariant}>
          Off the clock
        </motion.h2>

        <motion.div className="mt-8 max-w-[38rem] space-y-3 text-lg leading-relaxed text-silicon-600" variants={fadeUpVariant}>
          {outdoors.text.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </motion.div>

        {hasPhotos && (
          <motion.ul className="contact-sheet mt-10" variants={fadeUpVariant}>
            {outdoors.photos.map((photo) => (
              <li key={photo.src}>
                <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
              </li>
            ))}
          </motion.ul>
        )}

        <motion.h3 className="mt-16 font-heading text-xl font-semibold text-ink" variants={fadeUpVariant}>
          Built for fun
        </motion.h3>

        <motion.dl className="mt-4 border-t border-border" variants={fadeUpVariant}>
          {builds.map((build) => (
            <div
              key={build.name}
              className="grid grid-cols-1 gap-1 border-b border-border py-5 md:grid-cols-[13rem_1fr_auto] md:gap-8"
            >
              <dt className="font-heading font-semibold text-ink">{build.name}</dt>
              <dd className="leading-relaxed text-silicon-600">{build.description}</dd>
              <dd className="font-mono text-sm text-silicon-600 md:whitespace-nowrap md:text-right">{build.stack}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </motion.section>
  );
}
