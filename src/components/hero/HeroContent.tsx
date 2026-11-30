import { motion, type Variants } from 'motion/react';
import { FileText, Github, Linkedin } from 'lucide-react';
import { heroData } from '../../data/hero';
import { easing } from '../../styles/motion';

// Icon lookup for dynamic rendering from data
const iconMap = { Github, Linkedin } as const;

// Stagger container orchestrates children with 200ms delay
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

// Each child fades up from 20px below
const childVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easing.out },
  },
};

export function HeroContent() {
  return (
    <motion.div
      className="text-center"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Tier 1: Name -- largest, uppercase with wide tracking */}
      <motion.h1
        className="font-heading text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-ink"
        variants={childVariants}
      >
        {heroData.name}
      </motion.h1>

      {/* Tier 2: Subtitle -- medium */}
      <motion.p
        className="mt-6 text-[clamp(1.125rem,2.2vw,1.5rem)] font-medium text-ink"
        variants={childVariants}
      >
        {heroData.subtitle}
      </motion.p>

      {/* Tier 3: Narrative -- smaller, lighter weight */}
      <motion.p
        className="mx-auto mt-3 max-w-[38rem] text-[clamp(1rem,1.4vw,1.125rem)] leading-relaxed text-silicon-800"
        variants={childVariants}
      >
        {heroData.narrative}
      </motion.p>

      {/* Social icons row */}
      <motion.div
        className="mt-8 flex items-center justify-center gap-5"
        variants={childVariants}
      >
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cleanroom transition-colors duration-300 hover:bg-accent"
        >
          <FileText size={16} strokeWidth={1.75} aria-hidden="true" />
          Resume
        </a>
        {heroData.socialLinks.map((link) => {
          const Icon = iconMap[link.icon as keyof typeof iconMap];
          return (
            <a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.platform}
              className="text-silicon-800 transition-colors duration-300 hover:text-accent"
            >
              <Icon size={22} strokeWidth={1.5} />
            </a>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
