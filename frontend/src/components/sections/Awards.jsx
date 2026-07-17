import awardsData from "../../data/awardsData";
import { SECTION_IDS } from "../../utils/constants";
import ScrollReveal from "../common/ScrollReveal";
import AwardCard from "../cards/AwardCard";
import SectionTitle from "../common/SectionTitle";

function Awards() {
  return (
    <section id={SECTION_IDS.awards} className="section-shell">
      <ScrollReveal variant="fade-right">
      <div className="section-container">
        <SectionTitle
          eyebrow="Awards"
          title="Recognition that adds proof to the work."
          description="Use this section for awards, certificates, competition wins, or recognitions with both image and text support."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {awardsData.map((award) => (
            <AwardCard key={award.id} award={award} />
          ))}
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
}

export default Awards;
