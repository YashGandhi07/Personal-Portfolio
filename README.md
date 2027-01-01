# Yash Gandhi: Personal Portfolio

My portfolio: one continuously scrolling page about my work in software engineering and AI, with an animated Toronto skyline.

### [yashgandhiportfoliowebsite.ca](https://yashgandhiportfoliowebsite.ca)

[![CI](https://github.com/YashGandhi07/Personal-Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/YashGandhi07/Personal-Portfolio/actions/workflows/ci.yml)

![Homepage with the Toronto skyline at night](docs/images/home.jpg)

## Sections

1. **Homepage:** a night photo of Toronto by [Benson Kua](https://commons.wikimedia.org/wiki/File:All_Lit_Up_(3030712069).jpg), extended to the left and relit. A small WebGL shader changes the light of the CN Tower and its reflection every ten seconds. The cursor makes ripples in the lake, and a click on the tower brings its next colour. "See how it works" redraws the picture as a blueprint with live readings from the running code.
2. **Tech stack:** 50 floating logos, placed so that they never overlap on any screen width. Pointing at one draws lines to everything it was used with, and names the work.
3. **Technical projects:** PersonalCloud, IntegrityCore, Avenure and NORTHFLINT, each with a picture. A card links to its repository, and "See how it works" opens a dialog with architecture, decisions and measured results.
4. **Experience:** a timeline that draws itself while scrolling, across on large screens and downwards on small ones. The current position pulses.
5. **Contact**

## Technology

| Technology | Purpose |
|---|---|
| Next.js 15, React 19, TypeScript | One statically rendered page |
| Tailwind CSS 4 | Styling |
| GSAP, ScrollTrigger, Lenis | Entrances, split headings, magnetic buttons, scroll animations and smooth scrolling |
| WebGL | The shader behind the skyline |

## Structure

```text
src/
├── app/                 The page, layout, global styles and font
├── components/          One file per section, and the skyline
└── lib/
    ├── content.ts       Projects and experience
    ├── tech.ts          Logos and the layout that keeps them apart
    ├── contact.ts       Contact links
    └── motion.ts        Reduced motion, visibility and scrolling helpers
public/projects/         The four project pictures, in two sizes
public/skyline/          The photo, a still of the finished picture, and the mask of what the tower lights
```

## Design decisions

- **One light for tower and water.** A mask marks the tower, traced on the photo, and its reflection. The shader keeps their brightness and replaces the colour, so the reflection always matches. The photo's long exposure smoothed the lake, so the shader also draws the waves.
- **Project pictures.** IntegrityCore is a still photograph. The others have a short silent loop that plays only on screen. The processor is a photograph. The devices are rendered in Blender: Avenure shows real app screens, PersonalCloud an illustration of synced files. The cloud is a photograph. Sources and licences are credited under the cards, and the edited pictures with CC BY-SA photos keep those licences.
- **Logos in cells.** Each logo moves freely inside its own cell, so overlaps are impossible, and a test checks it at eight sizes.
- **Reduced motion.** With `prefers-reduced-motion`, the page shows finished states without movement.
- **Old links keep working.** The pages of the previous site redirect to the matching section.

## Getting started

Node.js 22 or later. No environment variables are needed.

```bash
git clone https://github.com/YashGandhi07/Personal-Portfolio.git
cd Personal-Portfolio
npm ci
npm run dev
```

The same checks as in CI:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm audit --omit=dev --package-lock-only --audit-level=high
```

There are no end-to-end tests, so interactive changes need a check in a browser at desktop and mobile widths.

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

## Credits

- Space Grotesk and DM Mono are distributed under the licenses in [`src/app/fonts/LICENSES.txt`](src/app/fonts/LICENSES.txt).
- Most technology logos come from [Devicon](https://devicon.dev) (MIT), [SVG Logos](https://github.com/gilbarbara/logos) (CC0), [VSCode Icons](https://github.com/vscode-icons/vscode-icons) (MIT) and [Simple Icons](https://simpleicons.org) (CC0). All logos belong to their owners.
- Parts of this site were built with AI assistance.

## Photo credit

The skyline is adapted from [All Lit Up](https://commons.wikimedia.org/wiki/File:All_Lit_Up_(3030712069).jpg) by Benson Kua, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). The shore left of the stadium is made from other parts of the same photo, and the sky, colours and water were changed. The files in `public/skyline/` are shared under the same licence.

The project pictures use two more photos, both cropped and recoloured: the [processor](https://commons.wikimedia.org/wiki/File:AMD_Ryzen_Threadripper_1920X_(Paul%27s_Hardware)_009.png) by Paul's Hardware, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), and the [cloud](https://commons.wikimedia.org/wiki/File:White_Cumulus_Clouds_against_Blue_Sky_(4).jpg) by Lance Vanlewen, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
