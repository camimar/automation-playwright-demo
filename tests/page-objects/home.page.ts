import { Page, Locator } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly logo: Locator;
  readonly heroHeading: Locator;
  readonly searchInput: Locator;
  readonly searchDropdown: Locator;
  readonly searchResultsHeading: Locator;
  readonly bookGrid: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logo = page.locator("nav#navigation-main img.navigation__logo");
    this.heroHeading = page.locator("h1.hugest");
    this.searchInput = page
      .locator("#search-form__desktop input.tt-input")
      .first();
    this.searchDropdown = page
      .locator("#search-form__desktop span.tt-dropdown-menu")
      .first();
    this.searchResultsHeading = page.getByRole("heading", {
      name: /Search results for/,
    });
    this.bookGrid = page.locator("div.book-grid");
  }

  async goto() {
    await this.page.goto(process.env.BASE_URL!);
  }

  async searchFor(term: string) {
    await this.searchInput.fill(term);
  }

  async submitSearch() {
    await this.searchInput.press("Enter");
    await this.page.waitForURL("**/search**");
  }
}
