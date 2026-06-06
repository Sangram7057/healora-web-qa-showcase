import Link from "next/link";

import { AppShell } from "@/components/app-shell";

const goalOptions = [
  {
    title: "Weight management",
    body: "A structured path for people trying to lose weight safely and sustainably."
  },
  {
    title: "Metabolic health",
    body: "For people focused on energy, sugar control, and long-term routine changes."
  },
  {
    title: "PCOS support",
    body: "A goal path built around symptoms, hormonal context, and ongoing tracking."
  },
  {
    title: "General wellness",
    body: "For people who want education, habit support, and health organization tools."
  }
];

const unlockItems = [
  "Personalized eligibility routing",
  "Country-aware care recommendations",
  "A shorter intake tailored to your goal",
  "A dashboard experience that matches your path"
];

export default function OnboardingGoalsPage() {
  return (
    <AppShell
      surface="patient"
      title="Start your assessment"
      subtitle="This screen collects the basics we need to route you into the right experience without asking for a full medical intake too early."
    >
      <section className="assessment-stage-card assessment-stage-card-wide">
        <div className="assessment-stage-copy">
          <div>
            <span className="patient-kicker">Assessment step 1 of 2</span>
            <h2>Tell Healora what you want help with first.</h2>
            <p>
              This should feel lightweight: enough detail to route the user well, not a
              giant form dump on the very first page.
            </p>
          </div>

          <div className="assessment-mini-stat">Expected time: 2 minutes</div>
        </div>

        <div className="assessment-progress-strip">
          <span className="assessment-progress-node assessment-progress-node-active">
            Goals
          </span>
          <span className="assessment-progress-node">Eligibility</span>
          <span className="assessment-progress-node">Intake</span>
          <span className="assessment-progress-node">Review</span>
        </div>
      </section>

      <section className="assessment-form-shell assessment-stage-card-wide">
        <div className="assessment-form-grid">
          <div className="assessment-info-rail">
            <span className="patient-kicker">What this step unlocks</span>
            <ul className="patient-check-list">
              {unlockItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="assessment-form-panel">
            <fieldset className="assessment-block">
              <legend>Primary goal</legend>
              <div className="goal-card-grid">
                {goalOptions.map((goal, index) => (
                  <label key={goal.title} className="goal-option-card">
                    <input
                      type="radio"
                      name="goal"
                      value={goal.title}
                      defaultChecked={index === 0}
                    />
                    <span className="goal-option-copy">
                      <strong>{goal.title}</strong>
                      <span>{goal.body}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="assessment-block">
              <legend>Basics</legend>
              <div className="assessment-input-grid">
                <label className="field">
                  <span>Full name</span>
                  <input type="text" placeholder="Your name" />
                </label>
                <label className="field">
                  <span>Age</span>
                  <input type="number" placeholder="29" />
                </label>
                <label className="field">
                  <span>Sex for clinical relevance</span>
                  <select defaultValue="female">
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                    <option value="prefer-not">Prefer not to say</option>
                  </select>
                </label>
                <label className="field">
                  <span>Preferred language</span>
                  <select defaultValue="english">
                    <option value="english">English</option>
                    <option value="hindi">Hindi</option>
                    <option value="marathi">Marathi</option>
                  </select>
                </label>
              </div>
            </fieldset>

            <fieldset className="assessment-block">
              <legend>Location and body metrics</legend>
              <div className="assessment-input-grid">
                <label className="field">
                  <span>Country</span>
                  <select defaultValue="india">
                    <option value="india">India</option>
                    <option value="uae">United Arab Emirates</option>
                    <option value="uk">United Kingdom</option>
                    <option value="other">Other</option>
                  </select>
                </label>
                <label className="field">
                  <span>State or region</span>
                  <input type="text" placeholder="Karnataka" />
                </label>
                <label className="field">
                  <span>Height (cm)</span>
                  <input type="number" placeholder="165" />
                </label>
                <label className="field">
                  <span>Weight (kg)</span>
                  <input type="number" placeholder="74" />
                </label>
              </div>
            </fieldset>
          </div>

          <div className="assessment-footer-actions">
            <Link href="/app/welcome" className="hero-ghost-button">
              Back
            </Link>
            <Link href="/app/eligibility" className="hero-primary-button">
              Continue to eligibility
            </Link>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
