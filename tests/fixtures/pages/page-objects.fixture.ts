import { mergeTests } from "@playwright/test";
import { test as HomePage } from "./home.fixture";

export const test = mergeTests(HomePage);
