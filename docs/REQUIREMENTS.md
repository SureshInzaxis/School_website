# Requirements Specification — Basaveshwara Primary (CBSE) School, Naregal

## 1. Project Overview
- **Institution**: Basaveshwara Primary (CBSE) School, Naregal, Karnataka, India
- **Management**: Shri Annadana Vijay Vidya Prasarak Samiti (SAVVP Samiti)
- **Affiliation**: CBSE, New Delhi (Affiliation No. 830645)
- **Established**: 2013
- **Classes**: I to X (Primary I–V, Middle VI–VIII, Secondary IX–X)

## 2. Technical & Scope Constraints
- **100% Static Export**: Next.js App Router with `output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`.
- **No Backend / Runtime**: No database, CMS, authentication, API routes, server actions, or payment gateways.
- **Content Management**: Centralized, strongly-typed TypeScript configuration and content files (`src/config/*`, `src/content/*`).
- **Privacy**: Exclude personal phone numbers, personal emails, dates of birth, father's names, and residential addresses of staff/board members from public static bundles.
- **SEO & Accessibility**: Full static HTML generation, JSON-LD (`School`, `EducationalOrganization`, `BreadcrumbList`), XML sitemap, `robots.txt`, WCAG 2.2 AA compliance, and responsive design across 320px–1920px.
