import profileData from "../../data/profileData";
import { SECTION_IDS } from "../../utils/constants";

function HireMe() {
  return (
    <section id={SECTION_IDS.hireMe} className="section-shell pt-4">
      <div className="section-container">
        <div className="rounded-[2.5rem] bg-gradient-to-r from-primary to-secondary p-[1px] shadow-2xl">
          <div className="rounded-[2.45rem] bg-base-100/95 px-8 py-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Hire Me</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-base-content sm:text-5xl">
              Ready to contribute to real products and strong teams.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-base-content/70">
              {profileData.availability}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href={`mailto:${profileData.email}`} className="btn btn-primary rounded-full px-7">
                Email Me
              </a>
              <a href={profileData.resumeLink} className="btn btn-outline rounded-full px-7">
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HireMe;
