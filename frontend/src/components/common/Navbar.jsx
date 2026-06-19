import { useState } from "react";
import navLinks from "../../data/navLinks";
import profileData from "../../data/profileData";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  function handleMenuToggle() {
    setIsOpen((current) => !current);
  }

  function handleMenuClose() {
    setIsOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="section-container">
        <div className="navbar surface-panel rounded-3xl px-4">
          <div className="navbar-start">
            <a href="#home" className="text-xl font-black tracking-tight text-base-content">
              {profileData.name}
            </a>
          </div>

          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal gap-1 px-1">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="font-medium text-base-content/70 hover:text-primary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="navbar-end hidden gap-3 lg:flex">
            <ThemeToggle />
            <a href={profileData.resumeLink} className="btn btn-primary rounded-full">
              Resume
            </a>
          </div>

          <div className="navbar-end lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="btn btn-ghost btn-circle ml-2"
              aria-label="Toggle menu"
              onClick={handleMenuToggle}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="h-6 w-6 stroke-current"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {isOpen ? (
          <div className="surface-panel mt-3 rounded-3xl p-4 lg:hidden">
            <ul className="menu gap-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} onClick={handleMenuClose}>
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={profileData.resumeLink} className="btn btn-primary mt-2 rounded-full">
                  Resume
                </a>
              </li>
            </ul>
          </div>
        ) : null}
      </div>
    </header>
  );
}

export default Navbar;
