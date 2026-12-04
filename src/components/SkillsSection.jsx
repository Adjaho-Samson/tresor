import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { TechLogo } from './TechIcons';
import { skillGroups } from '../data/portfolio';

export default function SkillsSection() {
  return (
    <section id="competences" className="section-block section-soft">
      <div className="container">
        <SectionHeading
          eyebrow="Compétences"
          title="Des outils éprouvés, maîtrisés en profondeur."
          text="Un socle technique polyvalent couvrant le développement web, les bases de données, le mobile Android et l’environnement système."
        />

        <div className="skills-stack">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.id}
              className="skills-stack-row"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <h3 className="skills-stack-title">{group.title}</h3>
              <div className="skills-stack-logos">
                {group.skills.map((name) => (
                  <div
                    key={name}
                    className="skill-logo"
                    tabIndex={0}
                    role="img"
                    aria-label={name}
                    data-tooltip={name}
                  >
                    <TechLogo name={name} size={44} decorative />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
