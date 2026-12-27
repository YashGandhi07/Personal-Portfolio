# Yash Gandhi | Portfolio

My personal website, designed as a working developer workspace. Visitors browse my projects, experience and skills through a file explorer, an editor, a terminal and a chat panel, or through regular pages.

**[yashgandhiportfoliowebsite.ca](https://yashgandhiportfoliowebsite.ca)**

![Next.js 15](https://img.shields.io/badge/Next.js_15-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React_19-20232a?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS_4-0f172a?style=flat-square&logo=tailwindcss&logoColor=38BDF8)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white)

## Features

- **Workspace:** a file explorer with tabbed files, a resizable terminal and a command palette (`Ctrl`/`Cmd` + `K`).
- **Terminal:** real commands such as `ls`, `open`, `cat`, `projects` and `goto`, with tab completion and history. Type `help` for the full list.
- **Chat:** answers questions about my work from the site's own content. If the chat service is unavailable, it falls back to built-in answers.
- **Project pages:** previews of each project, and an interactive [3D view of a CPU and GPU](https://yashgandhiportfoliowebsite.ca/hardware.html).
- **One source of content:** projects, roles and skills live in one typed file that the pages, terminal and chat all read.

## Pages

| Path | Content |
|---|---|
| `/` | Welcome screen |
| `/browse` | Developer workspace |
| `/projects` | Projects with previews |
| `/experience` | Work experience |
| `/skills` | Languages, frameworks and tools |
| `/about`, `/about-me` | Background |
| `/connect` | Contact details |

## Project structure

```
src/
├── app/                      # pages, fonts, global styles
│   └── api/chat/route.ts     # streaming chat endpoint
├── components/
│   ├── workspace/            # explorer, editor, terminal, chat, command palette
│   ├── projects/ experience/ skills/ about/ connect/
│   └── ide/                  # shared page layout
└── lib/
    ├── portfolio-content.ts  # projects, experience, skills, education
    ├── ide-files.ts          # files shown in the workspace
    └── contact.ts            # contact links
public/                       # résumé, images, 3D models and viewer
```

## Run it locally

Requires Node.js; CI uses version 24.

```bash
git clone https://github.com/YashGandhi07/Personal-Portfolio.git
cd Personal-Portfolio
npm install
npm run dev
```

Open http://localhost:3000. Everything except live chat works without configuration. To enable chat, create `.env.local` with an [Anthropic API key](https://console.anthropic.com/):

```
ANTHROPIC_API_KEY=your-key
```

## Quality checks

| Command | Checks |
|---|---|
| `npm run lint` | ESLint, no warnings allowed |
| `npm run typecheck` | TypeScript types |
| `npm run build` | Production build |

GitHub Actions runs all three on every pull request and push to `main`, and scans shipped dependencies for known vulnerabilities.

## Acknowledgements

Fonts are used under the licences in [`src/app/fonts/LICENSES.txt`](src/app/fonts/LICENSES.txt). Parts of this site were built with AI assistance.

## Contact

[Website](https://yashgandhiportfoliowebsite.ca) · [LinkedIn](https://www.linkedin.com/in/yash-gandhi-796ba9332/) · [Email](mailto:ygandhi@uoguelph.ca) · [GitHub](https://github.com/YashGandhi07)
