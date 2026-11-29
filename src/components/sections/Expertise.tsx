import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { skillGroups } from '../../data/skills';
import { toolingGroups } from '../../data/tooling';
import { sectionVariants, fadeUpVariant, easing } from '../../styles/motion';
import { AnimatedTabs } from '../ui/AnimatedTabs';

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

// Derive union type from the domain mapping ids
type DomainTabId = (typeof domainMapping)[number]['id'];

// Derive tab list from mapping (data-driven default: first domain)
const tabs = domainMapping.map(({ id, label }) => ({ id, label }));

// Direction-aware slide variants for tab content transitions
// direction: +1 (forward/right) or -1 (backward/left)
// Uses subtle 40px offset with light blur for a buttery smooth feel
const slideVariants = {
  initial: (direction: number) => ({
    x: direction * 40,
    opacity: 0,
    filter: 'blur(4px)',
  }),
  animate: {
    x: 0,
    opacity: 1,
    filter: 'blur(0px)',
  },
  exit: (direction: number) => ({
    x: direction * -40,
    opacity: 0,
    filter: 'blur(4px)',
  }),
};

/** Merged Skills + Tooling section with 4 domain tabs */
export function Expertise() {
  const [activeTab, setActiveTab] = useState<DomainTabId>(domainMapping[0].id);
  const directionRef = useRef(0);

  // Compute slide direction based on tab index delta
  function handleTabChange(newTabId: DomainTabId) {
    const oldIndex = tabs.findIndex((t) => t.id === activeTab);
    const newIndex = tabs.findIndex((t) => t.id === newTabId);
    directionRef.current = newIndex > oldIndex ? 1 : -1;
    setActiveTab(newTabId);
  }

  const activeDomain = domainMapping.find((d) => d.id === activeTab)!;
  const skills =
    skillGroups.find((g) => g.domain === activeDomain.skillDomain)?.skills ?? [];
  const tools = activeDomain.getTools();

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
          <motion.h2
            className="section-heading"
            variants={fadeUpVariant}
          >
            <span aria-hidden="true" className="section-eyebrow">02</span>
            Expertise
          </motion.h2>

          {/* Tab bar */}
          <motion.div className="mt-8" variants={fadeUpVariant}>
            <AnimatedTabs
              tabs={tabs}
              activeTab={activeTab}
              onChange={(id) => handleTabChange(id as DomainTabId)}
            />
          </motion.div>

          {/* Tab content panels */}
          <AnimatePresence mode="wait" custom={directionRef.current}>
            <motion.div
              key={activeTab}
              custom={directionRef.current}
              role="tabpanel"
              id={`panel-${activeTab}`}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3, ease: easing.inOut }}
              className="mt-6 min-h-[200px] rounded-xl backdrop-blur-md bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 p-6"
            >
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {/* Skills column */}
                <div>
                  <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-ink">
                    Skills
                  </h3>
                  <ul className="space-y-2">
                    {skills.map((skill) => (
                      <li key={skill} className="text-silicon-600">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tools & Equipment column */}
                <div>
                  <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-ink">
                    Tools & Equipment
                  </h3>
                  <ul className="space-y-2">
                    {tools.map((tool) => (
                      <li key={tool} className="text-silicon-600">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
