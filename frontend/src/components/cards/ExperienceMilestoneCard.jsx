import { FaBriefcase, FaCalendarDays, FaLocationDot } from "react-icons/fa6";

function ExperienceMilestoneCard({ item, isLastItem = false }) {
  return (
    <div className={`experience-milestone ${isLastItem ? "experience-milestone-last" : ""}`}>
      <div className="experience-rail">
        <span className={`experience-dot ${item.active ? "experience-dot-active" : ""}`} />
      </div>

      <article className="experience-card">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3">
            <h3 className="text-2xl font-black font-display tracking-tight text-ink sm:text-3xl">{item.title}</h3>

            <div className="flex items-center gap-3 text-accent">
              <FaBriefcase className="shrink-0" />
              <p className="text-lg font-semibold">{item.company}</p>
            </div>
          </div>

          <div className="experience-period-pill">
            <FaCalendarDays className="shrink-0 text-ink-muted/80" />
            <span>{item.period}</span>
          </div>
        </div>

        <ul className="mt-8 max-w-4xl space-y-3 text-lg leading-8 text-ink-muted list-disc pl-5 marker:text-accent/50">
          {item.bullets?.map((bullet, idx) => (
            <li key={idx}>{bullet}</li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <span className="experience-meta-pill">{item.tenure}</span>
          <span className="experience-meta-pill">
            <FaLocationDot className="text-accent" />
            {item.location}
          </span>
        </div>
      </article>
    </div>
  );
}

export default ExperienceMilestoneCard;
