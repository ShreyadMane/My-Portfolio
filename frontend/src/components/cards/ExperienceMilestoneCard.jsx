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
            <h3 className="text-2xl font-black tracking-tight text-base-content sm:text-3xl">{item.title}</h3>

            <div className="flex items-center gap-3 text-primary">
              <FaBriefcase className="shrink-0" />
              <p className="text-lg font-semibold">{item.company}</p>
            </div>
          </div>

          <div className="experience-period-pill">
            <FaCalendarDays className="shrink-0 text-base-content/55" />
            <span>{item.period}</span>
          </div>
        </div>

        <p className="mt-8 max-w-4xl text-lg leading-9 text-base-content/65">{item.description}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <span className="experience-meta-pill">{item.tenure}</span>
          <span className="experience-meta-pill">
            <FaLocationDot className="text-primary" />
            {item.location}
          </span>
        </div>
      </article>
    </div>
  );
}

export default ExperienceMilestoneCard;
