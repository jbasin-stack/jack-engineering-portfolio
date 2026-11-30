import { useState } from 'react';
import { motion } from 'motion/react';
import { projects } from '../../data/projects';
import type { Project } from '../../types/data';
import { fadeUpVariant, sectionVariants } from '../../styles/motion';
import { layerFor, layers, layerStyle } from '../../lib/layers';
import { LayerSwatch } from '../ui/LayerSwatch';
import { ProjectDetail } from './ProjectDetail';

// Featured work first, otherwise keep the authored order
const sortedProjects = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured));

/**
 * Projects laid out like identical dies on a reticle: same-size cells,
 * scribe lanes between them, alignment crosses at every die corner.
 */
export function ProjectGrid() {
  const [detailProject, setDetailProject] = useState<Project | null>(null);

  return (
    <motion.section
      id="projects"
      role="region"
      aria-label="Projects"
      className="overflow-x-clip px-6 py-24"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <div className="mx-auto max-w-5xl">
        <motion.h2 className="section-heading" variants={fadeUpVariant}>
          Projects
        </motion.h2>

        <motion.ul className="reticle mt-12" variants={fadeUpVariant}>
          {sortedProjects.map((project) => {
            const layer = layerFor(project.domain);
            return (
              <li key={project.id} className="die">
                <span aria-hidden="true" className="die-mark die-mark-tl" />
                <span aria-hidden="true" className="die-mark die-mark-tr" />
                <span aria-hidden="true" className="die-mark die-mark-bl" />
                <span aria-hidden="true" className="die-mark die-mark-br" />
                <button
                  type="button"
                  onClick={() => setDetailProject(project)}
                  className="die-body group"
                  style={layerStyle(layer)}
                >
                  <span className="die-image">
                    <img
                      src={project.thumbnail}
                      alt=""
                      width={1120}
                      height={630}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-silicon-600">
                      <span className="flex items-center gap-2">
                        <LayerSwatch layer={layer} />
                        {layers[layer].label}
                      </span>
                      {project.status && <span className="status-badge">In progress</span>}
                    </span>
                    <span className="mt-3 font-heading text-lg font-semibold leading-snug text-ink">
                      {project.title}
                    </span>
                    <span className="mt-2 text-sm leading-relaxed text-silicon-600">{project.brief}</span>
                    <span className="mt-auto pt-4 text-sm font-medium text-accent group-hover:underline">
                      Read the write-up
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </motion.ul>

        <ProjectDetail
          project={detailProject}
          open={detailProject !== null}
          onOpenChange={(open) => {
            if (!open) setDetailProject(null);
          }}
        />
      </div>
    </motion.section>
  );
}
