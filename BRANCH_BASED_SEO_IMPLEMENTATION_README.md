# Branch-Based SEO Pages

## Overview

Branch-specific course and Study Abroad pages reuse the existing course and
Study Abroad interfaces while providing branch-specific SEO metadata, canonical
URLs, and structured data.

The feature publishes all 79 course records at each of the three training
branches (237 course-branch routes), one Study Abroad page, and location-
specific homepage, course-catalog, and contact pages for all three branches:

- Course and training pages use flat URLs with the branch name replacing the
  `chennai` suffix, for example `/data-analytics-training-in-velachery`.
- Location-specific homepages use `/{branch}`. The course catalog and Contact
  Us pages use `/courses/{branch}` and `/contact-us/{branch}`.
- Study Abroad is available only at `/study-abroad/velachery`.
- Velachery and Pallikaranai use short branch slugs (`velachery` and
  `pallikaranai`). The former `*-chennai` suffix routes redirect to these
  canonical URLs.
- `middleware.js` also routes other public pages with a branch suffix to their
  existing page content. Those unchanged-content variants keep the original
  page as their canonical and are not added to the sitemap.
- The existing root-level course pages and legacy parent redirects remain
  unchanged.

## Availability and branch facts

`lib/branchSeo.mjs` is the source of truth for branch details and
`COURSE_BRANCH_AVAILABILITY`. Per the expanded request, every course SEO record
is routed to each training branch. This route coverage does not independently
verify that every course is currently offered at every location.

The branch details use the dedicated branch/contact pages as confirmed by the
user. Pallikaranai and Tirunelveli structured data therefore use the
confirmed phone numbers; Tirunelveli uses the 4th-floor address and the
contact-page map URL.

## Page behavior

- `app/[slug]/page.jsx` handles canonical branch-specific course URLs.
- The previous nested course and training branch URLs permanently redirect to
  their flat canonical URLs.
- `app/study-abroad/[branchSlug]/page.jsx` permits branches with Study Abroad
  service enabled; currently that is Velachery only.
- `middleware.js` handles branch-suffix routing for other public pages and
  leaves APIs, Next.js assets, and admin routes outside the matcher.
- Course pages are generated for every course SEO record at each training
  branch; Study Abroad remains available only where the service is enabled.
- Course pages reuse `SingleCoursepage` or `NewInternalCourse`; Study Abroad
  reuses `NewStudyAbroadPage`.
- Homepage, course catalog, and Contact Us copy and metadata use the selected
  branch. Physical addresses appear in Contact Us rather than course heroes.
- Existing course copy is localized where it describes course availability.
  Other city references are preserved.
- Each branch URL gets its own title, description, canonical, Open Graph and
  Twitter metadata. Course routes include Course and BreadcrumbList JSON-LD;
  Study Abroad includes BreadcrumbList JSON-LD.
- Both `app/sitemap.js` and `next-sitemap.config.js` include the generated
  course URLs, Study Abroad URL, and the indexable homepage, course-catalog,
  and Contact Us variants.

## Updating route coverage

1. Update `COURSE_BRANCH_AVAILABILITY` in `lib/branchSeo.mjs` if the intended
   course or branch coverage changes.
2. Keep branch facts aligned with the confirmed source pages.
3. Update `BRANCH_URL_INVENTORY.csv` and the audit if the generated inventory
   changes.
4. Run the tests and production build below before shipping.

## Verification

```shell
node --test lib/branchSeo.test.mjs
npm run build
git diff --check
```

The URL inventory contains 247 indexable branch-specific URLs and is maintained
in `BRANCH_URL_INVENTORY.csv`. The routing findings and confirmed business
decisions are documented in `BRANCH_ROUTING_AUDIT.md`.
