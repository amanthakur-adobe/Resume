# Aman Thakur — Developer Portfolio

A responsive React and JavaScript portfolio built from Aman Thakur's résumé. It highlights enterprise Java engineering, Adobe AEM Forms and Document Services work, and practical AI-assisted development workflows.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Publish on GitHub Pages

1. Create a GitHub repository and push this project to its `main` branch.
2. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. Push to `main`. The workflow at `.github/workflows/deploy.yml` builds and deploys the site. GitHub shows the published URL under **Settings → Pages**.

The site uses relative asset paths and can be served from either a `username.github.io` repository or a project repository. The résumé PDF is in `public/` and is linked from the page.

## Update content

Edit the portfolio sections in `src/App.jsx` and visual styles in `src/styles.css`. Replace `public/Aman-Thakur-Resume.pdf` when the résumé changes. Contact and résumé links are in `src/App.jsx`.
