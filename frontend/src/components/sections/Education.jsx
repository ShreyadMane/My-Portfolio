import educationData from "../../data/educationData";
import { SECTION_IDS } from "../../utils/constants";
import ScrollReveal from "../common/ScrollReveal";
import TimelineCard from "../cards/TimelineCard";
import SectionTitle from "../common/SectionTitle";

function Education() {
  return (
    <section id={SECTION_IDS.education} className="section-shell">
      <ScrollReveal variant="fade-left">
      <div className="section-container">
        <SectionTitle
          eyebrow="Education"
          title="Academic background that supports the technical journey."
          description="Keep this concise and focused on the most relevant degree, coursework, or achievements."
        />

        <div className="space-y-6">
          {educationData.map((item) => (
            <TimelineCard key={item.id} item={item} />
          ))}
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
}

export default Education;
