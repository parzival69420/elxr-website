import { processSteps } from "@/lib/content";
import { bottleColors } from "@/lib/bottles";
import WorkVial from "@/components/WorkVial";

export default function Process() {
  return (
    <section id="process" className="work-section cyber-work relative z-10" aria-labelledby="process-title">
      <div className="cyber-grid">
        <p className="cyber-label" aria-hidden="true">Process</p>
        <div className="cyber-work-content">
          <header className="work-heading">
            <h2 id="process-title" className="cyber-title">The making of a good idea.</h2>
            <p>You’ll know what it costs before we start and what happens next at every step.</p>
          </header>
          <ol className="work-list">
            {processSteps.map((step, i) => (
              <li key={step.stage} className="work-case"
                style={{ "--case-color": bottleColors[i] } as React.CSSProperties}>
                <WorkVial index={i} figure={String(i + 1).padStart(2, "0")}
                  label={step.stage} fallback={bottleColors[i]} />
                <div className="work-body">
                  <p className="work-meta">{step.stage}</p>
                  <h3>{step.title}</h3>
                  <dl>
                    <div><dt>Question</dt><dd>{step.question}</dd></div>
                    <div><dt>Approach</dt><dd>{step.action}</dd></div>
                    <div><dt>Delivery</dt><dd className="work-outcome">{step.output}</dd></div>
                  </dl>
                </div>
              </li>
            ))}
          </ol>
          <a href="#contact" className="cyber-link work-cta">Tell us about your project</a>
        </div>
      </div>
    </section>
  );
}
