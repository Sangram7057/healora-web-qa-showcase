import { expect, Page } from "@playwright/test";

type PatientProfile = {
  fullName: string;
  age: string;
  state: string;
  heightCm: string;
  weightKg: string;
};

export class PatientPage {
  constructor(private readonly page: Page) {}

  async expectWelcome() {
    await expect(
      this.page.getByRole("heading", { name: /welcome to healora/i }),
    ).toBeVisible();
  }

  async continueFromWelcomeToGoals() {
    const link = this.page.getByRole("link", { name: /continue to goals/i }).first();
    await expect(link).toHaveAttribute("href", "/app/onboarding/goals");
    await this.page.goto("/app/onboarding/goals");
    await expect(this.page).toHaveURL(/\/app\/onboarding\/goals$/);
  }

  async expectGoalsStep() {
    await expect(
      this.page.getByRole("heading", { name: /start your assessment/i }),
    ).toBeVisible();
    await expect(this.page.getByText(/assessment step 1 of 2/i)).toBeVisible();
  }

  async completeGoals(profile: PatientProfile) {
    await this.page.getByRole("radio", { name: /pcos support/i }).check();
    await this.page.getByRole("textbox", { name: /^full name$/i }).fill(profile.fullName);
    await this.page.getByRole("spinbutton", { name: /^age$/i }).fill(profile.age);
    await this.page.getByRole("textbox", { name: /^state or region$/i }).fill(profile.state);
    await this.page.getByRole("spinbutton", { name: /^height \(cm\)$/i }).fill(profile.heightCm);
    await this.page.getByRole("spinbutton", { name: /^weight \(kg\)$/i }).fill(profile.weightKg);
  }

  async continueToEligibility() {
    const link = this.page.getByRole("link", { name: /continue to eligibility/i });
    await expect(link).toHaveAttribute("href", "/app/eligibility");
    await this.page.goto("/app/eligibility");
    await expect(this.page).toHaveURL(/\/app\/eligibility$/);
  }

  async expectEligibilityStep() {
    await expect(
      this.page.getByRole("heading", { name: /eligibility assessment/i }),
    ).toBeVisible();
    await expect(this.page.getByText(/assessment step 2 of 2/i)).toBeVisible();
  }

  async completeEligibility() {
    const questionCards = this.page.locator(".eligibility-question-card");
    const questionCount = await questionCards.count();

    for (let index = 0; index < questionCount; index += 1) {
      const card = questionCards.nth(index);
      const yesOption = card.getByRole("radio", { name: /^yes$/i });

      if (await yesOption.count()) {
        await yesOption.check();
      }
    }
  }

  async continueToIntake() {
    const link = this.page.getByRole("link", { name: /continue to full intake/i });
    await expect(link).toHaveAttribute("href", "/app/intake/about-you");
    await this.page.goto("/app/intake/about-you");
    await expect(this.page).toHaveURL(/\/app\/intake\/about-you$/);
  }

  async expectIntakeAboutYou() {
    await expect(
      this.page.getByRole("heading", { name: "Intake: About You", exact: true }),
    ).toBeVisible();
    await expect(this.page.getByText("/app/intake/about-you")).toBeVisible();
  }

  async openPatientNav(name: "Dashboard" | "Intake" | "Eligibility" | "Refill" | "Welcome") {
    const expectedPathByName = {
      Dashboard: /\/app\/dashboard$/,
      Intake: /\/app\/intake\/about-you$/,
      Eligibility: /\/app\/eligibility$/,
      Refill: /\/app\/refill$/,
      Welcome: /\/app\/welcome$/,
    } as const;

    await this.page.getByRole("navigation", { name: /patient navigation/i }).getByRole("link", {
      name,
      exact: true,
    }).click();
    await expect(this.page).toHaveURL(expectedPathByName[name]);
  }

  async expectDashboard() {
    await expect(
      this.page.getByRole("heading", { name: /your care dashboard/i }),
    ).toBeVisible();
    await expect(
      this.page.getByRole("link", { name: /continue intake/i }),
    ).toBeVisible();
  }
}
