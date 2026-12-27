<h1 align="center">Yash Gandhi — Portfolio</h1>

<p align="center">
  My personal portfolio, built as an interactive developer workspace: an IDE-style site with an AI assistant that answers questions about my work.
</p>

<p align="center">
  <a href="https://yashgandhiportfoliowebsite.ca"><b>🌐 Live site →</b></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js_15-000000?style=flat-square&logo=nextdotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/React_19-20232a?style=flat-square&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_4-0f172a?style=flat-square&logo=tailwindcss&logoColor=38BDF8" />
  <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white" />
  <img src="https://img.shields.io/badge/Claude_API-191919?style=flat-square&logo=anthropic&logoColor=white" />
</p>

---

## ✨ Highlights

- **IDE-style browsing:** the portfolio is presented as a code editor, with a file explorer (`README.md`, `skills.json`, `contact.sh`) and pages that open like files.
- **AI assistant:** a chat panel backed by a Next.js API route (`/api/chat`) that streams responses from the Claude API, so visitors can ask about my projects and experience.
- **Animated landing:** a welcome intro, a "compile" hero, a 3D ring and spotlight background effects, built with Framer Motion.
- **Content-driven:** projects, skills, experience and contact info live in typed data files under `src/lib/`, so updating the site means editing data, not layouts.

## 🗂️ Structure

```
src/
├── app/
│   ├── page.tsx              # welcome / landing
│   ├── browse/               # IDE-style workspace
│   ├── about/ · about-me/    # about pages
│   ├── projects/             # project showcase with previews
│   ├── experience/           # experience timeline
│   ├── skills/               # skills grid
│   ├── connect/              # contact
│   └── api/chat/route.ts     # streaming AI assistant endpoint
├── components/
│   ├── ide/                  # editor shell, explorer, shared UI
│   ├── Hero3DRing.tsx        # 3D hero visual
│   ├── CompileHero.tsx       # animated hero
│   ├── WelcomeIntro.tsx      # intro screen
│   └── ...                   # per-section content components
└── lib/
    ├── portfolio-content.ts  # projects, experience, bio
    ├── ide-files.ts          # files shown in the editor
    ├── skill-icons.ts        # skill → icon mapping
    └── contact.ts            # contact links
```

## 🚀 Running locally

```bash
git clone https://github.com/YashGandhi07/Personal-Portfolio.git
cd Personal-Portfolio
npm install
```

The AI assistant needs an Anthropic API key. Create a `.env.local` file and set the variable read in `src/app/api/chat/route.ts`, then:

```bash
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # ESLint
```

Parts of this site were built with AI assistance (Claude).

## 📫 Contact

[Portfolio](https://yashgandhiportfoliowebsite.ca) · [LinkedIn](https://www.linkedin.com/in/yash-gandhi-796ba9332/) · [Email](mailto:ygandhi@uoguelph.ca) · [GitHub](https://github.com/YashGandhi07)
