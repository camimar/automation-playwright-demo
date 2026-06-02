import { chromium } from "@playwright/test";

async function globalSetup() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto("https://libro.fm");

  const cookieBanner = await page.$("#cconsent-bar");
  if (cookieBanner) {
    await page.getByRole("button", { name: "Accept all cookies" }).click();
    await page.waitForSelector("#cconsent-bar", { state: "hidden" });
  }

  await browser.close();
}

export default globalSetup;
