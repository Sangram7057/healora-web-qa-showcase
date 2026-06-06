import { expect, Page } from "@playwright/test";

export class SurfacePage {
  constructor(private readonly page: Page) {}

  async goto(path: string) {
    await this.page.goto(path);
  }

  async expectTitle(title: string) {
    await expect(this.page.getByRole("heading", { name: title, exact: true })).toBeVisible();
  }

  async expectRouteChip(path: string) {
    await expect(this.page.getByText(path, { exact: true })).toBeVisible();
  }

  async expectActionPill(label: string) {
    await expect(this.page.getByText(label, { exact: true })).toBeVisible();
  }

  async openSurfaceNav(navName: RegExp, linkName: string, expectedPath: RegExp) {
    await this.page.getByRole("navigation", { name: navName }).getByRole("link", {
      name: linkName,
      exact: true,
    }).click();
    await expect(this.page).toHaveURL(expectedPath);
  }
}
