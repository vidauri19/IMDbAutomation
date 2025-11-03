import { Page, Locator } from '@playwright/test';

export default class Top250MoviesPage {
    readonly page: Page;
    readonly movieTitle: Locator;
    readonly movieYear: Locator;


    constructor(page: Page) {
        this.page = page;

        this.movieTitle = page.locator('ul li.ipc-metadata-list-summary-item a.ipc-title-link-wrapper').first()
        this.movieYear = page.locator('ul li.ipc-metadata-list-summary-item .cli-title-metadata-item').first();
    }


    // Click the visible search button (fallback if tests expect an explicit click)
    async getMovieDetails(): Promise<{ title: string; year: string }> {
        const movieTitle = (await this.movieTitle.textContent()) ?? '';
        const movieYear = (await this.movieYear.textContent()) ?? '';
        return { title: movieTitle, year: movieYear };
    }

    async clickFirstMovie(): Promise<void> {
        return this.movieTitle.click();
    }
}
