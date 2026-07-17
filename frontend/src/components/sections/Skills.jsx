import skillsData from "../../data/skillsData";
import { SECTION_IDS } from "../../utils/constants";
import ScrollReveal from "../common/ScrollReveal";
import SkillCard from "../cards/SkillCard";
import SectionTitle from "../common/SectionTitle";

function Skills() {
  return (
    <section id={SECTION_IDS.skills} className="section-shell">
      <ScrollReveal>
      <div className="section-container">
        <SectionTitle
          eyebrow="Skills"
          title="A toolkit centered around JavaScript and the MERN ecosystem."
          description="The layout is data-driven, so you can keep updating the skill list without changing the section component."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skillsData.map((skillGroup) => (
            <SkillCard key={skillGroup.category} skillGroup={skillGroup} />
          ))}
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
}

export default Skills;
