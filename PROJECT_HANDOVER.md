# Avendris Foundation: Project Handover Documentation

This document serves as the official launch-ready documentation and handover guide for the Avendris Foundation institutional website frontend.

## 1. Project Overview
This project is a high-performance, single-page application (SPA) built to serve as the institutional face of the Avendris Foundation. It implements the complete Phase 1 and Phase 2 structural requirements, including a robust dynamic program architecture and comprehensive SEO capabilities.

## 2. Technology Stack
- **Framework**: React 18
- **Build Tool**: Vite (Lightning fast HMR and optimized production builds)
- **Routing**: React Router v6 (`react-router-dom`)
- **SEO & Head Management**: React Helmet Async (`react-helmet-async`)
- **Icons**: Lucide React (`lucide-react`)
- **Styling**: Vanilla CSS Modules (`*.module.css`) with global variables (`index.css`)

## 3. Getting Started
### Local Development
To run the project locally, ensure you have Node.js installed, then run:
```bash
npm install
npm run dev
```
The application will be accessible at `http://localhost:5174`.

### Production Build
To create an optimized production bundle, run:
```bash
npm run build
```
The output will be placed in the `/dist` directory, ready to be deployed to any static host (Vercel, Netlify, AWS S3, etc.).

## 4. Architecture & Key Features

### 4.1. SEO Configuration
The application uses `react-helmet-async`. The provider wraps the entire application in `src/main.jsx`. 
Every individual page (e.g., `Home.jsx`, `About.jsx`, `Impact.jsx`) imports `<Helmet>` to inject its own unique `<title>` and `<meta name="description">` tags to ensure optimal search engine indexing. Legal pages (Privacy, Terms) utilize `<meta name="robots" content="noindex, follow" />`.

### 4.2. Dynamic Programs Implementation
To easily manage the 10+ core programs without code duplication, a dynamic template system is used:
- **Data Source**: `src/data/programsData.js` acts as a local JSON data store.
- **Template**: `src/components/ProgramDetail.jsx` rigorously enforces the required program structure (Need Statement, Objectives, Activities, Community Impact, Metrics, Partners, Funding Priorities).
- **Routing**: `src/pages/ProgramPage.jsx` catches the dynamic route (`/programs/:id`) and renders the data.

### 4.3. Premium Styling System
- **Global Tokens**: All theme colors, typography rules, spacing, and shadows are strictly defined as CSS Custom Properties in `src/index.css`.
- **CSS Modules**: Component-specific styling (like the Hero Section in `Home.module.css`) uses CSS Modules to prevent global scope pollution.
- **Premium Effects**: The UI utilizes glassmorphism (`backdrop-filter: blur`), CSS clamp for fluid typography, and hardware-accelerated micro-animations (`transform`, `opacity`).

## 5. Next Steps: Headless CMS Integration (WordPress/Strapi)
The current architecture uses hardcoded data and local files (`programsData.js`) to achieve the launch-ready state. Because the client requested CMS capabilities, this React architecture is perfectly positioned to transition to a **Headless CMS** setup:

1. **WordPress via REST API**: If WordPress is strictly required, you can set up a WP instance, install the "ACF" (Advanced Custom Fields) plugin to replicate the `ProgramDetail` structure, and fetch the data in `App.jsx` using the WP REST API or WPGraphQL.
2. **Modern Alternatives**: Alternatively, you could easily plug this into Sanity, Contentful, or Strapi by simply replacing the local `programsData` imports with standard `fetch` or `axios` calls inside a `useEffect` hook.

## 6. Launch Checklist
- [x] All placeholder routes developed
- [x] SEO Metadata applied to all pages
- [x] Accessibility (WCAG) Statement published
- [x] Responsive layout verified (Mobile & Desktop)
- [x] Zero build errors/warnings

*Project successfully handed over and ready for deployment.*
