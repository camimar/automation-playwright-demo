import { expect } from "@playwright/test";
import { test } from "@fixtures/pages/page-objects.fixture";

test.describe("Libro.fm - Homepage", () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goto();
  });

  test("should display the logo", async ({ homePage }) => {
    await expect(homePage.logo).toBeVisible();
  });

  test("should display the hero heading", async ({ homePage }) => {
    await expect(homePage.heroHeading).toBeVisible();
  });
});

test.describe("Libro.fm - Search", () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goto();
  });

  test("should show suggestions dropdown when typing", async ({ homePage }) => {
    await homePage.searchFor("harry");
    await expect(homePage.searchDropdown).toBeVisible();
  });

  test("should navigate to search results page", async ({ homePage }) => {
    await homePage.searchFor("harry");
    await homePage.submitSearch();
    await expect(homePage.searchResultsHeading).toBeVisible();
    await expect(homePage.bookGrid).toBeVisible();
  });
});
