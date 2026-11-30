import { motion } from 'motion/react';
import type { Paper } from '../../types/data';
import { fadeUpVariant } from '../../styles/motion';

interface PaperRowProps {
  paper: Paper;
  onView: () => void;
}

export function PaperRow({ paper, onView }: PaperRowProps) {
  return (
    <motion.div
      className="flex items-start justify-between gap-6 py-5"
      variants={fadeUpVariant}
    >
      {/* Title and descriptor */}
      <div className="min-w-0 pr-4">
        <span className="block font-heading font-semibold leading-snug text-ink">{paper.title}</span>
        <span className="mt-1 block text-sm text-silicon-600">{paper.descriptor}</span>
      </div>

      {/* View action */}
      <button
        onClick={onView}
        className="shrink-0 cursor-pointer font-medium text-accent hover:underline"
      >
        View
      </button>
    </motion.div>
  );
}
