import { test } from "@playwright/test";

import { PatientPage } from "./pages/patient.page";

test.describe("Patient onboarding", () => {
  test("patient journey progresses from welcome to intake and dashboard @smoke @regression", async ({
    page,
  }) => {
    const patientPage = new PatientPage(page);

    await page.goto("/app/welcome");
    await patientPage.expectWelcome();
    await patientPage.continueFromWelcomeToGoals();
    await patientPage.expectGoalsStep();
    await patientPage.completeGoals({
      fullName: "Sangram Shinde",
      age: "29",
      state: "Maharashtra",
      heightCm: "172",
      weightKg: "78",
    });
    await patientPage.continueToEligibility();
    await patientPage.expectEligibilityStep();
    await patientPage.completeEligibility();
    await patientPage.continueToIntake();
    await patientPage.expectIntakeAboutYou();
    await patientPage.openPatientNav("Dashboard");
    await patientPage.expectDashboard();
  });
});

