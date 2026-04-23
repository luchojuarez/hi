# Astro Portfolio (Static + TypeScript + Tailwind)

Production-ready, single-page developer portfolio built with Astro and TailwindCSS.  
The site is fully static and compatible with GitHub Pages.

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ExperienceItem.astro
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   ├── ProjectCard.astro
│   │   └── SectionWrapper.astro
│   ├── data/
│   │   ├── experience.ts
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   ├── layouts/
│   │   └── MainLayout.astro
│   ├── pages/
│   │   └── index.astro
│   ├── styles/
│   │   └── global.css
│   └── types/
│       └── portfolio.ts
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Data Editing

Update portfolio content in:

- `src/data/profile.ts`
- `src/data/experience.ts`
- `src/data/projects.ts`
- `src/data/skills.ts`

All data is fully typed via `src/types/portfolio.ts`.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321`.

## Production Build

```bash
npm run build
npm run preview
```

Build output is generated in `dist/`.

## GitHub Pages Deployment

1. Push this project to GitHub.
2. In repository settings, enable **Pages** and set **Build and deployment** source to **GitHub Actions** (not “Deploy from a branch”). If the Pages log shows **Build with Jekyll**, the source is still branch-based; switch it to **GitHub Actions** so the workflow in `.github/workflows/deploy.yml` can publish the `dist/` artifact.
3. Edit `astro.config.mjs` and set:
   - `site: "https://YOUR_GITHUB_USERNAME.github.io"`
4. Push to `main`.
5. The workflow at `.github/workflows/deploy.yml` builds and deploys `dist/`.

### Optional base path behavior

The config automatically sets `base` from `GITHUB_REPOSITORY` during GitHub Actions builds, which supports project pages (for example `/my-portfolio`).
