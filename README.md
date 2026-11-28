# Manoj Kumar · Interactive portfolio

Explore Manoj’s education, technical interests and projects in two ways: walk through the **Main Mode** portfolio or select a floor label in the **3D robot arm** scene. The lower-left chat in Main Mode answers portfolio questions directly in the browser.

![Main portfolio with MK Assistant answering a visitor’s question](docs/images/overview.webp)

## Explore the site

| Start here | What you can do |
| --- | --- |
| Main portfolio | Read the profile, inspect skills and open live projects or their code. |
| Robot Arm Mode | Select a section and watch the arm bring its content into view. |
| MK Assistant | Type a keyword, browse FAQs and ask follow-ups about a project’s demo, stack or source. |
| Contact | Use the contact form, email link or professional profiles. |

[Open the hosted Site](https://manoj-kumar-portfolio-2026.mintyazalea4.chatgpt.site) · [Browse the portfolio data](frontend/src/data.js)

## Run and check locally

```sh
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite. From the same directory, `node --test tests/chat.test.js` runs the FAQ checks, and `npm run build` produces the browser assets and the Site Worker in `dist/`.

## Change the content

| Path | Responsibility |
| --- | --- |
| [Portfolio data](frontend/src/data.js) | Profile, skills, focus areas and project links |
| [FAQ matching](frontend/src/portfolioAnswers.js) | Browsable questions, keyword matching and project context |
| [Components](frontend/src/components/) | Portfolio sections, controls and chat |
| [Robot scene](frontend/src/robot/) | Three.js scene and robot interactions |
| [Worker](frontend/worker/index.js) and [FastAPI backend](backend/) | Contact delivery for their respective hosting arrangements |

## Contact delivery

The hosted Site uses its same-origin Worker. Configure `EMERGENT_EMAIL_KEY` in the Site runtime for email delivery. For a separately hosted frontend, set `REACT_APP_BACKEND_URL` to the FastAPI host and configure its `CORS_ORIGINS` for the frontend origin. Keep mail and database credentials in the backend environment. When mail is unavailable, the contact form prepares a draft in the visitor’s email app.

The [Site manifest](frontend/.openai/hosting.json) identifies the hosted project. The chatbot runs locally and needs no account or API key.
