# Jane’s UI Components Etc.

A UI and component library for SvelteKit apps, based on [shadcn-svelte](https://shadcn-svelte.com/) and [bits-ui](https://www.bits-ui.com/).

This project is not intended for general use; rather, it's a way for me to centralize and reuse my UI code across all my projects. The project is designed to fit my specific use cases, and breaking changes may come without warning. You are of course welcome to use this package, or copy some of its code, but I would instead recommend using [shadcn-svelte](https://shadcn-svelte.com/) to build your own library.

## Installing

Include the following in `.npmrc`:

```
@nosuchwinds:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

Include the following in `.env`:

```
GITHUB_TOKEN="op://Personal/Github/yf2dnh7e5wsycpdg2eyz4kigxy"
```

Run:

```bash
op run --env-file="./.env" -- pnpm add @nosuchwinds/unidentified-sv
```

Include the following in `src/routes/layout.css`:

```
@source '../../node_modules/@nosuchwinds/unidentified-sv/dist';
@import '../../node_modules/@nosuchwinds/unidentified-sv/dist/theme.css';
```
