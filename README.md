# express-project-init

Set up a clean Express 5 API in seconds. Pick JavaScript or TypeScript, optional environment validation, your linter, and your formatter. Then run it.

https://github.com/user-attachments/assets/7d4d2bf1-81c5-46ff-aa06-72ec2f9697af

## Quick start

Requires Node.js 20 or newer.

```bash
npx express-project-init@latest
```

It asks seven quick questions:

1. Project name
2. JavaScript or TypeScript
3. Central error handling
4. Environment validation (None, Joi, or Zod)
5. Linter
6. Formatter
7. Install dependencies

Then:

```bash
cd my-api
npm run dev
```

Open <http://localhost:3000/health>.

Use `.` as the project name to set up in the current folder. Existing files are never overwritten.

## What you get

- A small Express 5 API with a `/health` route
- JavaScript or TypeScript
- Optional central error handling with one response format
- Optional environment validation with Joi or Zod, plus dotenv
- ESLint, Biome, or Oxlint
- Prettier or Biome
- Real config files, dependencies, and npm scripts
- Dependencies installed for you, if you want

TypeScript projects also get `tsconfig.json` and `npm run typecheck`.

## Environment variables

Choose Joi or Zod to get `src/config/env.ts` (or `src/config/env.js`). It loads `.env` with dotenv and validates these values at startup:

| Variable | Default | Accepted values |
| --- | --- | --- |
| `PORT` | `3000` | Any number |
| `BASE_URL` | `http://localhost:3000` | Any valid URL |
| `NODE_ENV` | `development` | `development`, `production`, `testing` |

Create a `.env` file to override the defaults. Invalid values stop the server with a clear error. `.env` is already in `.gitignore`.

If you choose None, the base server keeps using `process.env.PORT` with a `3000` fallback and no extra dependencies are added.

## Scripts

The scripts you get depend on your choices.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the API and watch for changes |
| `npm start` | Run the API |
| `npm run lint` | Check your code |
| `npm run format` | Format your code |
| `npm run typecheck` | Check TypeScript types |

## Publish

Commit your changes first. If this version is already on npm, bump it with `npm version patch` before publishing.

```bash
npm login
npm pack --dry-run   # check what goes into the package
npm publish
npm view express-project-init version
```

`npm publish` builds the package first.

## License

[MIT](LICENSE.md) © 2026 Raunak Ray
