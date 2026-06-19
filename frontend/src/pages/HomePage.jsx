import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Awards from "../components/sections/Awards";
import Contact from "../components/sections/Contact";
import Education from "../components/sections/Education";
import Experience from "../components/sections/Experience";
import HireMe from "../components/sections/HireMe";
import Leadership from "../components/sections/Leadership";
import Projects from "../components/sections/Projects";
import Skills from "../components/sections/Skills";

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Leadership />
      <Awards />
      <Contact />
      <HireMe />
    </>
  );
}

export default HomePage;
