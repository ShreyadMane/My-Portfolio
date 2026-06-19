function SkillCard({ skillGroup }) {
  return (
    <article className="skill-card rounded-[2rem] p-6">
      <h3 className="text-2xl font-bold text-base-content">{skillGroup.category}</h3>
      <p className="mt-3 text-sm leading-6 text-base-content/70">{skillGroup.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {skillGroup.items.map((item) => (
          <span key={item} className="badge badge-primary badge-outline badge-lg px-4 py-3">
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}

export default SkillCard;
