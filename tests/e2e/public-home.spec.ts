import { test } from "@playwright/test";

import { HomePage } from "./pages/home.page";
import { PatientPage } from "./pages/patient.page";
import { SurfacePage } from "./pages/surface.page";

test.describe("Public entry points", () => {
  test("homepage sends visitors into the patient assessment flow @smoke", async ({ page }) => {
    const homePage = new HomePage(page);
    const patientPage = new PatientPage(page);

    await homePage.goto();
    await homePage.expectLoaded();
    await homePage.startAssessment();
    await patientPage.expectGoalsStep();
  });

  test("marketing entry points route visitors into care journeys @regression", async ({
    page,
  }) => {
    const homePage = new HomePage(page);
    const patientPage = new PatientPage(page);

    await homePage.goto();
    await homePage.openHeroEntry();
    await patientPage.expectWelcome();

    await homePage.goto();
    await homePage.openFeaturedRoute("Open men's care path", /\/app\/welcome$/);
    await patientPage.expectWelcome();

    await homePage.goto();
    await homePage.openFeaturedRoute("Start metabolic assessment", /\/app\/eligibility$/);
    await patientPage.expectEligibilityStep();
  });
});
