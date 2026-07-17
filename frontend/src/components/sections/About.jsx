import profileData from "../../data/profileData";
import { SECTION_IDS } from "../../utils/constants";
import ScrollReveal from "../common/ScrollReveal";
import SectionTitle from "../common/SectionTitle";

function About() {
  return (
    <section id={SECTION_IDS.about} className="section-shell">
      <ScrollReveal variant="fade-right">
      <div className="section-container">
        <SectionTitle
          eyebrow="About"
          title="A developer who enjoys building products people can actually use."
          description="Combining technical curiosity with a focus on user experience to build impactful software."
        />

        <div className="section-grid gap-8">
          <article className="surface-panel rounded-[2rem] p-8">
            <p className="text-lg leading-8 text-ink-muted">{profileData.about}</p>
          </article>

          <article className="surface-panel rounded-[2rem] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">What I Bring</p>
            <ul className="mt-5 space-y-4 text-ink-muted list-disc pl-5 marker:text-accent/50">
              <li>Architected and delivered responsive frontend features using React, directly impacting user engagement metrics.</li>
              <li>Optimized full-stack data flows in Node.js, reducing latency for critical application workflows.</li>
              <li>Collaborated with cross-functional teams to refactor legacy components into maintainable, scalable architectures.</li>
            </ul>
          </article>
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
}

export default About;
