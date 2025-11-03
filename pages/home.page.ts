import { Page, Locator } from '@playwright/test';

export default class HomePage {
    readonly page: Page;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly firstResult: Locator;
    readonly menuButton: Locator;
    readonly top250MoviesLink: Locator;
    dynamicName: string = 'Inception'; // Placeholder for dynamic name in locator

    constructor(page: Page) {
        this.page = page;

        this.searchInput = page.getByRole('textbox', { name: 'Search IMDb' })
        this.searchButton = page.getByRole('button', { name: 'Submit Search' });

        this.firstResult = page.getByRole('link', { name: `${this.dynamicName}` }).first();

        this.menuButton = this.page.getByText('Menu', { exact: true });
        this.top250MoviesLink = this.page.getByText('Top 250 movies', { exact: true });
    }

    // Navigate to the IMDb home page
    async goto(): Promise<void> {
        await this.page.goto('/');
        await this.page.waitForLoadState('networkidle');
    }

    // Perform a search using the header search box and wait for suggestions
    async search(query: string): Promise<void> {
        this.dynamicName = query; // Update dynamic name for locator
        await this.searchInput.click();
        await this.searchInput.fill(query);
        // Wait a short while for autosuggest to populate
        await this.waitForSuggestions();
    }

    async clickSearchButton(): Promise<void> {
        await this.searchButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async waitForSuggestions(timeout = 5000): Promise<void> {
        await this.firstResult.waitFor({ state: 'visible', timeout });
    }

    async clickFirstResult(): Promise<void> {
        return this.firstResult.click();
    }

    async navigateToTop250Movies(): Promise<void> {
        await this.menuButton.click();
        await this.top250MoviesLink.click();
        await this.page.waitForLoadState('networkidle');
    }
}
