import profileData from "../../data/profileData";

function Footer() {
  return (
    <footer className="section-shell pb-10 pt-8">
      <div className="section-container">
        <div className="surface-panel rounded-3xl px-6 py-6 text-center">
          <p className="text-lg font-semibold text-base-content">
            {profileData.name}
          </p>
          <p className="mt-2 text-sm text-base-content/70">
            Built with React, Tailwind CSS, DaisyUI, and a lot of care for clean
            user experience.
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.3em] text-base-content/50">
            {new Date().getFullYear()} shreya Mane. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
