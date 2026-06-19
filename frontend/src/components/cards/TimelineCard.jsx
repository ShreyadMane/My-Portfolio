function TimelineCard({ item }) {
  return (
    <article className="timeline-card rounded-[2rem] p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-bold text-base-content">{item.title}</h3>
          <p className="text-primary">{item.organization}</p>
        </div>
        <span className="badge badge-neutral badge-lg w-fit">{item.duration}</span>
      </div>
      <p className="mt-4 leading-7 text-base-content/70">{item.description}</p>
    </article>
  );
}

export default TimelineCard;
