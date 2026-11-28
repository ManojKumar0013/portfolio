<table role="presentation">
<tr><td width="920">
<h1><picture><source media="(max-width: 640px)" srcset="docs/images/classic-title-mobile.webp"><img src="docs/images/classic-title.webp" alt="Manoj Kumar · Interactive portfolio"></picture></h1>
<p>A personal portfolio by B. Manoj Kumar, a Computer Science and Engineering student at Amrita Vishwa Vidyapeetham, Amritapuri. Built with React, Vite, and Three.js.</p>
<p><strong><a href="https://manojkumarbondada.vercel.app/">Visit the portfolio ↗</a></strong> &nbsp;·&nbsp; <a href="frontend/public/Manoj-Kumar-Bondada-CV.pdf">View CV</a> &nbsp;·&nbsp; <a href="#developer-guide">Developer guide</a></p>
</td></tr>
</table>

## Explore the portfolio

<table role="presentation">
<tr><td width="920">
<a href="docs/images/robot-tour.webp"><img src="docs/images/card-studio.webp" alt="Robot studio · the Three.js arm above the four interactive floor labels"></a>
<p>Choose a section on the studio floor. The arm picks it up and brings the content into view. Expand the panel to read it flat.</p>
<p><a href="docs/images/robot-tour.webp">Watch the arm fetch a project ↗</a></p>
</td></tr>
</table>

<table role="presentation">
<tr><td width="920">
<img src="docs/images/card-assistant.webp" alt="Main Mode · MK Assistant answering a question beside the portfolio’s skills section">
<p>Browse Manoj’s skills and work in a scrolling view. Ask the assistant about a project, then follow up for its demo or source. Answers come from the local FAQ, so chat works without an API key.</p>
<p>The portfolio opens in a simpler reading view when the visitor has reduced motion enabled.</p>
</td></tr>
</table>

## Project gallery

<table role="presentation">
<tr><td width="920">
<a href="https://manojkumar0013.github.io/Circle-Accuracy-Challenge/"><img src="docs/images/card-circle.webp" alt="Circle Accuracy Challenge · browser game with a scored freehand circle"></a>
<p>Draw a circle around the centre dot and see how evenly your stroke holds its radius. Try again to beat your session score.</p>
<p><strong><a href="https://manojkumar0013.github.io/Circle-Accuracy-Challenge/">Play the game ↗</a></strong> &nbsp;·&nbsp; <a href="https://github.com/ManojKumar0013/Circle-Accuracy-Challenge">Source code</a></p>
</td></tr>
</table>

<table role="presentation">
<tr><td width="920">
<a href="https://hungry-hub-online-food-ordering-sys.vercel.app/"><img src="docs/images/card-hungryhub.webp" alt="HungryHub · food-ordering storefront"></a>
<p>Follow an order from the customer to the restaurant and delivery partner. A React storefront connects to an Express API backed by PostgreSQL.</p>
<p><strong><a href="https://hungry-hub-online-food-ordering-sys.vercel.app/">Visit the storefront ↗</a></strong> &nbsp;·&nbsp; <a href="https://github.com/ManojKumar0013/HungryHub-Online-Food-Ordering-System-">Source code</a></p>
</td></tr>
</table>

<table role="presentation">
<tr><td width="920">
<a href="https://manojkumar0013.github.io/EMOTION_BASED_MUSIC_WEBSITE/"><img src="docs/images/card-nextune.webp" alt="NexTune · mood selection in the browser music player"></a>
<p>Choose a mood, discover tracks from Jamendo, and collect favourites in a playlist.</p>
<p><strong><a href="https://manojkumar0013.github.io/EMOTION_BASED_MUSIC_WEBSITE/">Open the player ↗</a></strong> &nbsp;·&nbsp; <a href="https://github.com/ManojKumar0013/EMOTION_BASED_MUSIC_WEBSITE">Source code</a></p>
</td></tr>
</table>

## Developer guide

<table role="presentation">
<tr><td width="920">
<h3>Run locally</h3>
<p>With Node.js and npm installed, clone or <a href="https://github.com/ManojKumar0013/portfolio/archive/refs/heads/main.zip">download the repository</a>. From its root, run the following commands.</p>

```sh
cd frontend
npm ci
npm run dev
```

<p>Open the URL Vite prints, usually <a href="http://localhost:3000">localhost:3000</a>. From <code>frontend/</code>, run <code>node --test tests/chat.test.js</code> to check the assistant or <code>npm run build</code> for a production build.</p>
</td></tr>
</table>

<table role="presentation">
<tr><td width="920">
<h3>Where to make changes</h3>
<p><strong>Content</strong> · Update the biography, skills, and featured links in the <a href="frontend/src/data.js">portfolio data</a>.</p>
<p><strong>Studio</strong> · Edit arm movement and floor targets in the <a href="frontend/src/robot/scene.js">Three.js scene</a>, and panel behaviour in <a href="frontend/src/components/RobotMode.jsx">Robot Mode</a>.</p>
<p><strong>Chat</strong> · Add <a href="frontend/src/projectFaqs.js">project answers</a> or <a href="frontend/src/faqGlossary.js">glossary entries</a>. The <a href="frontend/src/portfolioAnswers.js">answer matcher</a> handles wording and follow-ups.</p>
</td></tr>
</table>

<table role="presentation">
<tr><td width="920">
<h3>Contact form &amp; hosting</h3>
<p>The form checks whether email delivery is available. If it is unavailable, the visitor can open a draft in their own email app.</p>
<details>
<summary>Mail configuration for each deployment</summary>
<p><strong>Site Worker</strong> · Set <code>EMERGENT_EMAIL_KEY</code> in the <a href="frontend/worker/index.js">Worker runtime</a>.</p>
<p><strong>Separate FastAPI service</strong> · Set <code>REACT_APP_BACKEND_URL</code> in the frontend build. Configure <code>MONGO_URL</code>, <code>DB_NAME</code>, <code>OWNER_EMAIL</code>, <code>EMAIL_FROM_NAME</code>, and <code>EMERGENT_EMAIL_KEY</code> on the backend. Set <code>CORS_ORIGINS</code> to the frontend origin. <a href="frontend/.env.example">Frontend example</a> · <a href="backend/server.py">FastAPI service</a></p>
</details>
</td></tr>
</table>
