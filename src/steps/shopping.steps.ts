import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/custom-world';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { ConfigReader } from '../utils/config-reader';

Given('I am on the SauceDemo login page', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page!);
  await loginPage.goto();
});

When('I login with valid credentials', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page!);
  const user = ConfigReader.get('standard.user');
  const pass = ConfigReader.get('password');
  await loginPage.login(user, pass);
});

When('I login with username {string} and password {string}', async function (this: CustomWorld, username: string, pass: string) {
  const loginPage = new LoginPage(this.page!);
  await loginPage.login(username, pass);
});

Then('I should see the {string} page', async function (this: CustomWorld, title: string) {
  const inventoryPage = new InventoryPage(this.page!);
  await expect(inventoryPage.pageTitle).toHaveText(title);
});

When('I add {string} to the cart', async function (this: CustomWorld, itemSlug: string) {
  const inventoryPage = new InventoryPage(this.page!);
  await inventoryPage.addItemToCart(itemSlug);
});

Then('the cart badge should show {string}', async function (this: CustomWorld, count: string) {
  const inventoryPage = new InventoryPage(this.page!);
  await expect(inventoryPage.cartBadge).toHaveText(count);
});

Then('I should see an error message containing {string}', async function (this: CustomWorld, expectedText: string) {
  const loginPage = new LoginPage(this.page!);
  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toContainText(expectedText);
});