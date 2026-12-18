# Content Mapping (Source: Institution Website.docx)

| Source Section | Target Route(s) | Content File | Notes |
|---|---|---|---|
| 1. Basic Institution Details | All pages (Header/Footer/SEO) | `src/config/institution.ts` | Name, Est. 2013, CBSE No. 830645 |
| 2. Contact Details | `/contact`, Header, Footer | `src/config/institution.ts` | Phones, Landline, Email, Timings, Maps |
| 3. About & History (Halakere Math, SAVVP Samiti) | `/about`, `/about/history`, `/about/trust` | `src/content/about.ts`, `history.ts`, `trust.ts` | 1943 vs 1950 Samiti year discrepancy noted |
| Vision, Mission & Aim | `/`, `/about/vision-mission` | `src/content/about.ts` | Grammar/typos lightly corrected |
| Core Values (12 values) | `/`, `/about/core-values` | `src/content/about.ts` | All 12 values preserved |
| Chairman & Principal Messages | `/`, `/about/chairman`, `/about/principal` | `src/content/leadership.ts` | Mr. Ravindranath Doddameti, Mr. B. H. Bandihal |
| 4. Academic Details & Curriculum | `/academics`, `/` | `src/content/academics.ts` | Primary (I–V), Middle (VI–VIII), Secondary (IX–X) |
| Academic Calendar (2026–2027) | `/academics/calendar` | `src/content/academics.ts` | External PDF link integrated |
| Teaching Methodology – English | `/academics/methodology` | `src/content/academics.ts` | 9 methodologies preserved |
| Faculty and Staff (50 records) | `/faculty` | `src/content/faculty.ts` | Deduplicated; personal phone/email excluded |
| 5. Admission Details | `/admissions` | `src/content/admissions.ts` | Enquiry number & WhatsApp; unconfirmed sections hidden |
| 6. Infrastructure & Facilities | `/facilities`, `/` | `src/content/facilities.ts` | 20 computers, Science lab, PE, Music, Transport, No Hostel |
| 7–8. Photos, Videos, Events, Achievements | `/gallery`, `/events` | `src/content/gallery.ts`, `events.ts` | Hidden/empty until client supplies approved media |
| 9. Social Media | Header, Footer, `/contact` | `src/config/institution.ts` | Facebook, Instagram, YouTube |
| 11. RTE (Article 21-A, RTE Act 2009) | `/rte` | `src/content/rte.ts` | Full provisions formatted |
| Board of Directors | `/about/management` | `src/content/management.ts` | 10 members; DOB, father's name, address excluded |
