# Verdara

**[▶ Open the live app (ऐप खोलें)](https://anveshix.github.io/Vardara/)**

Adaptive learning platform (अनुकूली शिक्षण मंच): turn a document into study material, and work through a soft-skills course library.

## Pages (पृष्ठ)
| Route | What it is |
|---|---|
| `/create` | Make study material from your own content |
| `/learn` | Learning area |
| `/soft-skills` | Course library |
| `/verify/:certId` | Check a certificate |

The GitHub Pages site is the frontend only. AI features need the API server (Cloud Run); without it they show as unavailable.

## Run locally (अपने computer पर चलाएँ)
```sh
npm ci
cp .env.example .env   # set GEMINI_API_KEY; never commit it
npm run dev            # http://localhost:3000
npm run lint           # type check
npm run build
```

## Stack
React 19, Vite, TypeScript, Tailwind CSS, Express, Firebase, Gemini API.

Deployment: [DEPLOYMENT.md](DEPLOYMENT.md)
