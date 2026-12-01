# pras_play — Riaj Hasan

My personal portfolio and blog. I use this space to introduce my work, publish development notes, and document things I learn while building for the web.

The site is built with Astro, Tailwind CSS v4, and a small React island for the article Like button. Most pages are generated as static HTML; client-side JavaScript is only used where it adds a real interaction.

**Live site:** [https://coder-pranto.github.io/riaj-hasan-portfolio/](https://coder-pranto.github.io/riaj-hasan-portfolio/)

> The URL becomes active after the repository is pushed and the first GitHub Pages deployment succeeds.

## Tech stack

- **Astro 7** — static site generation, file-based routing, and content collections
- **Tailwind CSS 4** — utility-first styling through the official Vite plugin
- **React 19** — the interactive Like button island
- **JavaScript** — project configuration, content setup, and site data
- **Markdown + Zod** — blog content and frontmatter validation
- **GitHub Actions** — automated build and deployment to GitHub Pages

## Getting started

### Requirements

- Node.js `22.23.4` or newer (Node.js 24 is recommended)
- npm
- Git

The repository includes an `.nvmrc` file for Node.js 24. The GitHub Actions workflow reads this file when setting up Node.js.

### Install dependencies

```bash
npm install
```

This generates the npm lockfile for your local npm version. Commit the generated `package-lock.json` so local builds and GitHub Actions use the same dependency tree.

### Start the development server

```bash
npm run dev
```

Astro starts the local server at `http://localhost:4321` by default.

### Build and preview

```bash
npm run build
npm run preview
```

The production-ready static site is generated in `dist/`.

## Project structure

```text
riaj-hasan-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml       # GitHub Pages deployment workflow
├── .vscode/                 # Recommended editor settings
├── public/                  # Files copied directly to the build output
├── src/
│   ├── components/          # Header, Footer, PostCard, and LikeButton
│   ├── data/
│   │   ├── blog/            # Markdown articles
│   │   └── site.js          # Personal details and public profile links
│   ├── layouts/             # Shared page layout and metadata
│   ├── pages/               # File-based routes
│   │   ├── blog/
│   │   │   ├── index.astro
│   │   │   └── [id].astro
│   │   ├── 404.astro
│   │   ├── about.astro
│   │   └── index.astro
│   ├── styles/
│   │   └── global.css       # Tailwind v4 entry point and design tokens
│   ├── utils/
│   │   └── paths.js         # Base-aware internal links for GitHub Pages
│   └── content.config.js    # Blog collection and frontmatter schema
├── astro.config.mjs
├── package.json
└── README.md
```

## Add a blog post

1. Create a Markdown file inside `src/data/blog/`.
2. Add the required frontmatter fields: `title`, `description`, `pubDate`, and `tags`.
3. Write the article below the frontmatter.
4. Run `npm run build` to validate the content and generate its page.

Example:

```md
---
title: "A practical note on Astro"
description: "What I learned while building with Astro."
pubDate: 2026-12-01
tags: ["astro", "web-development"]
---

Write the article here.
```

The collection schema in `src/content.config.js` validates the frontmatter during the build.

## Deploy to GitHub Pages

This repository is configured for the GitHub Pages project URL:

`https://coder-pranto.github.io/riaj-hasan-portfolio/`

The workflow at `.github/workflows/deploy.yml` installs dependencies, builds the site, uploads `dist/`, and deploys it whenever a commit is pushed to `main`.

### First-time setup

1. Create a GitHub repository named **`riaj-hasan-portfolio`** under the `Coder-pranto` account.
2. Install dependencies locally with `npm install`. Commit the generated `package-lock.json` so future installs use the same dependency versions.
3. Push the project to the repository's `main` branch.
4. Open **Settings → Pages** in the GitHub repository.
5. Under **Build and deployment**, select **GitHub Actions** as the source.
6. Open the **Actions** tab and confirm that the deployment workflow completes successfully.

After the first successful deployment, every push to `main` triggers a new build and deployment.

### Push future updates

```bash
git add .
git commit -m "Update portfolio content"
git push origin main
```

### Using a different repository or hosting provider

For a different GitHub repository name, update the `base` value in `astro.config.mjs` and keep the internal links using `withBase()`.

For a root-domain deployment (for example, a custom domain or a host that serves the site from `/`), set the appropriate `site` value and remove the `base` setting from `astro.config.mjs`. The GitHub Pages workflow can be removed when using a different deployment provider.

## Notes

- The site is intentionally static and does not require a backend server.
- The Like button is a browser-only demo interaction. Its counter is local to the current page session and is not stored in a database.
- The original Markdown articles are kept as content files; add new writing without changing the page components.
- Project source files use JavaScript and Astro templates. There are no project TypeScript source files or TypeScript configuration files.
