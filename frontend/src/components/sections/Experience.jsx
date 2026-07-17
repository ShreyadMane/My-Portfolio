import experienceData from "../../data/experienceData";
import { SECTION_IDS } from "../../utils/constants";
import ScrollReveal from "../common/ScrollReveal";
import ExperienceMilestoneCard from "../cards/ExperienceMilestoneCard";
import SectionTitle from "../common/SectionTitle";

function Experience() {
  return (
    <section id={SECTION_IDS.experience} className="section-shell">
      <ScrollReveal variant="fade-left">
      <div className="section-container">
        <SectionTitle
          eyebrow="Experience"
          title="Hands-on work that reflects growth, ownership, and execution."
          description="Use this area for internships, freelance work, training, or strong project-based experience."
        />

        <div className="experience-timeline">
          {experienceData.map((item, index) => (
            <ExperienceMilestoneCard
              key={item.id}
              item={item}
              isLastItem={index === experienceData.length - 1}
            />
          ))}
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
}

export default Experience;
