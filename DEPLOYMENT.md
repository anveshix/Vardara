# Deployment — GitHub Pages

This repository is a Vite/React single-page app. The `Build and deploy GitHub Pages` workflow builds the frontend as static files and publishes them to GitHub Pages on every push to `main` (or by manual dispatch). It uses the repository project-site path `/Vardara/` and includes a `404.html` fallback so client-side routes can be refreshed without a server.

## One-time repository setup

In GitHub, open **Settings → Pages** and set the build/deployment source to **GitHub Actions**. The workflow needs the standard `pages: write` and `id-token: write` permissions (already declared). No Firebase Hosting or service-account secret is required.

After merging this setup into `main`, the Actions workflow publishes the site. Its deployment summary contains the live URL, normally `https://anveshix.github.io/Vardara/`.

## Functionality boundary

The frontend and learning catalog work as static assets. Firebase Auth/Firestore remain in the browser for sign-in and cloud sync; Firebase does not require a server for those client SDK features. Add the GitHub Pages domain to Firebase Authentication's authorized domains and keep Firestore rules enabled.

The Express `/api/*` service is deployable separately to Cloud Run using `Dockerfile` and `.github/workflows/cloud-run-api.yml`. Configure GitHub repository secrets `GCP_PROJECT_ID` and `GCP_SA_KEY`; the service account must be allowed to deploy Cloud Run, build images, and access the Secret Manager secret `GEMINI_API_KEY` (version `latest`). Add the Secret Manager value for `GEMINI_API_KEY`, repository variable `CLOUD_RUN_DEPLOY_ENABLED=true`, and optionally `GCP_REGION` (defaults to `asia-south1`). The API workflow deploys `vardara-api` with `ALLOWED_ORIGINS=https://anveshix.github.io`.

After the first successful Cloud Run deployment, copy the service URL from the workflow output/Cloud Run console into the repository variable **`VITE_API_BASE_URL`** (for example `https://vardara-api-….a.run.app`, no trailing slash). The Pages workflow injects this public URL at build time. The browser client refuses to silently post to the Pages host when the variable is missing and shows a learner-readable unavailable message instead. No Gemini API key or other server secret is embedded in the published bundle.

Until these Google Cloud secrets and the `GEMINI_API_KEY` Secret Manager value are configured, API-dependent features remain clearly unavailable; the API cannot be provisioned from this workspace because it has no Google Cloud deployment credentials.

## Build check

```sh
npm ci
GITHUB_PAGES=true npm run build
```
