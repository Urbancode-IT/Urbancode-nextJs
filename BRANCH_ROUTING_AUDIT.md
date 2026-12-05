# Branch-Based SEO Routing Audit

## Status

Location-specific routing is implemented for the three configured branches.
The feature adds 237 course-branch routes (79 course records per branch), one
Velachery Study Abroad route, and homepage, course-catalog, and Contact Us
variants for each branch. Other public pages accept a branch suffix and reuse
their original content.

## Repository and routing architecture

- Next.js 15.5.25 using the App Router.
- Canonical category, course, and branch-specific course pages are generated
  by `app/[slug]/page.jsx`. `generateStaticParams` is driven by
  `CATEGORY_SEO_ROUTES`, `COURSE_SEO_ROUTES`, and the branch route records.
- There are 16 category route records and 79 individual course route records.
  The course records include seven `trainingSlug` aliases and two
  `trainingOnly` records.
- `app/courses/[categorySlug]/[courseSlug]/page.jsx` and
  `app/training/[slug]/page.jsx` permanently redirect legacy course paths.
  Their branch variants permanently redirect to the flat branch-specific
  course URL.
- `lib/courseSlugs.js` and `lib/seoRoutesData.mjs` map legacy routes and
  canonical SEO slugs.
- Course pages use either `SingleCoursepage`/`NewInternalCourse` or the shared
  category page. The current root-level SEO route resolves both kinds.
- `/study-abroad` renders `NewStudyAbroadPage` from a client page component;
  its metadata is defined in `app/study-abroad/layout.js`. Country pages and
  English-proficiency pages have separate routes and are out of scope for
  branch variants per the supplied requirements.
- The supplied audit scope is the 79 individual course records, not the 16
  category landing pages. Existing standalone location SEO pages are separate
  and should remain unchanged.

## Route inventory and URL decision

There are 79 candidate course records. Their source of truth is
`COURSE_SEO_ROUTES` in `lib/seoRoutesData.mjs`; each record contains the
display name, canonical root-level SEO slug, legacy category/course slugs,
and optional training slug. The canonical course URLs currently look like
`/{seoSlug}`.

The task examples instead use legacy URLs:

| Course | Existing legacy route | Current behavior | Requested branch example |
| --- | --- | --- | --- |
| AI-Powered Full Stack | `/courses/fullstack-development/ai-powered-fullstack` | Permanent redirect to `/ai-powered-fullstack-training-in-chennai` | `/ai-powered-fullstack-training-in-velachery` |
| AWS & DevOps | `/training/aws-devops` | Permanent redirect to `/aws-devops-training-in-chennai` | `/aws-devops-training-in-velachery` |

The branch-specific canonical URL replaces the `-in-chennai` suffix of the
course SEO slug with the selected branch name. Legacy nested paths and old
`/{course-seo-slug}/{branch}` paths permanently redirect to this flat URL.
Each generated branch URL has one indexable canonical.

Study Abroad's only branch URL is `/study-abroad/velachery`. No
Pallikaranai or Tirunelveli Study Abroad route is generated.

Homepage routes use `/{branch}`, while the course catalog and Contact Us use
`/courses/{branch}` and `/contact-us/{branch}`. Middleware routes other public
suffix URLs to their existing pages; unchanged-content pages retain their
original canonical and are not listed in the sitemap. APIs and admin pages are
excluded.
The former `velachery-chennai` and `pallikaranai-chennai` branch suffixes
permanently redirect to the shorter canonical slugs.

The legacy nested course route family was confirmed. The user later expanded
the route scope to every course at all three branches, superseding the
featured-course-only availability scope. Tirunelveli Kids Coding is covered
only where it exists as an individual course SEO record.

## Existing branch data

| Branch | Address supported by branch/contact page | Map link supported by contact page | Phone supported by branch page |
| --- | --- | --- | --- |
| Velachery | 52/159, Velachery Rd, next to Guru Nanak College, near Phoenix Marketcity, Anna Garden, Velachery, Chennai, Tamil Nadu 600042 | `https://www.google.com/maps?cid=9830790481062909186` | +91 98787 98797; the Velachery page also lists +91 85980 95980 for Study Abroad |
| Pallikaranai | 9/29, 5th St, Kamakoti Nagar, Pallikaranai, Chennai, Tamil Nadu 600100 | `https://www.google.com/maps?cid=3800681766627067121` | +91 98787 98797 on the Pallikaranai landing page |
| Tirunelveli | Fab Sapphire Towers, No.29/5, 4th Floor, South Bye Pass Road, Tirunelveli, Tamil Nadu 627005 | `https://maps.app.goo.gl/6VQpva4Me3jy1QpY6` on the contact page | +91 99676 99674 on the Tirunelveli landing/contact page |

