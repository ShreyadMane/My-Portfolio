import React from "react";

const SkillCard = React.memo(function SkillCard({ skillGroup }) {
  return (
    <article className="skill-card rounded-[2rem] p-6">
      <h3 className="text-2xl font-bold font-display text-ink">{skillGroup.category}</h3>
      <p className="mt-3 text-sm leading-6 text-ink-muted">{skillGroup.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {skillGroup.items.map((item) => (
          <span key={item} className="badge border border-accent text-accent bg-transparent badge-lg px-4 py-3">
            {item}
          </span>
        ))}
      </div>
    </article>
  );
});

export default SkillCard;
