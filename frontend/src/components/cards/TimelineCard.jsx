function TimelineCard({ item }) {
  return (
    <article className="timeline-card rounded-[2rem] p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-bold font-display text-ink">{item.title}</h3>
          <p className="text-accent">{item.organization}</p>
        </div>
        <span className="badge bg-surface text-ink badge-lg w-fit">{item.duration}</span>
      </div>
      <p className="mt-4 leading-7 text-ink-muted">{item.description}</p>
    </article>
  );
}

export default TimelineCard;
