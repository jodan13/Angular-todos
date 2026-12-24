# MyDreamApp

This Angular 22 project uses standalone components and signals. Use Node 24.15 or later in the 24.x line. Install with `npm ci` and start the development server with `npm start`. The application reads sample todos from JSONPlaceholder.

Run `npm test` for Vitest and `npm run lint` for ESLint. Run `npm run build` to generate the production files in `dist/my-dream-app`.

For the offline browser test, use a local Chromium executable via `CHROME_BIN` or a Playwright-managed Chromium. Run `npm run e2e` after building. Playwright serves the built files through request interception and substitutes synthetic API data.
