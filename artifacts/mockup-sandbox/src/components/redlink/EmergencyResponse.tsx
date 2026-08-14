import { useState } from "react";
import { BackButton, PageCard } from "./BrandHeader";

const scenarios = [
  "A student collapses during sports. What is your first priority?",
  "You see serious bleeding. What should the team do?",
  "A fire alarm sounds while someone is injured. What should happen?",
  "A student is unconscious but breathing normally. What should you consider?",
];

const steps = [
  ["01", "STOP", "Stay calm. Do not rush into an unsafe situation."],
  [
    "02",
    "CHECK THE SCENE",
    "Look for fire, electricity, traffic, violence, chemicals and unstable structures.",
  ],
  [
    "03",
    "CALL FOR HELP",
    "Alert a teacher, responsible adult and appropriate emergency services.",
  ],
  [
    "04",
    "ASSESS",
    "Check responsiveness and breathing according to your training.",
  ],
  [
    "05",
    "ASSIGN ROLES",
    "Team Leader · Communication Officer · First-Aid Responder · Safety Controller · Equipment Officer.",
  ],
  [
    "06",
    "RESPOND",
    "Provide only care you are trained and authorized to provide.",
  ],
  [
    "07",
    "HAND OVER",
    "Give emergency responders the important information you have collected.",
  ],
];

export function EmergencyResponse({ onBack }: { onBack: () => void }) {
  const [drill, setDrill] = useState<string | null>(null);

  function runDrill() {
    const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    setDrill(scenario);
  }

  return (
    <main className="container">
      <PageCard>
        <BackButton onClick={onBack} />
        <p className="eyebrow">THE REDLINK EMERGENCY RESPONSE SYSTEM</p>
        <h2>When Everyone Freezes, We Respond</h2>
        <p className="motto">Calm is a skill. Preparation is a team effort.</p>

        <section className="response-box rule-box">
          <p className="eyebrow">REDLINK RULE</p>
          <p className="rule-line">
            STOP → CHECK → CALL → ASSESS → RESPOND → HAND OVER
          </p>
        </section>

        <div className="response-steps">
          {steps.map(([number, title, description]) => (
            <article className="response-step" key={number}>
              <span>{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>

        <section className="response-box golden-rule">
          <p className="eyebrow">GOLDEN RULE</p>
          <h3>Do not become another casualty.</h3>
        </section>

        <button className="button button-green" onClick={runDrill}>
          Run emergency drill
        </button>

        {drill && (
          <div className="challenge-box drill-result">
            <p className="eyebrow">DRILL SCENARIO</p>
            <h3>{drill}</h3>
            <p>
              <strong>REDLINK:</strong> STOP → CHECK SAFETY → CALL → ASSESS →
              RESPOND SAFELY.
            </p>
          </div>
        )}
      </PageCard>
    </main>
  );
}