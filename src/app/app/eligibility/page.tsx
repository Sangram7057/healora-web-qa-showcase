import Link from "next/link";

import { AppShell } from "@/components/app-shell";

const questionGroups = [
  {
    title: "Current treatment context",
    fields: [
      { label: "Have you previously tried a weight-loss or metabolic program?", type: "radio" },
      { label: "Are you taking any prescription medications right now?", type: "radio" },
      { label: "Have you ever stopped a treatment due to side effects?", type: "radio" }
    ]
  },
  {
    title: "Medical history flags",
    fields: [
      { label: "Do you have diabetes, PCOS, thyroid issues, or other hormone-related conditions?", type: "radio" },
      { label: "Have you been told by a doctor that you should avoid certain medications?", type: "radio" },
      { label: "Are you currently pregnant, breastfeeding, or planning pregnancy?", type: "radio" }
    ]
  },
  {
    title: "Safety screening",
    fields: [
      { label: "Any severe symptoms that need urgent attention right now?", type: "radio" },
      { label: "Do you have recent lab reports you can upload in the next step?", type: "radio" },
      { label: "Preferred path if eligible", type: "select" }
    ]
  }
];

const outcomes = [
  "Eligible for India clinician review",
  "Wellness mode with follow-up later",
  "Needs more history before review",
  "Should seek in-person care first"
];

export default function PatientEligibilityPage() {
  return (
    <AppShell
      surface="patient"
      title="Eligibility assessment"
      subtitle="This is the Medvi-style decision step: a short clinical routing screen before the full intake begins."
    >
      <section className="assessment-stage-card assessment-stage-card-wide">
        <div className="assessment-stage-copy">
          <div>
            <span className="patient-kicker">Assessment step 2 of 2</span>
            <h2>Help us decide the safest next step.</h2>
            <p>
              These questions should feel fast but meaningful. They help decide whether a
              person goes into clinician review, wellness mode, or a higher-safety path.
            </p>
          </div>
          <div className="assessment-mini-stat">Expected time: 3 minutes</div>
        </div>

        <div className="assessment-progress-strip">
          <span className="assessment-progress-node">Goals</span>
          <span className="assessment-progress-node assessment-progress-node-active">
            Eligibility
          </span>
          <span className="assessment-progress-node">Intake</span>
          <span className="assessment-progress-node">Review</span>
        </div>
      </section>

      <section className="eligibility-shell assessment-stage-card-wide">
        <div className="eligibility-form-stack">
          <div className="eligibility-question-column">
            {questionGroups.map((group) => (
              <fieldset key={group.title} className="eligibility-group-card">
                <legend>{group.title}</legend>
                <div className="eligibility-question-stack">
                  {group.fields.map((field, index) => (
                    <div key={field.label} className="eligibility-question-card">
                      <strong>{field.label}</strong>

                      {field.type === "select" ? (
                        <label className="field" style={{ marginTop: "0.75rem" }}>
                          <span>Choose one</span>
                          <select defaultValue="doctor-review">
                            <option value="doctor-review">Doctor review if available</option>
                            <option value="wellness">Wellness only for now</option>
                            <option value="not-sure">I am not sure yet</option>
                          </select>
                        </label>
                      ) : (
                        <div className="eligibility-choice-row">
                          <label className="eligibility-choice-pill">
                            <input
                              type="radio"
                              name={`${group.title}-${index}`}
                              value="yes"
                              defaultChecked={index === 0}
                            />
                            <span>Yes</span>
                          </label>
                          <label className="eligibility-choice-pill">
                            <input type="radio" name={`${group.title}-${index}`} value="no" />
                            <span>No</span>
                          </label>
                          <label className="eligibility-choice-pill">
                            <input type="radio" name={`${group.title}-${index}`} value="unsure" />
                            <span>Not sure</span>
                          </label>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>

          <aside className="eligibility-outcome-rail">
            <span className="patient-kicker">Possible outcomes</span>
            <ul className="patient-check-list">
              {outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="eligibility-outcome-note">
              <strong>Build note</strong>
              <p>
                Once wired to backend logic, this step should return a clear route
                decision, save structured answers, and show an immediate status message
                before the full intake begins.
              </p>
            </div>
          </aside>

          <div className="assessment-footer-actions">
            <Link href="/app/onboarding/goals" className="hero-ghost-button">
              Back
            </Link>
            <Link href="/app/intake/about-you" className="hero-primary-button">
              Continue to full intake
            </Link>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
