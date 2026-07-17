import leadershipData from "../../data/leadershipData";
import { SECTION_IDS } from "../../utils/constants";
import ScrollReveal from "../common/ScrollReveal";
import TimelineCard from "../cards/TimelineCard";
import SectionTitle from "../common/SectionTitle";

function Leadership() {
  return (
    <section id={SECTION_IDS.leadership} className="section-shell">
      <ScrollReveal variant="blur-in">
      <div className="section-container">
        <SectionTitle
          eyebrow="Leadership"
          title="Initiatives that show communication, coordination, and trust."
          description="This is where recruiters can quickly see that you can contribute beyond writing code alone."
        />

        <div className="space-y-6">
          {leadershipData.map((item) => (
            <TimelineCard key={item.id} item={item} />
          ))}
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
}

export default Leadership;
