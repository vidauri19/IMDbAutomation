# IMDb Automation

An automation project for interacting with IMDb using Node.js.

## Prerequisites

- Node.js (latest LTS version recommended)
- npm (comes with Node.js)

## Installation

1. Clone this repository
2. Install dependencies:
    ```bash
    npm install
    ```

## Running Tests

Execute tests using any of these commands:
```bash
npm test              # Run all tests
npm run test:headed      # Run tests in headed mode
npm run test:debug     # Run tests in debug mode
```

## Test Reports

Generate and view Allure reports:
```bash
npm run allure:generate  # Generate Allure report
npm run allure:serve     # Open report in default browser
```

## Clean Up

Remove generated reports:
```bash
npm run allure:clean       # Remove Allure results
```