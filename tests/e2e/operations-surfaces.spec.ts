import { test } from "@playwright/test";

import { SurfacePage } from "./pages/surface.page";

test.describe("Clinician and admin operations", () => {
  test("clinician queue renders the core operational cues @smoke", async ({ page }) => {
    const surfacePage = new SurfacePage(page);

    await surfacePage.goto("/clinic/queue");
    await surfacePage.expectTitle("Clinician Queue");
    await surfacePage.expectRouteChip("/clinic/queue");
    await surfacePage.expectActionPill("Claim case");
    await surfacePage.openSurfaceNav(/clinician navigation/i, "Follow-ups", /\/clinic\/followups$/);
    await surfacePage.expectTitle("Follow-ups");
  });

  test("admin surface keeps login and user operations discoverable @regression", async ({
    page,
  }) => {
    const surfacePage = new SurfacePage(page);

    await surfacePage.goto("/admin/login");
    await surfacePage.expectTitle("Admin Login");
    await surfacePage.expectActionPill("Verify MFA");
    await surfacePage.goto("/admin/users");
    await surfacePage.expectTitle("Users");
    await surfacePage.expectRouteChip("/admin/users");
    await surfacePage.expectActionPill("Lock account");
  });
});
