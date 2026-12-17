# Deployment — GitHub Pages

This repository is a Vite/React single-page app. The `Build and deploy GitHub Pages` workflow builds the frontend as static files and publishes them to GitHub Pages on every push to `main` (or by manual dispatch). It uses the repository project-site path `/Vardara/` and includes a `404.html` fallback so client-side routes can be refreshed without a server.

## One-time repository setup

In GitHub, open **Settings → Pages** and set the build/deployment source to **GitHub Actions**. The workflow needs the standard `pages: write` and `id-token: write` permissions (already declared). No Firebase Hosting or service-account secret is required.

After merging this setup into `main`, the Actions workflow publishes the site. Its deployment summary contains the live URL, normally `https://anveshix.github.io/Vardara/`.

## Functionality boundary

The frontend and learning catalog work as static assets. Firebase Auth/Firestore remain in the browser for sign-in and cloud sync; Firebase does not require a server for those client SDK features. Add the GitHub Pages domain to Firebase Authentication's authorized domains and keep Firestore rules enabled.

The existing Express `/api/*` features (AI chat/generation, document extraction and media operations) cannot run on GitHub Pages. They require a separately deployed backend and are not included in this static deployment. No Gemini API key or other server secret is embedded in the published bundle.

## Build check

```sh
npm ci
GITHUB_PAGES=true npm run build
```
