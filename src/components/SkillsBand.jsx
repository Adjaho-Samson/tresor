const domains = [
  'Développement web',
  'Applications Android',
  'Sites vitrines',
  'Portfolios professionnels',
  'Solutions sur mesure',
  'Bases de données',
  'Accompagnement numérique',
];

export default function SkillsBand() {
  const items = [...domains, ...domains];
  return (
    <section className="skills-band" aria-label="Domaines de compétence">
      <p className="sr-only">
        Domaines de compétence : {domains.join(', ')}. Des solutions numériques claires et fiables,
        pensées pour des besoins réels.
      </p>
      <div className="skills-band-track" aria-hidden="true">
        {items.map((domain, i) => (
          <span className="skills-band-item" key={`${domain}-${i}`}>
            {domain}
            <span className="skills-band-sep">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
