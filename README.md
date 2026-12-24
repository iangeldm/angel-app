<div align="center">

<img src="public/img/logo-ad.png" width="112" height="112" alt="Angel App logo">

# Angel App

### Personal portfolio with a layout inspired by X

[![CI](https://github.com/iangeldm/angel-app/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/iangeldm/angel-app/actions/workflows/ci.yml)
[![Version](https://img.shields.io/badge/version-1.1.0-10B981)](CHANGELOG.md)
[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-Limited_Personal_Use-000000)](LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-iangeldm-FFDD00?logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/iangeldm)

[**Visit the site**](https://angel-app.vercel.app) &nbsp;•&nbsp;
[**Getting started**](#getting-started) &nbsp;•&nbsp;
[**Changelog**](CHANGELOG.md) &nbsp;•&nbsp;
[**Contributing**](CONTRIBUTING.md) &nbsp;•&nbsp;
[**Support**](#support-the-project)

<!-- Preview image: add it here, 880 px wide -->

</div>

---

## What it is

The first portfolio of **Angel De La Torre**: a profile page that reads like a
social network timeline, with posts for the introduction, the technologies and the
projects. The idea comes from Jay's portfolio at Vercel. The current portfolio is
[angel-website](https://github.com/iangeldm/angel-website); this repo stays as it was built.

- **Four pages**: home, projects, contact and a 404 with its own layout.
- **Projects as data**: `src/features/projects/config/projects.ts` holds every project, so adding one doesn't touch components.
- **Contact form** in React with `react-hook-form` and validation in the browser. It is a demo: it does not send the message yet.
- **One configuration file**: `src/config/site.ts` (`SITE`) has the identity, SEO and social links.

## Stack

[Astro](https://astro.build/) generates static pages, and
[React](https://react.dev/) runs only in the contact form.
[Tailwind CSS](https://tailwindcss.com/) does the styling through
`@tailwindcss/vite`, and everything is written in
[TypeScript](https://www.typescriptlang.org/).

## Getting started

Requirements:

- **Node.js** 26.13.0 or later (the version is in `.nvmrc`)
- **pnpm** 12.30.1 (set in `packageManager`; don't use npm or yarn)

```bash
git clone https://github.com/iangeldm/angel-app.git
cd angel-app
pnpm install
pnpm dev
```

| Command               | What it does                                  |
| --------------------- | --------------------------------------------- |
| `pnpm build`          | Production build                              |
| `pnpm dev`            | Development server on `http://localhost:4321` |
| `pnpm preview`        | Serve the production build locally            |
| `pnpm start`          | Serve the production build                    |
| `pnpm check`          | Type check                                    |
| `pnpm sync`           | Regenerate Astro's types                      |
| `pnpm eslint`         | Lint                                          |
| `pnpm eslint:fix`     | Lint and fix                                  |
| `pnpm prettier`       | Format the code                               |
| `pnpm prettier:check` | Check the formatting without writing          |

## Structure

```text
src/
├── components/shared/   header, footer and navigation
├── config/site.ts       identity, SEO and social links
├── features/            home · projects · contact
├── layouts/             base layout and 404 layout
├── pages/               routes
└── styles/              global CSS
```

## Documentation

| Document                                   | Contents                                           |
| ------------------------------------------ | -------------------------------------------------- |
| [`CONTRIBUTING.md`](CONTRIBUTING.md)       | How to contribute: bugs, branches, commits and PRs |
| [`SECURITY.md`](SECURITY.md)               | How to report a vulnerability privately            |
| [`CHANGELOG.md`](CHANGELOG.md)             | History of changes                                 |
| [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) | Code of conduct                                    |

## Support the project

If Angel App is useful to you, you can buy me a coffee or give the repo a star ⭐.

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-Support%20Angel%20App-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/iangeldm)

## License

Limited personal use license: you can fork the code to read it and learn from it.
Commercial use, redistribution and resale need written permission. The full terms
are in [LICENSE](LICENSE).

## Author

**Angel De La Torre**

- GitHub: [@iangeldm](https://github.com/iangeldm)
- LinkedIn: [@iangeldm](https://www.linkedin.com/in/iangeldm)
- X: [@iangeldm](https://x.com/iangeldm)
- Website: [angeldm.dev](https://angeldm.dev)

---

<div align="center">

If anything in this repo helped you, leave a star ⭐

A project by [Angel DM](https://angeldm.dev)

</div>
