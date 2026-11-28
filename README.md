# Manoj Kumar · Interactive portfolio

[![Manoj Kumar’s interactive portfolio, featuring the articulated robot from the Three.js scene](docs/images/portfolio-cover.webp)](https://manojkumarbondada.vercel.app/)

**[Open the live portfolio ↗](https://manojkumarbondada.vercel.app/)** · [Download CV](frontend/public/Manoj-Kumar-Bondada-CV.pdf) · [Featured projects](#featured-projects) · [Run locally](#run-locally) · [Guide to the source](#guide-to-the-source)

This is the portfolio of **B. Manoj Kumar**, a BTech Computer Science and Engineering student at **Amrita Vishwa Vidyapeetham, Amritapuri** (2025–2029). His projects explore full-stack systems and human-computer interaction. The portfolio itself is one of those experiments. Choose a word on the floor of a virtual studio and a robot arm fetches that section for you.

## Inside the robot studio

Select **Projects** on the studio floor. The arm lowers its gripper to the label, lifts it, and brings the project panel into view. Use the panel’s expand button to read it flat, or press **Esc** to send it back. **About**, **Skills**, and **Contact** work the same way.

<details>
<summary><strong>Watch the robot fetch the Projects panel</strong> · short screen recording</summary>

![Screen recording of the robot reaching for Projects, lifting the floor label, and opening the project panel in flat reading view](docs/images/robot-tour.webp)

</details>

### Main Mode and MK Assistant

Choose **Switch to Main Mode** for the scrolling portfolio. Open **MK Assistant** in the lower-left corner to ask about Manoj or browse **258 questions across 18 topics**. It matches questions against the portfolio’s data in the browser. No sign-in or API key is required.

![Main Mode beside the assistant’s answer about NexTune, with links to the demo and source](docs/images/main-and-assistant.webp)

| Try asking | What you’ll learn |
| --- | --- |
| **What is NexTune?** → **See the demo** | The assistant explains the music project and remembers which demo you want. |
| **Which database does HungryHub use?** | HungryHub stores application data in PostgreSQL on Neon. |
| **How is a circle scored?** | The drawing game compares distances from the centre of your stroke to measure consistency. |

For details outside the portfolio, the assistant offers a direct way to contact Manoj.

<details>
<summary><strong>See the mobile reading view</strong></summary>

With reduced motion enabled in the device settings, the portfolio opens in a simpler layout. Visitors can read the profile, browse skills, download the CV, and reach the same project and contact links. The screenshots show the About and Skills sections on a phone-sized screen in the light theme.

<img src="docs/images/mobile-reading.webp" width="700" alt="Light-theme mobile reading view showing Manoj’s profile and the grouped web, backend, and database skills">

</details>

## Featured projects

![Screens from Circle Accuracy Challenge, HungryHub, and NexTune](docs/images/featured-work.webp)

| Project | What to try | Links |
| --- | --- | --- |
| **Circle Accuracy Challenge** | Draw a circle around the centre dot and try to beat your session score. The game measures your stroke with HTML Canvas and JavaScript. | [Play](https://manojkumar0013.github.io/Circle-Accuracy-Challenge/) · [Code](https://github.com/ManojKumar0013/Circle-Accuracy-Challenge) |
| **HungryHub** | Explore the food-ordering storefront. Behind it, a React client and an Express API connect customers, restaurant staff, and delivery partners through PostgreSQL. | [Storefront](https://hungry-hub-online-food-ordering-sys.vercel.app/) · [Code](https://github.com/ManojKumar0013/HungryHub-Online-Food-Ordering-System-) |
| **NexTune** | Select a mood to discover music, then build a playlist. The browser player uses the Jamendo API. | [Listen](https://manojkumar0013.github.io/EMOTION_BASED_MUSIC_WEBSITE/) · [Code](https://github.com/ManojKumar0013/EMOTION_BASED_MUSIC_WEBSITE) |

## Run locally

Use a current Node.js LTS release with npm. From a terminal, run the following commands.

```sh
git clone https://github.com/ManojKumar0013/portfolio.git
cd portfolio/frontend
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000), or the URL Vite prints if that port is in use. The portfolio, robot scene, CV, and FAQ assistant work with the frontend alone.

| From `frontend/` | What it does |
| --- | --- |
| `node --test tests/chat.test.js` | Checks how the assistant answers questions, follows project context, and handles missing details. |
| `npm run build` | Builds the browser app in `dist/` and the Site Worker in `dist/server/index.js`. |
| `npm run preview` | Serves the production frontend locally after a build. |

## Guide to the source

The frontend uses **React**, **Vite**, and **Three.js**. The two main experiences share one profile and project catalog. The robot scene loads when that mode opens. The FAQ also reads from local files, so only contact delivery needs a server.


| To change… | Start here |
| --- | --- |
| Profile, skills, featured projects, or demo links | [Portfolio data](frontend/src/data.js) |
| Robot movement, floor targets, or panel controls | [Three.js scene](frontend/src/robot/scene.js) and [Robot Mode](frontend/src/components/RobotMode.jsx) |
| Chat responses, project FAQs, or technical definitions | [Answer matching](frontend/src/portfolioAnswers.js), [project FAQs](frontend/src/projectFaqs.js), and [glossary](frontend/src/faqGlossary.js) |
| Layout, typography, or themes | [Portfolio styles](frontend/src/styles.css) and [chat styles](frontend/src/components/PortfolioChat.css) |
| Motion preferences and initial view | [Startup logic](frontend/index.html), [app](frontend/src/App.jsx), and [reduced-motion layout](frontend/src/components/StaticSite.jsx) |
| Downloadable CV | [PDF](frontend/public/Manoj-Kumar-Bondada-CV.pdf) and [download path](frontend/src/cv.js) |

<details>
<summary><strong>How contact delivery works</strong></summary>

The form checks whether mail is available before sending. If the status check reports that delivery is unavailable, the visitor can open a draft in their own email app.

- **[Hosted Site](https://manoj-kumar-portfolio-2026.mintyazalea4.chatgpt.site).** The frontend uses the same origin for `/api/contact/status` and `/api/contact`. Set `EMERGENT_EMAIL_KEY` in the Worker runtime for delivery. [Worker implementation](frontend/worker/index.js)
- **Separate FastAPI deployment.** Set `REACT_APP_BACKEND_URL` when building the frontend. Configure `MONGO_URL`, `DB_NAME`, `OWNER_EMAIL`, `EMAIL_FROM_NAME`, and `EMERGENT_EMAIL_KEY` on the backend, and set `CORS_ORIGINS` to the frontend origin. The API sends the message and records it in MongoDB. [Frontend example](frontend/.env.example) · [FastAPI service](backend/server.py) · [Mail service](backend/email_service.py)

</details>
