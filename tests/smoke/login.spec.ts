import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/login-page";

test("VisionX Login Verification with Valid Credentials", async ({ page }, testInfo) => {
  testInfo.annotations.push({ type: 'zephyr', description: 'GEM-T44524'})
  
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.login();

  await expect(page).toHaveURL(/dashboard/);
});

test("VisionX Login Restriction with Invalid Credentials ", async ({ page }, testInfo) => {
  testInfo.annotations.push({ type: 'zephyr', description: 'GEM-T44525'})

  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.login("invalid_user", "wrong_password");

  // Verify error message
  const errorMessage = await loginPage.getErrorMessage();
  expect(errorMessage).toContain("Invalid username or password");
});
