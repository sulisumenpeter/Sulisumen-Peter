# Sulisumen Peter — Portfolio Website

Personal engineering portfolio for **Sulisumen Peter** — AI Intelligent Systems & Automation Engineer, Full-Stack Software Developer, and Cybersecurity Practitioner based in Lagos, Nigeria.

## Overview

Built as a responsive single-page editorial portfolio framed in a deep forest-green canvas (`#112F27`), warm alabaster paper surface (`#FAF7F2`), pale sage accents (`#E4F0EA`), and vermilion focal highlights (`#EE4D2B`).

### Sections & Features

- **Hero & Proof Strip**: Three-column editorial header featuring an arched headshot portrait, stacked `AI + CODE + AUTOMATION + CYBERSECURITY` pillar, direct profile/PDF links, and a four-metric impact bar.
- **Capabilities, Toolkit & Process**: Six core engineering capabilities, a structured technical toolkit index, and a four-step architecture-to-handover workflow.
- **Selected Work & Case Study Modal**: Category-filterable showcase of nine shipped products and systems (`RedTeam AI Labs`, `LedgerSync`, `AfriTriage`, `AegisVoice`, `ClientBridge CRM`, `CVScan AI`, `AdIntelix`, `ApexRise Consulting`, and `Autonomous Job-Hunting Agent`), complete with architectural SVG schematics, interactive architecture modal, live URLs, and GitHub links.
- **Entrepreneurship & Delivery Impact**: Four-column delivery impact showcase highlighting projects shipped, business owners trained, CAC filings supported, and entrepreneurship programme support across six African countries.
- **Role Fit Matcher**: Interactive selector allowing hiring managers and clients to inspect role alignment across six engineering tracks and jump straight into relevant shipped projects.
- **Contact & Brief Composer**: One-click email copy, direct contact details, downloadable 2026 Portfolio PDF, and an interactive inquiry form that formats and dispatches structured project or role briefs.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons**: Lucide React
- **Typography**: Plus Jakarta Sans, DM Sans, and IBM Plex Mono

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   └── assets/aistudio/
│       ├── perfect_dc7a925a.jpg
│       └── Sulisumen_Peter_Professional_Portfolio_2026_a32bc580.pdf
├── src/
│   ├── components/
│   │   ├── CapabilitiesSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── ProjectSchematic.tsx
│   │   ├── RoleFitBand.tsx
│   │   ├── TopNav.tsx
│   │   └── WorkSection.tsx
│   ├── data/
│   │   └── portfolioData.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Local Development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

### Type Checking & Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Updating Content

All portfolio copy, metrics, projects, external links, toolkit categories, and role-fit mappings are centralized in `src/data/portfolioData.ts`. Update that file to add new projects, swap contact details, or revise stack entries without changing component layout code.

## Contact

- **Email**: [sulisumennyibangs@gmail.com](mailto:sulisumennyibangs@gmail.com)
- **GitHub**: [github.com/sulisumenpeter](https://github.com/sulisumenpeter)
- **LinkedIn**: [linkedin.com/in/sulisumen-peter](https://www.linkedin.com/in/sulisumen-peter/)
- **Location**: Lagos, Nigeria (Available for remote & international roles)
