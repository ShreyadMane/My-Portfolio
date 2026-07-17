import { useState } from "react";
import { FaCode, FaTerminal } from "react-icons/fa6";
import profileData from "../../data/profileData";
import { SECTION_IDS } from "../../utils/constants";

function Hero() {
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <section id={SECTION_IDS.home} className="section-shell pt-10">
      <div className="section-container">
        <div className="hero-shell">
          <div className="hero-copy space-y-8">
            <span className="pill">Full Stack Developer · MERN</span>
            <div className="space-y-5">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-accent">
                Available for work
              </p>

              <p className="max-w-2xl text-2xl font-semibold text-accent font-display">
                {profileData.role}
              </p>
              <p className="max-w-2xl text-lg leading-8 text-ink-muted">
                {profileData.tagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href={`#${SECTION_IDS.projects}`}
                className="btn bg-accent text-bg border-none hover:bg-accent/80 rounded-full px-7 font-medium"
              >
                View Projects &rarr;
              </a>
              <a
                href={profileData.resumeLink}
                className="btn btn-outline border-white/20 text-ink hover:bg-white/10 hover:border-white/30 rounded-full px-7 font-medium"
              >
                Resume &#x2B13;
              </a>
            </div>

            <div className="flex flex-wrap gap-3">
              {profileData.focusAreas.map((area) => (
                <span key={area} className="hero-chip">
                  {area}
                </span>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {profileData.stats.map((stat) => (
                <div key={stat.label} className="hero-stat">
                  <p className="text-2xl font-black font-display text-accent">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm uppercase tracking-[0.25em] text-ink-muted/80">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-stage">
            <div className="hero-stage-grid" />
            <div className="hero-glow hero-glow-left" />
            <div className="hero-glow hero-glow-right" />
            <div className="hero-line" />
            <div className="hero-orbit" />
            <div className="hero-orbit hero-orbit-delayed" />

            <div className="floating-chip floating-chip-top">React</div>
            <div className="floating-chip floating-chip-middle">Node.js</div>
            <div className="floating-chip floating-chip-bottom">MongoDB</div>

            <div className="hero-portrait-card">
              <div className="hero-portrait-frame">
                {!imageMissing ? (
                  <img
                    src={profileData.heroImage}
                    alt={`${profileData.name} portrait`}
                    className="hero-portrait-image"
                    onError={() => setImageMissing(true)}
                  />
                ) : (
                  <div className="hero-portrait-fallback">
                    <div className="hero-avatar-core">
                      <span>YN</span>
                    </div>
                    <p className="mt-6 text-sm uppercase tracking-[0.35em] text-accent/70">
                      Portrait slot ready
                    </p>
                    <p className="mt-3 max-w-xs text-center text-sm leading-6 text-white/70">
                      Add your image at{" "}
                      <code className="rounded bg-white/10 px-2 py-1 text-white/90">/public/images/hero-avatar.png</code> to show it
                      here with animation.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="hero-insight hero-insight-top">
              <span className="hero-insight-icon">
                <FaTerminal />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-accent/70">
                  Current focus
                </p>
                <p className="mt-2 text-sm leading-6 text-ink-muted">
                  {profileData.intro}
                </p>
              </div>
            </div>

            <div className="hero-insight hero-insight-bottom">
              <span className="hero-insight-icon">
                <FaCode />
              </span>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-accent/70">
                    Location
                  </p>
                  <p className="mt-2 text-sm font-semibold text-ink">
                    {profileData.location}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-accent/70">
                    Email
                  </p>
                  <p className="mt-2 break-all text-sm font-semibold text-ink">
                    {profileData.email}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
