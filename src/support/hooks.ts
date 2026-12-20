import { Before, After, BeforeAll, AfterAll, Status } from '@cucumber/cucumber';
import { chromium, Browser } from '@playwright/test';
import { CustomWorld } from './custom-world';
import { ConfigReader } from '../utils/config-reader';

let browser: Browser;

BeforeAll(async function () {
  const isHeadless = ConfigReader.getBoolean('headless');
  browser = await chromium.launch({ headless: isHeadless });
});

Before(async function (this: CustomWorld) {
  this.context = await browser.newContext({
    baseURL: ConfigReader.get('base.url')
  });
  this.page = await this.context.newPage();
});

After(async function (this: CustomWorld, { result }) {
  if (result?.status === Status.FAILED && this.page) {
    const img = await this.page.screenshot();
    this.attach(img, 'image/png');
  }
  await this.page?.close();
  await this.context?.close();
});

AfterAll(async function () {
  await browser.close();
});