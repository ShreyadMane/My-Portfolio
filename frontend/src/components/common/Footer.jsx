import profileData from "../../data/profileData";

function Footer() {
  return (
    <footer className="section-shell pb-10 pt-8">
      <div className="section-container">
        <div className="surface-panel rounded-3xl px-6 py-6 text-center">
          <p className="text-lg font-semibold text-ink font-display">
            {profileData.name}
          </p>
          <p className="mt-2 text-sm text-ink-muted">
            Built with React, Tailwind CSS, and a lot of care for clean
            user experience.
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.3em] text-ink-muted/80">
            {new Date().getFullYear()} Shreya Mane. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
