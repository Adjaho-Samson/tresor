import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export default function SkillBar({ skill, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setCount(skill.level);
      return;
    }

    let frameId;
    const duration = 950;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * skill.level));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, reducedMotion, skill.level]);

  return (
    <motion.article
      ref={ref}
      className="skill-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
    >
      <div className="skill-card-top">
        <div className="skill-card-title">
          <span className="skill-tag">{skill.tag}</span>
          <h3>{skill.name}</h3>
          <p>{skill.label}</p>
        </div>
        <div className="skill-percent" aria-label={`${skill.name} : ${skill.level} pour cent`}>
          <span>{count}</span>
          <small>%</small>
        </div>
      </div>

      <div
        className="skill-progress-track"
        role="progressbar"
        aria-valuenow={skill.level}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Niveau en ${skill.name}`}
      >
        <motion.div
          className="skill-progress-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: reducedMotion ? 0 : 1, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </motion.article>
  );
}
