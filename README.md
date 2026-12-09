# Portfolio

A [Next.js](https://nextjs.org/) portfolio.

## Local development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Edit `src/app/page.jsx` to update the home page.

## GitHub Pages

In the repository's **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**. Push changes to `main` to build and deploy the static site to [stefanoescobar.github.io/portfolio/](https://stefanoescobar.github.io/portfolio/). You can also run the **Deploy to GitHub Pages** workflow manually from the Actions tab.

The workflow sets `NEXT_PUBLIC_BASE_PATH=/portfolio` so navigation and assets work under the repository URL. To build the same export locally, run:

```bash
NEXT_PUBLIC_BASE_PATH=/portfolio npm run build
```

The generated site is in `out/`. GitHub Pages serves static files, so features requiring a Next.js server are not available.
