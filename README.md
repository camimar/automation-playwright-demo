## Prerequisites

- Node.js (v18 or higher)
- npm

## Installation


1. Install dependencies
   npm install

2. Install Playwright browsers
   npx playwright install

3. Set up environment variables
   cp .env.example .env

   Then edit `.env` and add the credentials (ask the team for the values).

## Running the tests

Run all tests:
   npx playwright test

Run with UI mode:
   npx playwright test --ui

View last test report:
   npx playwright show-report
