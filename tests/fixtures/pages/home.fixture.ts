import { test as base } from "@playwright/test";
import { HomePage } from "@pageObjects/home.page";

type Fixtures = {
  homePage: HomePage;
};

export const test = base.extend<Fixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
});
