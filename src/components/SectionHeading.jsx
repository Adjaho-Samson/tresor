import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, text, index }) {
  return (
    <motion.div className="section-heading" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.65 }}>
      <span className="eyebrow"><span className="eyebrow-mark">{index}</span>{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </motion.div>
  );
}
