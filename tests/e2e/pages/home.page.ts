import { expect, Page } from "@playwright/test";

export class HomePage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto("/");
  }

  async expectLoaded() {
    await expect(
      this.page.getByRole("heading", { name: /digital care, shaped for real routines/i }),
    ).toBeVisible();
    await expect(
      this.page.getByRole("link", { name: /start your assessment/i }),
    ).toBeVisible();
  }

  async startAssessment() {
    await this.page.getByRole("link", { name: /start your assessment/i }).click();
    await expect(this.page).toHaveURL(/\/app\/onboarding\/goals$/);
  }

  async openHeroEntry() {
    await this.page.getByRole("link", { name: /open care paths/i }).click();
    await expect(this.page).toHaveURL(/\/app\/welcome$/);
  }

  async openFeaturedRoute(linkName: string, expectedPath: RegExp) {
    await this.page.getByRole("link", { name: linkName, exact: true }).click();
    await expect(this.page).toHaveURL(expectedPath);
  }
}
