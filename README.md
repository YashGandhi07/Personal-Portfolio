# Yash Gandhi — Personal Portfolio

My portfolio, built with Next.js as a small developer workspace instead of a standard landing page. You can explore my projects, experience and skills through a file tree, editor, terminal and chat panel, or read them as regular pages.

**Website:** [https://yashgandhiportfoliowebsite.ca](https://yashgandhiportfoliowebsite.ca)

[![CI](https://github.com/YashGandhi07/Personal-Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/YashGandhi07/Personal-Portfolio/actions/workflows/ci.yml)

## Contents

- [Preview](#preview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [Testing and Quality](#testing-and-quality)
- [Deployment](#deployment)
- [Credits](#credits)

## Preview

Try it live at [yashgandhiportfoliowebsite.ca](https://yashgandhiportfoliowebsite.ca).

**Workspace** (`/browse`)

[![Developer workspace with chat, file explorer, editor and terminal](docs/images/workspace.jpg)](https://yashgandhiportfoliowebsite.ca/browse)

**Projects page redesign** (design concept)

![Design concept for the Projects page with exploded CPU and GPU models](docs/images/projects-redesign-concept.png)

## Features

- **Interactive workspace:** file explorer, tabbed editor, terminal and chat in one view. `Ctrl`/`Cmd` + `K` opens a command palette for files, pages and actions.
- **Terminal:** commands such as `ls`, `open`, `cat`, `projects`, `ask` and `goto`, with tab completion and history. `help` lists them all.
- **Project explorer:** project cards with previews and technologies, plus a source view of each project in the editor.
- **3D hardware visualizations:** CPU and GPU models that can be rotated, zoomed and separated into labelled parts.
- **Chat:** answers questions about my work, with a local fallback when the API is not configured.
- **Responsive layouts:** below 1024 px, the workspace shows one pane at a time with a tab bar.
- **Reduced motion:** animations respect the `prefers-reduced-motion` setting.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 15 (App Router) | Routing, static prerendering and the chat API route |
| React 19 | Workspace state and interactive components |
| TypeScript (strict) | Typed content model and compile-time checks |
| Tailwind CSS 4 | Utility styling; the workspace layout uses a dedicated stylesheet |
| Framer Motion | Animation on the About Me page |
| Three.js | WebGL rendering in the standalone hardware viewer |
| Anthropic SDK | Streaming chat responses, called only from the server |
| Lucide, React Icons | Interface and technology icons |

## Architecture

### Application structure

```text
src/
├── app/                        Routes, root layout, global styles, local fonts
│   └── api/chat/route.ts       Streaming chat endpoint
├── components/
│   ├── workspace/              Explorer, editor, terminal, chat, command palette
│   ├── ide/                    Shared page shell and styles
│   ├── about/  connect/  experience/  projects/  skills/
│   └── Hero3DRing.tsx          Navigation ring on /about
└── lib/
    ├── portfolio-content.ts    Projects, experience, skills, education
    ├── ide-files.ts            Workspace files generated from that content
    ├── skill-icons.ts          Icon and color for each skill
    └── contact.ts              Contact links
public/
├── hardware.html               Self-contained 3D viewer
└── models/                     CPU and GPU models (GLB)
```

| Route | Content | Rendering |
|---|---|---|
| `/` | Welcome screen | Static |
| `/browse` | Developer workspace | Static |
| `/about`, `/about-me` | Navigation ring and profile | Static |
| `/projects`, `/experience`, `/skills` | Portfolio content | Static |
| `/connect` | Contact details | Per request |
| `/api/chat` | Chat responses | Per request |
| `/hardware.html` | 3D viewer | Static file |

### Component organization

I kept route files thin: they set page metadata and compose components. Most pages share `PageShell`, which provides the header and background. `Workspace.tsx` owns the open tabs, active pane and terminal history, and passes state and callbacks to the panes. Terminal parsing (`terminal-commands.ts`) and chat state (`useChat.ts`) live outside the interface components, so I can change either one without touching the layout.

### Data flow

```mermaid
flowchart LR
    content[portfolio-content.ts] --> pages[Pages]
    content --> files[ide-files.ts] --> workspace[Editor and terminal]
    content --> prompt[Chat API system prompt]
    content --> fallback[Local chat answers]
    chat[Chat panel] --> api["/api/chat"]
    prompt --> api
    api -->|streamed text| chat
    fallback -->|API unavailable| chat
```

All of my content lives in `src/lib/portfolio-content.ts`. When I change a project, role or skill there, the pages, editor, terminal and chat all pick it up. A new skill may also need an entry in `skill-icons.ts`.

### Design decisions

- **Typed content instead of a CMS.** I keep content in TypeScript, so it is versioned with the code, checked by the compiler and needs no database. The cost is that every content change needs a deployment.
- **Static by default.** Most routes are prerendered. `/connect` is the exception: it renders per request because it reads a query parameter to choose its back link.
- **The 3D viewer sits outside the React application.** I bundled Three.js into `hardware.html`, so no other page downloads it. In exchange, the viewer does not share the site's components or styles, and the type checker does not cover its script.
- **Chat degrades to local answers.** If the endpoint is unavailable, the panel answers by matching keywords against the same content. The answers are less flexible, but the chat still works without an external service.
- **In-memory rate limiting.** The endpoint allows 20 requests per IP address in 10 minutes. The count is per server instance and resets on restart, so it limits casual overuse but is not a strict quota. A hard limit would need a shared store.
- **Self-hosted fonts.** Google Fonts sometimes returned URLs that broke the Next.js build, so I moved the font files into the repository. Builds no longer depend on it.

## Getting Started

### Prerequisites

- Node.js 20 or later (CI uses Node.js 24)
- npm

### Installation

```bash
git clone https://github.com/YashGandhi07/Personal-Portfolio.git
cd Personal-Portfolio
npm ci
npm run dev
```

The development server runs at `http://localhost:3000`. No environment variables are needed.

### Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint; warnings fail the check |
| `npm run typecheck` | Run the TypeScript compiler without output |

## Environment Configuration

There are no required variables.

| Variable | Required | Purpose |
|---|---|---|
| `ANTHROPIC_API_KEY` | No | Enables generated chat responses. Without it, `/api/chat` returns `503` and the chat panel uses local answers. |

For local development, set it in `.env.local`, which Git ignores:

```bash
ANTHROPIC_API_KEY=your-api-key
```

The key is read only on the server. Do not add the `NEXT_PUBLIC_` prefix, which would expose it to the browser. API usage is billed by the provider.

## Testing and Quality

I rely on static analysis and a full production build to catch problems. There are no automated unit or end-to-end tests yet, so interactive changes need a manual check in a browser at desktop and mobile widths.

Run the same checks as CI before opening a pull request:

```bash
npm run lint
npm run typecheck
npm run build
npm audit --omit=dev --package-lock-only --audit-level=high
```

[GitHub Actions](.github/workflows/ci.yml) runs them on every pull request and every push to `main`, in two jobs: one for linting, types and the build, and one that checks production dependencies for known vulnerabilities of high severity or above.

## Deployment

I host the site on [Vercel](https://vercel.com) with the default Next.js settings and deploy with the Vercel CLI. Pushing to `main` runs CI but does not deploy.

Link the directory once:

```bash
npm install --global vercel
vercel login
vercel link
```

Build a production deployment without moving the live domain:

```bash
vercel deploy --prod --skip-domain
```

Check the URL it prints, then make that deployment live:

```bash
vercel promote <deployment-url>
```

To return to an earlier deployment:

```bash
vercel rollback <deployment-url>
```

To enable generated chat responses in production, run `vercel env add ANTHROPIC_API_KEY production` and deploy again.

## Credits

- Fonts are distributed under the licenses in [`src/app/fonts/LICENSES.txt`](src/app/fonts/LICENSES.txt).
- The hardware viewer includes [Three.js](https://threejs.org), used under the MIT License.
- Parts of this site were built with AI assistance.
