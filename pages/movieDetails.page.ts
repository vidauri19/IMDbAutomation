import { Page, Locator } from '@playwright/test';

export default class Top250MoviesPage {
    readonly page: Page;
    readonly movieTitle: Locator;
    readonly movieYear: Locator;
    readonly ratingElement: Locator;


    constructor(page: Page) {
        this.page = page;

        this.movieTitle = page.getByTestId('hero__primary-text');
        this.movieYear = page.getByTestId('hero__pageTitle').locator('~ ul a').first();
        this.ratingElement = page.getByTestId('hero-rating-bar__aggregate-rating__score').first();
    }


    // Click the visible search button (fallback if tests expect an explicit click)
    async getMovieDetails(): Promise<{ title: string; year: string; rating: string }> {
        const movieTitle = (await this.movieTitle.textContent()) ?? '';
        const movieYear = (await this.movieYear.textContent()) ?? '';
        const ratingText = (await this.ratingElement.textContent()) ?? '';
        return { title: movieTitle, year: movieYear, rating: ratingText };
    }
}
