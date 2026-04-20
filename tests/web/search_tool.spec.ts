import { test, expect } from '@playwright/test';
import { FinancesPage } from '../../pages/finances.page';

// Global hook to capture screenshot on test failure
test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    await page.screenshot({ path: `test-results/${testInfo.title.replace(/[^a-zA-Z0-9]/g, '_')}.png`, fullPage: true });
    console.log(`Screenshot saved for failed test: ${testInfo.title}`);
  }
});

test('searching_for_news_successfully', async ({ page }) => {
  async function isBlueScreen() {
    return await page.getByRole('link', { name: 'Empréstimo Consignado', exact: true }).isVisible().catch(() => false);
  }

  async function openSearchBarWithRecovery() {
    let attempts = 0;
    while (attempts < 5) {
      if (await isBlueScreen()) {
        await page.getByRole('link', { name: 'Empréstimo Consignado', exact: true }).click();
        await page.waitForLoadState('domcontentloaded');
      }
      const lupa = page.getByRole('button', { name: 'Search icon link' });
      try {
        await lupa.waitFor({ state: 'visible', timeout: 5000 });
        await lupa.click();
      } catch {
        attempts++;
        continue;
      }
      return;
    }
    throw new Error('Could not escape blue screen after multiple attempts');
  }

  const financesPage = new FinancesPage(page);
  await financesPage.goto();
  await openSearchBarWithRecovery();
  await page.getByRole('textbox', { name: 'Digite sua busca' }).click();
  await page.getByRole('textbox', { name: 'Digite sua busca' }).fill('dinheiro');
  await page.getByRole('button', { name: 'Pesquisar' }).click();
  await page.getByRole('link', { name: 'Como ganhar dinheiro no Carnaval? Veja ideias para lucrar', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Como ganhar dinheiro no Carnaval? Veja ideias para lucrar' })).toBeVisible();
});


test('invalid_research', async ({ page }) => {
  async function isBlueScreen() {
    return await page.getByRole('link', { name: 'Empréstimo Consignado', exact: true }).isVisible().catch(() => false);
  }

  async function openSearchBarWithRecovery() {
    let attempts = 0;
    while (attempts < 5) {
      if (await isBlueScreen()) {
        await page.getByRole('link', { name: 'Empréstimo Consignado', exact: true }).click();
        await page.waitForLoadState('domcontentloaded');
      }
      const lupa = page.getByRole('button', { name: 'Search icon link' });
      try {
        await lupa.waitFor({ state: 'visible', timeout: 5000 });
        await lupa.click();
      } catch {
        attempts++;
        continue;
      }
      return;
    }
    throw new Error('Could not escape blue screen after multiple attempts');
  }

  const financesPage = new FinancesPage(page);
  await financesPage.goto();
  await openSearchBarWithRecovery();
  const searchBox = page.getByRole('textbox', { name: 'Digite sua busca' });
  await searchBox.click();
  await searchBox.fill('/*-/**-*-*-*-/*-/+*');
  await page.getByRole('button', { name: 'Pesquisar' }).click();
  await expect(page.getByText('Lamentamos, mas nada foi')).toBeVisible();
});

test('news_date_are_not_ordened_with_bluescreen_recovery', async ({ page }) => {
  async function isBlueScreen() {
    return await page.getByRole('link', { name: 'Empréstimo Consignado', exact: true }).isVisible().catch(() => false);
  }

  async function searchNoticiasWithRecovery() {
    let attempts = 0;
    while (attempts < 5) {
      if (await isBlueScreen()) {
        await page.getByRole('link', { name: 'Empréstimo Consignado', exact: true }).click();
        await page.waitForLoadState('domcontentloaded');
      }
      const lupa = page.getByRole('button', { name: 'Search icon link' });
      try {
        await lupa.waitFor({ state: 'visible', timeout: 5000 });
        await lupa.click();
      } catch {
        attempts++;
        continue;
      }
      await page.getByRole('textbox', { name: 'Digite sua busca' }).fill('Notícias');
      await page.getByRole('button', { name: 'Pesquisar' }).click();
      await page.waitForTimeout(1000);
      if (await isBlueScreen()) {
        await page.getByRole('link', { name: 'Empréstimo Consignado', exact: true }).click();
        await page.waitForLoadState('domcontentloaded');
        attempts++;
        continue;
      }
      return;
    }
    throw new Error('Could not escape blue screen after multiple attempts');
  }

  const financesPage = new FinancesPage(page);
  await financesPage.goto();
  await searchNoticiasWithRecovery();

  await page.waitForSelector('span.published[itemprop="datePublished"]');
  const dateLocators = await page.locator('span.published[itemprop="datePublished"]').all();
  const top3Dates = (await Promise.all(dateLocators.slice(0, 3).map(async locator => {
    const text = (await locator.textContent())?.trim();
    return text ?? '';
  })));
  console.log('Captured dates:', top3Dates);
  function parseDateBR(dateStr: string): Date | null {
    if (!dateStr) return null;
    const [day, month, year] = dateStr.split('/').map(Number);
    return new Date(year, month - 1, day);
  }
  let isDescending = true;
  for (let i = 0; i < top3Dates.length - 1; i++) {
    const d1 = parseDateBR(top3Dates[i]);
    const d2 = parseDateBR(top3Dates[i + 1]);
    if (!d1 || !d2 || d1.getTime() < d2.getTime()) {
      isDescending = false;
      break;
    }
  }
  if (!isDescending) {
    console.log('The news articles are not in descending chronological order.');
  }
  expect(isDescending).toBe(true);
});