The root `app/layout.js` structured data conflicts with the dedicated pages:

- Pallikaranai's phone is listed as +91 9429694123 in root structured data but
  +91 98787 98797 on its dedicated branch page.
- Tirunelveli's root structured data lists +91 9878798797 and the 3rd floor;
  the dedicated page/contact information lists +91 99676 99674 and the 4th
  floor.
- Tirunelveli has different map links in root structured data and the contact
  page.

The user confirmed that dedicated branch pages and contact cards are the
authoritative source for these details. The central branch configuration now
uses the phone, floor, and map values shown in the table above.

## Branch course coverage

There is no central per-course/per-branch availability matrix in the
repository. `app/data/newCourseData.js` includes shared course FAQ copy that
claims availability at multiple locations; this common copy is not a
course-specific branch availability matrix. Per the latest request,
`COURSE_BRANCH_AVAILABILITY` generates all 79 course SEO records for each of
the three training branches (237 routes). This is requested route coverage,
not independent confirmation that each course is currently offered at every
branch. IELTS/English-proficiency URLs are not among the 79 course SEO records.

## Metadata, canonical, sitemap, robots, and schema

- `app/[slug]/page.jsx` creates unique metadata and a self-canonical URL for
  each root SEO course page and each flat branch-specific course page. Branch
  pages also render Course and BreadcrumbList JSON-LD.
- Existing legacy nested course and training pages redirect and do not have
  their own metadata.
- `app/sitemap.js` includes the 79 root SEO course URLs, 16 category URLs,
  all 237 branch course URLs, the branch home/catalog/contact variants, the
  Velachery Study Abroad URL, country URLs, static URLs, and other content.
- `next-sitemap.config.js` includes the same course and
  home/catalog/contact branch URLs. Unchanged-content suffix routes are
  intentionally omitted because their canonical points to the original page.
- `app/robots.js` allows public routes and disallows private/admin paths. No
  branch paths are specifically blocked.
- Root JSON-LD defines branch organizations in `app/layout.js` from the
  confirmed central branch configuration.

## Reusable components and anticipated implementation files

The existing page UI is reused through the current course route resolver and
renderers:

- `app/[slug]/page.jsx`
- `app/courses/[categorySlug]/[courseSlug]/SingleCoursepage.jsx`
- `app/components/CourseLayout/NewInternalCourse.jsx`
- `app/components/StudyAbroad/v2/NewStudyAbroadPage.jsx`

The implementation uses `middleware.js` for public suffix routing,
`lib/branchSeo.mjs` for branch facts and generated course routes, App
Router pages for course/training variants, and branch-aware rendering for the
homepage, course catalog, and Contact Us. Indexable location-specific pages
have self-canonicals; unchanged-content variants keep the original canonical.
Physical addresses are displayed on Contact Us rather than in course heroes.

## Build and tests

- The project has a production build command (`npm run build`) but no
  repository test script.
- `node --test lib/branchSeo.test.mjs` passes, covering all course/branch
  combinations, unique paths, branch-aware navigation, and controlled copy
  localization.
- `npm run build` passes and statically generates 237 course-branch routes,
  including training-only routes, plus the Study Abroad branch route.
- Production HTTP checks passed for all 247 indexable branch URLs: each
  responded with HTTP 200, course routes had self-canonicals, course titles
  included the branch, Course JSON-LD was present, and every URL appeared in
  the sitemap. An unknown branch route returned HTTP 404.
- All 77 category-backed catalog course records map to branch routes; the two
  training-only records are linked separately in the branch catalog.
- `git diff --check` passes.

## Confirmed decisions

- **Course route coverage:** Generate a branch route for every course SEO
  record at all three training branches, as requested in the latest scope.
- **URL family:** Use flat course slugs with the branch name replacing
  `chennai`; permanently redirect the previous nested branch URLs.
- **Business facts:** Use the dedicated branch/contact page values for
  Pallikaranai and Tirunelveli, including the Tirunelveli 4th floor and
  contact-page map link.
