import profileData from "../../data/profileData";
import { SECTION_IDS } from "../../utils/constants";
import SectionTitle from "../common/SectionTitle";

function About() {
  return (
    <section id={SECTION_IDS.about} className="section-shell">
      <div className="section-container">
        <SectionTitle
          eyebrow="About"
          title="A developer who enjoys building products people can actually use."
          description="This section gives recruiters and collaborators a quick, human introduction before they explore the work."
        />

        <div className="section-grid gap-8">
          <article className="surface-panel rounded-[2rem] p-8">
            <p className="text-lg leading-8 text-base-content/75">{profileData.about}</p>
          </article>

          <article className="surface-panel rounded-[2rem] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">What I bring</p>
            <ul className="mt-5 space-y-4 text-base-content/75">
              <li>Strong interest in full-stack JavaScript development with practical MERN applications.</li>
              <li>Focus on responsive UI, readable code, and building projects that are easy to maintain.</li>
              <li>Comfortable learning fast, collaborating with teams, and iterating based on feedback.</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

export default About;
