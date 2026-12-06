# Portfolio — Kaung Khant Thaung

Built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**, configured for free automated hosting on **GitHub Pages**.

---

## 1. Install & Preview Locally (Windows)

Make sure your system-wide VPN is connected if required for npm registry access, then run in PowerShell (use `npm.cmd` if PowerShell blocks `npm.ps1`):

```powershell
cd c:\Projects\Portfolio
npm.cmd install
npm.cmd run dev
```

Open the local URL printed in the terminal (usually `http://localhost:5173/`).

To verify TypeScript & production build before pushing:

```powershell
npm.cmd run build
```

---

## 2. Add Your Personal Details & Resume PDF

All portfolio content lives in a single file: **`src/data/portfolio.ts`**.

1. Open `src/data/portfolio.ts` and update the `PROFILE` object:
   * `email`
   * `githubUrl`
   * `linkedinUrl`
   * `portfolioRepoUrl`
2. To add your **Resume PDF**:
   * Copy your PDF into `public/resume.pdf`
   * In `src/data/portfolio.ts`, change `resumeFileName: ''` to `resumeFileName: 'resume.pdf'`

---

## 3. Repository Name & `base` Path

In `vite.config.ts`, `base` is set to `'/'` for a GitHub user root site (`https://<your-username>.github.io/`).

* Your GitHub repository name **must** be `<your-username>.github.io` (matching your exact GitHub username).
* If you ever move it to a subpath repository (e.g., `portfolio`), update `base` to `'/portfolio/'` in `vite.config.ts`.

---

## 4. Deploy for Free on GitHub Pages

1. Create a new **Public** repository on GitHub named **`<your-username>.github.io`** (do not add a README or `.gitignore`).
2. In your project folder, initialize Git and push:

```powershell
git init
git add .
git commit -m "Initial portfolio setup"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
git push -u origin main
```

3. On GitHub, open your repository **Settings → Pages**:
   * Under **Build and deployment → Source**, choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will automatically build and publish your site to:
   `https://<your-username>.github.io/`

---

## 5. Updating Your Portfolio Later

Whenever you want to update text, add a project, or replace `public/resume.pdf`:

1. Edit `src/data/portfolio.ts` (or replace `public/resume.pdf`).
2. Test locally with `npm.cmd run build`.
3. Commit and push:

```powershell
git add .
git commit -m "Update portfolio content"
git push
```

GitHub Actions automatically rebuilds and updates your live site within ~1 minute.
