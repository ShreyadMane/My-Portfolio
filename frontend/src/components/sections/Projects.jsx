import projectsData from "../../data/projectsData";
import { SECTION_IDS } from "../../utils/constants";
import ScrollReveal from "../common/ScrollReveal";
import ProjectCard from "../cards/ProjectCard";
import SectionTitle from "../common/SectionTitle";

function Projects() {
  return (
    <section id={SECTION_IDS.projects} className="section-shell">
      <ScrollReveal variant="zoom-in">
        <div className="section-container">
          <SectionTitle
            eyebrow="Projects"
            title="Selected work that shows design, logic, and full-stack thinking."
            description="Swap the placeholder links and screenshots with your real work and this section is ready for portfolio reviews."
          />

          <div className="grid gap-6 xl:grid-cols-4">
            {projectsData.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

export default Projects;
