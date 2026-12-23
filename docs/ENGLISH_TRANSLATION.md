# English translation progress

The public English branch extends the existing Lovable routes without altering Portuguese content, permissions, the database schema or paid integrations.

- New public routes: news (index/detail), publications, wiki (index/detail), useful links, international profiles, press coverage and interviews.
- The public CMS remains the source of truth. Existing translations are keyed by exact source text; edited or new entries retain the source and display a pending-translation notice for untranslated descriptions. Original source documents and editorial wiki discussion remain accessible in Portuguese.
- Initial catalog includes the 17 published news headlines and summaries, 5 published wiki entries, 10 international profiles, 29 useful links, and publication titles as of 23 December 2026.
- Completed 56 case studies (all four text fields and categories) and 22 published institutional work plans (150 projects), connected to live CMS records; thematic English pages now use published plans.
- Added English public routes for the career atlas, legal framework, diversity, agency assignments, attrition and probation observatories, environmental plans and appointment/recognition campaigns. The detailed source documents remain accessible in Portuguese.
- All 17 published news articles now have full English versions (as well as titles and summaries).
- Remaining for exact content and functional parity: full parity of the career dashboard, legal/observatory editorial text, salary campaign and diversity details, and member-area localization as applicable. The administrative panel is unchanged.
- Wiki source contains a discrepancy on the origin of the career (2007 versus the career page's 2015 date); the translation preserves the source. Editorial verification is needed before correction.
- No paid translation service is used; the administrative and member-only pages remain in Portuguese. Translation must be expanded as the CMS changes. Do not describe the site as fully translated until the outstanding content is complete and all routes pass build and functional checks. Local TypeScript and production build were successful on the recovered source. The existing database authorization tests require a live Supabase environment; tests performing writes were not executed against production.
