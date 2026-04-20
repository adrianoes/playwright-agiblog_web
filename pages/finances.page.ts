import { Locator, Page } from '@playwright/test';
import { BLOG_FINANCES_URL } from '../tests/support/urls';

export class FinancesPage {
  readonly page: Page;
  readonly searchIcon: Locator;
  readonly searchIconAlt1: Locator;
  readonly searchIconAlt2: Locator;
  readonly searchIconAlt3: Locator;
  readonly searchIconAlt4: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchIcon = this.page.locator("div[class='ast-builder-grid-row ast-builder-grid-row-has-sides ast-grid-center-col-layout'] span[class='ahfb-svg-iconset ast-inline-flex svg-baseline'] svg");
    this.searchIconAlt1 = this.page.locator("//div[@class='ast-builder-grid-row ast-builder-grid-row-has-sides ast-grid-center-col-layout']//span[@class='ahfb-svg-iconset ast-inline-flex svg-baseline']//*[name()='svg']");
    this.searchIconAlt2 = this.page.locator('(//*[name()=\"svg\"])[34]');
    this.searchIconAlt3 = this.page.locator('#ast-desktop-header > div > div > div > div > div > div.site-header-primary-section-right.site-header-section.ast-flex.ast-grid-right-section > div.ast-builder-layout-element.ast-flex.site-header-focus-item.ast-header-search > div.ast-search-icon > a > span > span > svg > path');
    this.searchIconAlt4 = this.page.locator('(//*[name()=\"svg\"])[34]/*[name()=\"path\"]');
    this.searchInput = page.locator('#ast-seach-full-screen-form > div.ast-search-wrapper > div.ast-container > form.search-form > fieldset > label.text > input.search-field');
    this.searchButton = page.locator('button#search_submit');
  }

  async goto() {
    await this.page.goto(BLOG_FINANCES_URL);
  }

  async openSearchBar() {
    const viewport = await this.page.viewportSize();
    if (!viewport) {
      throw new Error('Viewport size is not available.');
    }
    const { width, height } = viewport;
    const clickX = Math.round(width * 0.128);
    const clickY = Math.round(height * 0.015);
    let searchBarVisible = false;
    try {
      await this.page.mouse.click(clickX, clickY);
      await this.searchInput.waitFor({ state: 'visible', timeout: 3000 });
      searchBarVisible = true;
    } catch (e) {
      try {
        await this.searchIcon.first().click({ timeout: 3000 });
        await this.searchInput.waitFor({ state: 'visible', timeout: 3000 });
        searchBarVisible = true;
      } catch (e2) {
        try {
          await this.searchIconAlt1.first().click({ timeout: 3000 });
          await this.searchInput.waitFor({ state: 'visible', timeout: 3000 });
          searchBarVisible = true;
        } catch (e3) {
          throw new Error('Could not open the search bar (lupa) by any method.');
        }
      }
    }
  }

  async search(term: string) {
    await this.searchInput.fill(term);
    await this.searchButton.waitFor({ state: 'visible' });
    await this.searchButton.click();
  }
}
