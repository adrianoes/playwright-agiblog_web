import { Locator, Page } from '@playwright/test';

export class SearchToolResultsPage {
  readonly page: Page;
  readonly articles: Locator;

  constructor(page: Page) {
    this.page = page;
    this.articles = page.locator('div.ast-row article');
  }

  /**
   * Returns the date strings of the top N visible articles.
   */
  async getTopNDates(n: number): Promise<string[]> {
    const handles = await this.articles.elementHandles();
    const dates: string[] = [];
    for (let i = 0; i < n && i < handles.length; i++) {
      const dateSpan = await handles[i].$('span.published');
      if (!dateSpan) throw new Error('Date not found in article');
      const dateText = (await dateSpan.textContent())?.trim();
      if (!dateText) throw new Error('Date text is empty');
      dates.push(dateText);
    }
    return dates;
  }
}
