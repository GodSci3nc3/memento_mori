# Deployment Guide — Memento Mori

This guide covers running the project locally with Vite, and deploying it for free to GitHub Pages using either the `gh-pages` npm package or GitHub Actions.

---

## 1. Prerequisites

- **Node.js** v18 or newer — https://nodejs.org  
- **npm** v9 or newer (bundled with Node)  
- **Git** — https://git-scm.com  
- A free **GitHub** account — https://github.com

Verify your Node version:

```bash
node --version   # should print v18.x.x or higher
npm --version
```

---

## 2. Running Locally

### 2a. Clone or unzip the project

If you have the zip:

```bash
unzip memento-mori.zip
cd memento-mori
```

If you are initializing from scratch into a new folder (you already have the files):

```bash
cd memento-mori
```

### 2b. Install dependencies

```bash
npm install
```

### 2c. Start the development server

```bash
npm run dev
```

Open your browser at `http://localhost:5173`. The server hot-reloads on every file save.

---

## 3. Preparing for GitHub Pages

### 3a. Create a GitHub repository

1. Go to https://github.com/new  
2. Name it `memento-mori` (or anything you prefer)  
3. Set it to **Public**  
4. Do not add a README — the project already has files  
5. Click **Create repository**

### 3b. Update the base URL in vite.config.js

Open `vite.config.js` and set the `base` to match your repository name:

```js
export default defineConfig({
  plugins: [react()],
  base: '/memento-mori/',   // replace with your actual repo name
})
```

If you name your repo `life-map`, set `base: '/life-map/'`.

### 3c. Push the project to GitHub

```bash
git init
git add .
git commit -m "init: memento mori app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/memento-mori.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## 4. Deploying — Option A: gh-pages npm package (Simplest)

This method builds and pushes the dist folder to a `gh-pages` branch automatically.

### 4a. Deploy

```bash
npm run deploy
```

This runs `npm run build` first (via the `predeploy` script), then pushes the `dist/` folder to the `gh-pages` branch.

### 4b. Enable GitHub Pages

1. Go to your repository on GitHub  
2. Click **Settings** > **Pages** (left sidebar)  
3. Under **Source**, choose **Deploy from a branch**  
4. Set the branch to `gh-pages` and folder to `/ (root)`  
5. Click **Save**

Your site will be live at:

```
https://YOUR_USERNAME.github.io/memento-mori/
```

Deployment takes 1–2 minutes on the first push.

---

## 5. Deploying — Option B: GitHub Actions (Automated CI/CD)

This method rebuilds and deploys automatically every time you push to `main`.

### 5a. Create the workflow file

Create the file `.github/workflows/deploy.yml` in your project:

```bash
mkdir -p .github/workflows
```

Paste the following content into `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

### 5b. Enable GitHub Pages for Actions

1. Go to your repository > **Settings** > **Pages**  
2. Under **Source**, choose **GitHub Actions**  
3. Push the workflow file to trigger the first deployment:

```bash
git add .github/
git commit -m "ci: add GitHub Actions deploy workflow"
git push
```

Watch the deployment at `Actions` tab on GitHub. Your site will be live at:

```
https://YOUR_USERNAME.github.io/memento-mori/
```

---

## 6. Subsequent Deployments

**Option A (gh-pages):** Run `npm run deploy` from your machine after any change.

**Option B (GitHub Actions):** Just `git push`. The workflow runs automatically.

---

## 7. Custom Domain (Optional)

If you own a domain and want `memento.yourdomain.com` instead:

1. Add a `CNAME` file in the `public/` folder containing only your domain:

```
memento.yourdomain.com
```

2. In your domain registrar's DNS settings, add a `CNAME` record pointing your subdomain to `YOUR_USERNAME.github.io`

3. In GitHub Pages settings, enter your custom domain and enable **Enforce HTTPS**

4. Update `vite.config.js` to `base: '/'` when using a custom domain (no subfolder needed)

---

## 8. Troubleshooting

| Problem | Fix |
|---|---|
| Blank page on GitHub Pages | Confirm `base` in `vite.config.js` matches your repo name exactly |
| `gh-pages` command not found | Run `npm install` first, then `npm run deploy` |
| Actions workflow fails on `npm ci` | Ensure `package-lock.json` is committed (`git add package-lock.json`) |
| Font not loading in production | Verify internet access; Google Fonts CDN is used |
| Changes not reflecting | Hard refresh (`Ctrl+Shift+R`) or wait 2 min for CDN propagation |

---

## 9. Project Structure Reference

```
memento-mori/
  public/
    favicon.svg
  src/
    components/
      Header.jsx          — Top branding bar
      UserInputPanel.jsx  — Date of birth + life expectancy inputs
      StatsPanel.jsx      — Time lived / remaining / progress bar
      ViewSelector.jsx    — Weeks / Years / Days toggle
      WeeksGrid.jsx       — 52-column week map (main view)
      YearsGrid.jsx       — Decade-based year map
      DaysGrid.jsx        — Canvas-rendered day density map
      EpochsPanel.jsx     — Life epoch layers editor
      ReflectionsPanel.jsx — Stoic FAQ accordion
    utils/
      dateCalc.js         — All date math and statistics
      epochs.js           — Epoch defaults and helpers
    App.jsx               — Root component, state management
    main.jsx              — React entry point
    index.css             — Tailwind + custom animations
  index.html
  vite.config.js
  tailwind.config.js
  postcss.config.js
  package.json
  DEPLOY.md               — This file
```
