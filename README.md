# Manoj Kumar · Interactive portfolio

[![Manoj Kumar’s interactive portfolio, featuring the articulated robot from the Three.js scene](docs/images/portfolio-cover.webp)](https://manojkumarbondada.vercel.app/)

**[Explore the live portfolio ↗](https://manojkumarbondada.vercel.app/)** · [View Manoj’s CV](frontend/public/Manoj-Kumar-Bondada-CV.pdf) · [Run locally](#run-locally) · [Guide to the source](#guide-to-the-source)

Select **Projects** on the floor of the 3D studio and a robot arm brings the project window to you. Switch to **Main Mode** to scroll through the same work or ask the portfolio assistant a question. Both views introduce **B. Manoj Kumar**, a BTech Computer Science and Engineering student at Amrita Vishwa Vidyapeetham, Amritapuri (2025–2029).

## A tour of the portfolio

| Experience | Try it |
| --- | --- |
| **Robot Arm Mode** | Pick **About**, **Skills**, **Projects**, or **Contact** on the studio floor. The arm fetches a panel. Use the expand control for a flat reading view, then press Esc to close it. |
| **Main Mode** | Use the section menu to jump to Manoj’s background, areas of focus, skill groups, projects, or contact form. The header includes a downloadable CV. |
| **Reduced motion** | With reduced motion enabled in your system settings, the site opens in a simpler reading view with project links, skills, and contact details. |

### Ask MK Assistant

In Main Mode, open the chat button in the lower-left corner. Ask **“What is NexTune?”**, then choose **“See the demo”**. The assistant remembers which project you’re discussing. You can also browse questions by topic. Answers come from local portfolio data and run in the browser without an API key. When a detail is missing, the assistant offers a way to contact Manoj.

![Main Mode and a close-up of MK Assistant answering a question about NexTune](docs/images/main-and-assistant.webp)

## Featured projects

| [Circle Accuracy Challenge](https://manojkumar0013.github.io/Circle-Accuracy-Challenge/) | [HungryHub](https://hungry-hub-online-food-ordering-sys.vercel.app/) | [NexTune](https://manojkumar0013.github.io/EMOTION_BASED_MUSIC_WEBSITE/) |
| --- | --- | --- |
| ![Circle Accuracy drawing game](frontend/public/project-circle.webp) | ![HungryHub project artwork](frontend/public/project-hungryhub.svg) | ![NexTune music player artwork](frontend/public/project-nextune.svg) |
| Draw a circle freehand and see how closely it matches a perfect circle. Built with JavaScript and HTML Canvas. | Follow a food order from the customer to restaurant staff and delivery partners. Built with React, Express, and PostgreSQL. | Pick a mood, discover tracks, and build playlists. The browser player uses the Jamendo API. |
| [Game source ↗](https://github.com/ManojKumar0013/Circle-Accuracy-Challenge) | [Ordering system source ↗](https://github.com/ManojKumar0013/HungryHub-Online-Food-Ordering-System-) | [Music player source ↗](https://github.com/ManojKumar0013/EMOTION_BASED_MUSIC_WEBSITE) |

## Run locally

Use Node.js 22 and npm. From a terminal, run the following commands.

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

| To change… | Start here |
| --- | --- |
| Profile, skills, featured projects, or demo links | [Portfolio data](frontend/src/data.js) |
| Robot movement, floor targets, or panel controls | [Three.js scene](frontend/src/robot/scene.js) and [Robot Mode](frontend/src/components/RobotMode.jsx) |
| Chat responses, project FAQs, or technical definitions | [Answer matching](frontend/src/portfolioAnswers.js), [project FAQs](frontend/src/projectFaqs.js), and [glossary](frontend/src/faqGlossary.js) |
| Layout, typography, or themes | [Portfolio styles](frontend/src/styles.css) and [chat styles](frontend/src/components/PortfolioChat.css) |
| Downloadable CV | [PDF](frontend/public/Manoj-Kumar-Bondada-CV.pdf) and [download path](frontend/src/cv.js) |

<details>
<summary><strong>How contact delivery works</strong></summary>

The form checks whether mail is available before sending. If the status check reports that delivery is unavailable, the visitor can open a draft in their own email app.

- **[Hosted Site](https://manoj-kumar-portfolio-2026.mintyazalea4.chatgpt.site).** The frontend uses the same origin for `/api/contact/status` and `/api/contact`. Set `EMERGENT_EMAIL_KEY` in the Worker runtime for delivery. [Worker implementation](frontend/worker/index.js)
- **Separate FastAPI deployment.** Set `REACT_APP_BACKEND_URL` when building the frontend. Configure `MONGO_URL`, `DB_NAME`, `OWNER_EMAIL`, `EMAIL_FROM_NAME`, and `EMERGENT_EMAIL_KEY` on the backend, and set `CORS_ORIGINS` to the frontend origin. The API sends the message and records it in MongoDB. [Frontend example](frontend/.env.example) · [FastAPI service](backend/server.py) · [Mail service](backend/email_service.py)

</details>
