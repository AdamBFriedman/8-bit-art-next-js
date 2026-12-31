# 8-Bit Art

A responsive gallery of CSS pixel art built with Next.js.

## Development

Use Node.js 20.9 or later and npm. The `.nvmrc` selects Node.js 24 for local
development and Netlify builds:

```sh
nvm use
npm ci
npm run dev
```

Open http://localhost:3000 to view the gallery.

## Checks

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
npm audit
```

The browser tests run against the production build, so run `npm run build` first.
Type-checking uses TypeScript 7; Next.js and ESLint use the TypeScript 6
compatibility API until they support the TypeScript 7 API.
Dependabot checks npm packages and GitHub Actions weekly. Automatic merging of
patch and minor updates requires repository auto-merge and branch protection
that requires the `build-and-test` CI check.
