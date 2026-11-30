import { motion } from 'motion/react';
import { skillGroups } from '../../data/skills';
import { toolingGroups } from '../../data/tooling';
import { sectionVariants, fadeUpVariant } from '../../styles/motion';
import { layerFor, layers, layerStyle } from '../../lib/layers';
import { DomainIcon } from '../ui/DomainIcon';

// EDA tools that belong under a tab other than Analog; everything else in
// 'EDA Tools' falls through to Analog
const RF_EDA = ['Ansys HFSS'];
const DIGITAL_EDA = ['ModelSim'];

const edaTools = () =>
  toolingGroups.find((g) => g.category === 'EDA Tools')?.items ?? [];

// Domain merge mapping: each domain combines a skill group with relevant tools
const domainMapping = [
  {
    id: 'fabrication',
    label: 'Fabrication',
    skillDomain: 'Fabrication',
    getTools: () =>
      toolingGroups.find((g) => g.category === 'Fabrication Processes')?.items ?? [],
  },
  {
    id: 'rf-test',
    label: 'RF & Test',
    skillDomain: 'RF',
    getTools: () => [
      ...edaTools().filter((item) => RF_EDA.includes(item)),
      ...(toolingGroups.find((g) => g.category === 'Lab Equipment')?.items ?? []),
    ],
  },
  {
    id: 'analog',
    label: 'Analog',
    skillDomain: 'Analog',
    getTools: () =>
      edaTools().filter(
        (item) => !RF_EDA.includes(item) && !DIGITAL_EDA.includes(item)
      ),
  },
  {
    id: 'digital',
    label: 'Digital',
    skillDomain: 'Digital',
    getTools: () => edaTools().filter((item) => DIGITAL_EDA.includes(item)),
  },
] as const;

/**
 * All four domains side by side, each column topped by its layout-layer
 * colour so it matches the project dies. Nothing hides behind tabs.
 */
export function Expertise() {
  return (
    <section className="px-6 py-24">
      <motion.div
        id="expertise"
        role="region"
        aria-label="Expertise"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        <div className="mx-auto max-w-5xl">
          <motion.h2 className="section-heading" variants={fadeUpVariant}>
            Expertise
          </motion.h2>

          <motion.div
            className="expertise-grid mt-12"
            variants={fadeUpVariant}
          >
            {domainMapping.map((domain) => {
              const layer = layerFor(domain.skillDomain);
              const skills = skillGroups.find((g) => g.domain === domain.skillDomain)?.skills ?? [];
              const tools = domain.getTools();
              return (
                <div
                  key={domain.id}
                  className="expertise-col"
                  style={layerStyle(layer)}
                >
                  <span aria-hidden="true" className="expertise-bar layer-fill" data-pattern={layers[layer].pattern} />
                  <span className="expertise-icon">
                    <DomainIcon layer={layer} />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-ink">{domain.label}</h3>
                  <ul className="mt-4 space-y-2 text-[0.9375rem] leading-snug text-ink">
                    {skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                  {tools.length > 0 && (
                    <>
                      <p className="mt-6 text-sm font-medium text-silicon-600">Tools</p>
                      <ul className="mt-2 space-y-1.5 text-sm leading-snug text-silicon-600">
                        {tools.map((tool) => (
                          <li key={tool}>{tool}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              );
            })}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
