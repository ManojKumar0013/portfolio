# Manoj Kumar — Portfolio

An interactive portfolio with a main mode and a robotic arm mode. Built with React, Vite and Three.js, with a server route for the contact form on the hosted Site.

## Live site

[View the portfolio](https://manoj-kumar-portfolio-2026.mintyazalea4.chatgpt.site)

The current Site is private and asks visitors to sign in with ChatGPT. Sharing settings are managed separately from this repository.

## Highlights

- Animated intro and robotic arm experience with a quick switch to the main portfolio.
- About, Interests & Focus, interactive skills, projects and contact sections.
- Skills return to a neutral hat display when an icon is no longer active; dark and light themes have legible logos.
- Projects include HungryHub and NexTune, with live and source links.
- Contact form sends through `/api/contact` when the hosted runtime has an Emergent Email integration key; otherwise it opens an email draft.

## Run locally

```bash
cd frontend
npm ci
npm run dev
```

Run `npm run build` to create the Vite assets and Cloudflare Worker in `frontend/dist`. The Site manifest is `frontend/.openai/hosting.json`. The source for the contact endpoint is `frontend/worker/index.js`.

For the ChatGPT Site, set `EMERGENT_EMAIL_KEY` as a **secret** in the Site's production runtime environment. Its Worker handles `/api/contact` on the same origin.

For a separately hosted frontend (such as Vercel) with the FastAPI service on Render:

1. Keep `EMERGENT_EMAIL_KEY`, `OWNER_EMAIL`, `EMAIL_FROM_NAME`, `MONGO_URL`, and `DB_NAME` in the **Render backend** environment. Do not put these secrets in frontend variables or GitHub.
2. Set `REACT_APP_BACKEND_URL=https://portfolio1-2sdj.onrender.com` on the **frontend host** and redeploy. The known Vercel host `frontend-steel-nine-30.vercel.app` also uses this Render backend as a fallback when the variable is absent.
3. Configure Render's `CORS_ORIGINS=https://frontend-steel-nine-30.vercel.app` (without the trailing slash). The backend also normalizes a trailing slash if present. The frontend checks `GET /api/` for readiness and posts the form to `POST /api/contact`.

If the backend is unavailable, the form offers an email draft instead. The Render URL and frontend origin are deployment-specific and are not stored in this repository.

## Portfolio chat

Main Mode includes MK Assistant in the lower-left corner. Its built-in replies use the portfolio data and support project comparisons, demo and source links, and follow-up questions.

For generative replies, set `OPENAI_API_KEY` as a server-side secret on the host serving the frontend (the Site Worker or the Vercel project rooted at `frontend`), then redeploy. The optional server variable `PORTFOLIO_CHAT_MODEL` defaults to `gpt-4.1-mini` and must support structured output through the Responses API. Keep the key out of all frontend-prefixed variables.

The widget checks the same-origin `/api/chat` endpoint when opened. A full-name lookup reads directly from the public profile. Other questions use up to three preceding exchanges when AI is enabled. The function supplies the portfolio facts and requests a short answer with links selected from the portfolio. Static hosting and Vite development use the built-in replies. A failed AI request also falls back to a portfolio answer.

To diagnose repeated fallback replies, check the hosting function logs for `portfolio_chat_error` immediately after a question that needs AI. The readiness check only confirms a configured key. For example, `provider_authentication` means the provider rejected the credential, `provider_quota_exhausted` means the API project needs available quota, and `provider_timeout` means the upstream call timed out. Logs contain a fixed error category and omit keys and chat content.
