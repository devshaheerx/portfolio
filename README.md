# Syed Shaheer Ahmed — Developer Portfolio

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3-0AE448?logo=greensock&logoColor=black)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

My personal portfolio as a Full-Stack MERN Developer: projects with live demos, experience, skills, university work, and CV downloads in one place.

**Live site:** [shaheer-portfolio-sage.vercel.app](https://shaheer-portfolio-sage.vercel.app)

## Features

- **Live project board in the hero:** an animated Kanban board that shows real-time collaboration, the kind of feature I build
- **GSAP animations:** a timed hero entrance, a scroll progress bar, and an experience timeline that draws itself as you scroll (ScrollTrigger, so it works in Chrome, Safari and Firefox)
- **Scroll reveals:** sections animate each time they come into view
- **Dark and light mode:** follows your system setting, remembers your choice, and loads without a flash of the wrong theme
- **Projects with live demos:** "View code" and "Live demo" buttons for every project that's deployed
- **Full skills overview:** languages, frontend, backend, database, auth and security, tools, engineering, and ways of working
- **Two CV downloads:** a 1-page resume and a 2-page detailed CV
- **Email options that always work:** copy the address or open a new email in Gmail
- **Fully responsive:** tested from 320px phones to 1920px desktops
- **Accessible:** keyboard focus styles, screen-reader labels, and reduced-motion support (animations turn off if your system asks for less motion)
- **Fast:** every page is pre-rendered as static HTML

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (`@theme` tokens, class-based dark mode) |
| Animation | GSAP 3 with ScrollTrigger and `@gsap/react`, CSS transitions |
| Icons | Lucide React |
| Fonts | Bricolage Grotesque, IBM Plex Sans (self-hosted with Fontsource) |
| Build | Turbopack |
| Code quality | ESLint 9 |
| Hosting | Vercel |

## Sections

1. **Hero:** intro, live project board, and links to work and contact
2. **About:** summary, education, recognition and certifications, and skills
3. **Experience:** timeline of three internships (CodeAlpha, Cloud Nine Webbers, Techzone Learning)
4. **Selected work:** Orbit, Ledger, Pulse and Snip, each with the hardest part explained, plus more projects (E-Commerce Store, Brand Shop, Kanban Board, Habit Tracker, Weather App)
5. **University projects:** HydroBin X (final year project) and others
6. **Contact:** email options and CV downloads

## Project structure

```
Portfolio/
├── app/
│   ├── page.tsx              # The page layout and all sections
│   ├── data.ts               # All content: projects, experience, skills, awards, links
│   ├── layout.tsx            # Fonts, metadata, and the no-flash theme script
│   ├── globals.css           # Tailwind v4 theme, dark mode, and animations
│   └── components/
│       ├── GsapEffects.tsx   # GSAP hero entrance, scroll progress bar, timeline draw
│       ├── LiveBoard.tsx     # Animated Kanban board in the hero
│       ├── RevealObserver.tsx# Scroll reveal animations
│       ├── ProjectPreview.tsx# Browser-style project previews
│       ├── Navbar.tsx, ThemeToggle.tsx, CvMenu.tsx, EmailActions.tsx, Photo.tsx, icons.tsx
└── public/
    ├── profile.jpg
    ├── Syed_Shaheer_Ahmed_Resume.pdf
    └── Syed_Shaheer_Ahmed_CV.pdf
```

## Run it locally

**Prerequisite:** Node.js 20.9 or newer.

```bash
git clone https://github.com/devshaheerx/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the production site |
| `npm start` | Run the production build |
| `npm run lint` | Check the code with ESLint |

No environment variables are needed.

## Update the content

All text lives in `app/data.ts`: projects, experience, skills, awards, and links.

- **Photo:** save it as `public/profile.jpg`
- **CVs:** replace `public/Syed_Shaheer_Ahmed_Resume.pdf` and `public/Syed_Shaheer_Ahmed_CV.pdf`
- **Live demo button:** add `live: "https://..."` to any project in `app/data.ts`
- **Skills:** edit the `skills` list in `app/data.ts`

Every push to GitHub redeploys the live site on Vercel automatically.

## Contact

- Email: syedshaheerahmed90@gmail.com
- LinkedIn: [linkedin.com/in/syedshaheerahmeddev](https://www.linkedin.com/in/syedshaheerahmeddev/)
- GitHub: [github.com/devshaheerx](https://github.com/devshaheerx)
