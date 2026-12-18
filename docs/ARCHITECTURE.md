# Architecture Documentation

## 1. Folder Structure
- `src/config/`: Centralized institution settings (`institution.ts`), navigation (`navigation.ts`), theme tokens (`theme.ts`), SEO metadata (`seo.ts`), and feature flags (`features.ts`).
- `src/content/`: Domain-specific static content modules (`about.ts`, `history.ts`, `trust.ts`, `leadership.ts`, `management.ts`, `academics.ts`, `faculty.ts`, `facilities.ts`, `admissions.ts`, `gallery.ts`, `events.ts`, `disclosure.ts`, `rte.ts`).
- `src/types/`: TypeScript interfaces for all configuration and content models.
- `src/components/`:
  - `layout/`: Three-level `Header` (TopBar, BrandingBar, MainNav + MobileDrawer) and `Footer`.
  - `home/`: Homepage sections (Hero, AnnouncementBar, Highlights, Welcome, AcademicProgrammes, VisionMission, LeadershipMessages, FacilitiesPreview, CoreValues, NewsEvents, GalleryPreview, AdmissionBanner, ContactLocation).
  - `shared/`: `PageBanner`, `Breadcrumbs`, `JsonLd`, `SectionHeading`.
  - `faculty/`: Client-side searchable and filterable `FacultyDirectory`.
  - `gallery/`: Filterable `GalleryGrid` with accessible lightbox.
  - `admissions/`: `WhatsAppEnquiryForm` (client-side validation, opens `wa.me` without storing data).
- `src/app/`: Next.js App Router pages, `sitemap.ts`, `robots.ts`, `not-found.tsx`.

## 2. Reusability
All institution-specific data is isolated in `src/config/institution.ts` and `src/content/*`. Updating these files and `public/images/*` allows the codebase to be reused for other institutions.
