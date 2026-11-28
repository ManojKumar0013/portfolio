<h1>
  <picture>
    <source media="(max-width: 640px)" srcset="docs/images/classic-title-mobile.webp">
    <img src="docs/images/classic-title.webp" alt="Manoj Kumar · Interactive portfolio">
  </picture>
</h1>

B. Manoj Kumar is a Computer Science and Engineering student at Amrita Vishwa Vidyapeetham, Amritapuri. This repository contains his personal portfolio, built with React, Vite, and Three.js. Visitors can explore his projects in a 3D robot studio or switch to a conventional scrolling page.

**[Visit the portfolio](https://manojkumarbondada.vercel.app/)** · [View Manoj’s CV](frontend/public/Manoj-Kumar-Bondada-CV.pdf) · [Run it locally](#run-locally)

## The portfolio

<picture>
  <source media="(max-width: 640px)" srcset="docs/images/classic-tour-mobile.webp">
  <img src="docs/images/classic-tour.webp" alt="The robot arm above four section labels in the studio, and MK Assistant answering a project question in Main Mode">
</picture>

**Robot studio.** Select *Projects* on the floor and the arm reaches down, lifts the label, and opens the project panel. Expand the panel for a flat reading view. The same gesture opens *About*, *Skills*, and *Contact*. [Watch the short recording](docs/images/robot-tour.webp)

**Main Mode.** Scroll through Manoj’s background, skills, and work. Open MK Assistant in the lower-left corner and ask “Which database does HungryHub use?” It answers from the portfolio’s FAQ and offers a contact link when a detail is missing. The chat runs in the browser without an API key. Visitors who prefer reduced motion start in a simpler reading view.

## Selected projects

**Circle Accuracy Challenge** scores a freehand circle by measuring how evenly the stroke stays around its centre. [Play the game](https://manojkumar0013.github.io/Circle-Accuracy-Challenge/) · [Source](https://github.com/ManojKumar0013/Circle-Accuracy-Challenge)

**HungryHub** connects customers, restaurant staff, and delivery partners through a food-ordering app backed by PostgreSQL. [Visit the storefront](https://hungry-hub-online-food-ordering-sys.vercel.app/) · [Source](https://github.com/ManojKumar0013/HungryHub-Online-Food-Ordering-System-)

**NexTune** matches music to a listener’s mood and lets them discover tracks and build playlists. [Open the player](https://manojkumar0013.github.io/EMOTION_BASED_MUSIC_WEBSITE/) · [Source](https://github.com/ManojKumar0013/EMOTION_BASED_MUSIC_WEBSITE)

## Run locally

With Node.js and npm installed, run these commands to start the frontend.

```sh
git clone https://github.com/ManojKumar0013/portfolio.git
cd portfolio/frontend
npm ci
npm run dev
```

Open the address Vite prints, usually [localhost:3000](http://localhost:3000). The studio, scrolling portfolio, CV, and assistant all work with the frontend alone. From the same directory, run `node --test tests/chat.test.js` to check the assistant or `npm run build` to produce the browser assets and Site Worker.

## Working on the portfolio

- **Profile and projects.** Edit the biography, skill groups, and project links in [the portfolio data](frontend/src/data.js).
- **Robot studio.** The [Three.js scene](frontend/src/robot/scene.js) controls the arm and floor targets. [Robot Mode](frontend/src/components/RobotMode.jsx) opens the corresponding content panel.
- **Assistant.** The [answer matcher](frontend/src/portfolioAnswers.js) handles wording and follow-up questions. The [project FAQs](frontend/src/projectFaqs.js) and [technical glossary](frontend/src/faqGlossary.js) supply the answers.

<details>
<summary>Contact form and deployment</summary>

The hosted Site sends contact requests to its [same-origin Worker](frontend/worker/index.js). Set `EMERGENT_EMAIL_KEY` in the Worker runtime to enable mail delivery. If the availability check reports that mail is unavailable, the form offers to open a draft in the visitor’s email app.

A separately hosted frontend can use the [FastAPI service](backend/server.py). Set `REACT_APP_BACKEND_URL` at frontend build time. On the backend, configure `MONGO_URL`, `DB_NAME`, `OWNER_EMAIL`, `EMAIL_FROM_NAME`, and `EMERGENT_EMAIL_KEY`. Set `CORS_ORIGINS` to the frontend origin. [Frontend configuration example](frontend/.env.example)

</details>
