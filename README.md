# Arul C. — Developer Portfolio

A personal portfolio for **Arul C.**, a B.Tech Information Technology student and full-stack developer based in Tamil Nadu, India. The website brings together projects, technical skills, a one-week web development internship, education, workshops and contact details.

Built with Next.js 16, React 19, TypeScript and Tailwind CSS, with a static export for GitHub Pages.

## Profile and content

The supplied résumé is the source for personal information, education, skills, experience and workshop details. Project repository and website links are checked separately against the public GitHub profile and their destinations.

- **GitHub:** [arulcvnr-hub](https://github.com/arulcvnr-hub)
- **LinkedIn:** [Arul C.](https://www.linkedin.com/in/arul-c-859b60381/)
- **Email:** [arulcvnr@gmail.com](mailto:arulcvnr@gmail.com)
- **Résumé download:** [Arul_C_Resume.docx](public/resume/Arul_C_Resume.docx)

AASTA Digital Labs is the business website project described in the résumé. Its portfolio entry includes a verified live website link. AASTA AI is a personal assistant project in development; no repository or demo is claimed for it without a verified source. The internship at InAmigos Foundation is described as one week in 2026.

## Run locally

Install **Node.js 22 or later** and npm. The GitHub workflow uses Node.js 22.x.

From the project directory:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The development server reloads when source files change.

Check the TypeScript source and create the production export:

```bash
npm run type-check
npm run build
```

The production website is generated in `out/`. Deploy that directory with a static hosting service. Keep `package-lock.json` in version control so `npm ci` installs the recorded dependency versions.

## Update the portfolio

| What to change | File or directory |
| --- | --- |
| Profile, contact links, skills, projects, experience and education | `src/data/portfolio.ts` |
| Page sections, layout and interactions | `src/pages/index.tsx` |
| Template 3D hero and its code-card fallback | `src/components/HeroVisual.tsx` |
| Site-wide colors, typography and responsive styles | `src/styles/globals.css` |
| Résumé available from the download button | `public/resume/Arul_C_Resume.docx` |
| Public images and other static assets | `public/` |
| Static export post-processing | `scripts/postbuild.mjs` |
| GitHub Pages build and deployment | `.github/workflows/deploy.yml` |

When replacing the résumé, retain the filename above or update its reference in the portfolio data. Add project source and demo links only when those destinations exist. Keep project status and experience dates consistent with the résumé.

### Deployment URLs and assets

The application reads these values at build time:

| Variable | Meaning | Example for a project repository |
| --- | --- | --- |
| `NEXT_PUBLIC_BASE_PATH` | URL path prefix; empty for the account's main Pages site | `/portfolio` |
| `NEXT_PUBLIC_SITE_URL` | Optional full public site root for canonical metadata, including the path prefix | `https://arulcvnr-hub.github.io/portfolio` |

The GitHub workflow obtains these values from `actions/configure-pages`, so the same source can run at the account root or under a project repository's path. The asset helper applies the path prefix to local images and the résumé download. Use the same helper for new assets instead of hard-coding a root URL.

For local development at `/`, leave `NEXT_PUBLIC_BASE_PATH` unset. A different hosting destination can set both variables to its own URL before building. Values are embedded during the build, so rebuild after changing them.

## Deploy to Arul's GitHub Pages

**Target repository:** [`arulcvnr-hub/portfolio`](https://github.com/arulcvnr-hub/portfolio)  
**Public address after a successful deployment:** [https://arulcvnr-hub.github.io/portfolio/](https://arulcvnr-hub.github.io/portfolio/)

The project includes the deployment workflow. A successful GitHub Actions deployment is required before that address serves this portfolio.

1. Sign in to the `arulcvnr-hub` GitHub account and open the existing public [`portfolio`](https://github.com/arulcvnr-hub/portfolio) repository.
2. Push the complete project to the repository's **`main`** branch. Include `package-lock.json` and the hidden `.github/workflows/deploy.yml` file. Generated dependencies and build output do not need to be uploaded.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, select **GitHub Actions** as the source.
4. Open **Actions → Deploy to GitHub Pages → Run workflow**, select **main**, and run it. If the first push ran before Pages was configured, start a fresh run after completing step 3.
5. Wait for both the **Build static portfolio** and **Publish portfolio** jobs to succeed. Use the deployment URL displayed by GitHub to verify the live website.

For a fresh local source folder with no existing Git repository, the initial push can be made with:

```bash
git init -b main
git add .
git commit -m "Add Arul C. portfolio"
git remote add origin https://github.com/arulcvnr-hub/portfolio.git
git push -u origin main
```

Subsequent pushes to `main` automatically build and publish the updated portfolio. The workflow installs dependencies with `npm ci`, checks types, builds the static website, uploads `out/`, and deploys that artifact to the `github-pages` environment.

### Project repository URL

This portfolio uses the project repository `portfolio`, so its Pages path is `/portfolio/`. The workflow uses the Pages metadata outputs `base_path` and `base_url` to supply the asset prefix and canonical site root; no repository name needs to be hard-coded in the application source. If the project is later moved to a different repository, the same workflow will use that repository’s Pages URL.

### If deployment needs attention

- **Pages configuration fails:** confirm that Settings → Pages is set to GitHub Actions, then run the workflow again.
- **Dependency installation fails:** commit the current `package-lock.json` alongside `package.json`; validate with `npm ci` locally.
- **Type checking or the build fails:** open the failed job log and reproduce the reported command locally before pushing a fix.
- **Assets or the résumé are missing under a project path:** confirm that local asset URLs use the base-path helper and that the workflow still passes `NEXT_PUBLIC_BASE_PATH` from Pages metadata.
- **Deployment waits for review:** check the repository's `github-pages` environment protection settings in GitHub.

## Template credit and license

This portfolio adapts [wendoj/developer-portfolio, branch `v2`](https://github.com/wendoj/developer-portfolio/tree/v2). The original template is released under the MIT License with the notice **Copyright (c) 2024 wendoj**.

The supplied [Vercel preview](https://wendoj-dths8alfa-wendojs-projects.vercel.app/) was deployed from commit `760909267fdf0b9f2effc7e52c84a9abe93ceca7`. Its dark styling, local Clash Grotesk font and Spline hero scene are retained as the design foundation. The scene's eight keyboard text labels have been changed to **ARULCODE**; its other objects, transforms, materials and animations are unchanged.

The 3D runtime loads only on compatible browsers. A code-card introduction remains visible while the scene loads and when reduced motion is enabled, WebGL is unavailable or loading fails. Embedded HTML from the scene is disabled. The production build and fallback were verified; the testing browser has WebGL disabled, so the rendered 3D animation still needs visual confirmation on a graphics-enabled device.

The original copyright and permission notice are retained in [LICENSE.md](LICENSE.md). Preserve that notice when distributing copies or substantial portions of the template code. Personal résumé content and Arul's project details have been supplied for this portfolio; the template attribution does not imply that its original author created those projects.

## Deployment references

- [GitHub: Using custom workflows with GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [GitHub's `setup-node` action](https://github.com/actions/setup-node)
- [GitHub's `configure-pages` action and metadata outputs](https://github.com/actions/configure-pages)
