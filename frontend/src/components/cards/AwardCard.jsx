import { useState } from "react";
import { FaAward, FaCalendarDays, FaImage } from "react-icons/fa6";

function AwardCard({ award }) {
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <article className="award-card overflow-hidden rounded-[2rem]">
      <div className="award-media">
        {!imageMissing ? (
          <img
            src={award.image}
            alt={award.title}
            className="award-image h-full w-full object-cover"
            onError={() => setImageMissing(true)}
          />
        ) : (
          <div className="award-image-fallback">
            <span className="award-image-icon">
              <FaImage />
            </span>
            <p className="mt-4 text-sm uppercase tracking-[0.28em] text-accent/70">
              Add award image
            </p>
            <p className="mt-2 max-w-xs text-center text-sm leading-6 text-ink-muted/80">
              Place your image in{" "}
              <code className="rounded bg-surface/50 px-2 py-1 text-ink-muted">
                /public/images/awards
              </code>{" "}
              and update the path in the data file.
            </p>
          </div>
        )}
      </div>

      <div className="card-body gap-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <h3 className="text-2xl font-black font-display tracking-tight text-ink">
              {award.title}
            </h3>

            <div className="flex items-center gap-3 text-accent">
              <FaAward className="shrink-0" />
              <p className="font-semibold">{award.issuer}</p>
            </div>
          </div>

          <div className="award-year-pill">
            <FaCalendarDays className="shrink-0 text-ink-muted/80" />
            <span>{award.year}</span>
          </div>
        </div>

        <p className="leading-8 text-ink-muted">{award.description}</p>

        <div className="flex flex-wrap gap-2">
          {award.tags.map((tag) => (
            <span key={tag} className="badge border border-white/20 text-ink-muted badge-lg">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default AwardCard;
