import { hero, thesis } from "@/lib/content";
import CyberSection, { CyberTitle } from "./cyber/CyberSection";
import { FlaskWire } from "./cyber/Wireframes";
import { IconArrow } from "./cyber/Icons";

export default function Thesis() {
  return (
    <CyberSection id="thesis" label="What we do" wireframe={<FlaskWire />} labelledBy="thesis-title">
      <CyberTitle id="thesis-title">{thesis.emphasis}</CyberTitle>
      <p className="cyber-lead">{thesis.lineOne}</p>
      <p className="cyber-body">{thesis.lineTwo}</p>
      <div className="cyber-actions">
        <a href={hero.primaryCta.href} className="cyber-btn">
          {hero.primaryCta.label} <IconArrow />
        </a>
        <a href="#formula-index" className="cyber-link">
          View all six services
        </a>
      </div>
    </CyberSection>
  );
}
