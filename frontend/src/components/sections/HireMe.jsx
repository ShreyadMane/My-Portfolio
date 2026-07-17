import profileData from "../../data/profileData";
import { SECTION_IDS } from "../../utils/constants";
import ScrollReveal from "../common/ScrollReveal";

function HireMe() {
  return (
    <section id={SECTION_IDS.hireMe} className="section-shell pt-4">
      <ScrollReveal variant="zoom-in">
      <div className="section-container">
        <div className="rounded-[2.5rem] bg-gradient-to-r from-accent via-accent-secondary to-accent/50 p-[1px] shadow-2xl">
          <div className="rounded-[2.45rem] bg-surface px-8 py-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-accent">Hire Me</p>
            <h2 className="mt-4 text-4xl font-black font-display tracking-tight text-ink sm:text-5xl">
              Ready to contribute to real products and strong teams.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-ink-muted">
              {profileData.availability}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href={`mailto:${profileData.email}`} className="btn bg-accent text-bg border-none hover:bg-accent/80 rounded-full px-7 font-medium">
                Email Me
              </a>
              <a href={profileData.resumeLink} className="btn btn-outline border-white/20 text-ink hover:bg-white/10 hover:border-white/30 rounded-full px-7 font-medium">
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
}

export default HireMe;
