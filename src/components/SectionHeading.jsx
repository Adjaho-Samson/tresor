import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, text, align = 'left', light = false }) {
  return (
    <motion.div
      className={`section-heading align-${align} ${light ? 'is-light' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55 }}
    >
      {eyebrow && (
        <span className="section-eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="section-title">{title}</h2>
      {text && <p className="section-text">{text}</p>}
    </motion.div>
  );
}
