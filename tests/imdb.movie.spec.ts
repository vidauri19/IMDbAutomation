import { test, expect } from '@playwright/test';
import HomePage from '../pages/home.page';
import Top250MoviesPage from '../pages/top250movies.page';
import MovieDetailsPage from '../pages/movieDetails.page';

test('Search and Validate Movie', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();
  await homePage.search('Inception');
  await homePage.clickFirstResult();
  
  // Expect a title "to contain" a substring.
  await expect(homePage.page).toHaveTitle(/Inception/);
});

test('Navigate Top 250 Movies', async ({ page }) => {
  const homePage = new HomePage(page);
  const top250MoviesPage = new Top250MoviesPage(page);
  const movieDetailsPage = new MovieDetailsPage(page);
  await homePage.goto();

  homePage.navigateToTop250Movies();

  const { title, year } = await top250MoviesPage.getMovieDetails();

  top250MoviesPage.clickFirstMovie();

  const { title: movieTitle, year: movieYear , rating: movieRating } = await movieDetailsPage.getMovieDetails();


  expect(title).toContain(movieTitle);
  
  expect(movieRating).toMatch(/9\.\d/);
  expect(movieYear).toContain(year);

});