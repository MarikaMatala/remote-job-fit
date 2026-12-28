# Remote Job Fit — Product Roadmap

**Last reviewed:** 2026-12-28  
**Project type:** Experimental job-discovery and skills-matching portfolio project.

## Product goal

Explore how public job information can be organised around remote-work location evidence and a user's own skills profile. The aim is to make job discovery more transparent, not to predict hiring outcomes or make eligibility decisions.

## Current implementation

| Area | Current state | Why it matters |
|---|---|---|
| Job discovery | Python workflows use documented public feeds; optional sources remain disabled until their terms and permitted use are confirmed | Respects provider rules and avoids treating public visibility as permission to collect or republish data. |
| Location filtering | Finland and worldwide evidence is prioritised; broader regional matches are candidates for manual review | Helps avoid presenting every remote-labelled vacancy as available to someone in Finland. |
| Skills matching | Heuristic comparison highlights overlapping and missing skills | Makes the reasoning behind a possible match more visible, while keeping limitations explicit. |
| Local data | Personal profile configuration is intended to remain local and ignored by Git | Reduces the risk of publishing personal job-search information. |
| Interfaces | Python CLI/API, SQLite workflow, TypeScript dashboard and simplified bilingual browser demo | Demonstrates both data-processing and user-interface aspects. |
| Public demo boundary | Browser demo uses illustrative client-side examples and does not fetch, cache or reproduce live listings | Keeps the public demo separate from provider data collection and local personal data. |

## Milestones and decisions

| Review date | Milestone or decision | Why / outcome |
|---|---|---|
| 2026-12-28 | Reviewed public source-permission and data-handling boundaries | Makes provider restrictions, local profile privacy and manual-search fallbacks explicit. |
| 2026-12-28 | Clarified the project as an experimental tool rather than a recruitment product | Prevents heuristic matching from being mistaken for hiring probability or a guarantee of eligibility. |
| 2026-12-28 | Documented the current public demo boundary | Visitors can distinguish the browser demonstration from the Python backend and local workflows. |

These dates record the documentation review, not the original implementation date of each component.

## Potential future directions

1. **Explainability:** make match reasons, missing evidence and uncertainty easier to inspect.
2. **Test coverage:** expand unit and API tests for location filtering, matching edge cases, persistence and source failures.
3. **Source governance:** maintain a documented review of provider terms and disable any adapter whose permitted use is unclear.
4. **Usability:** test Finnish and English terminology, filtering controls, keyboard access and responsive dashboard layouts.
5. **Data quality:** improve duplicate handling, stale-listing detection and transparent timestamps where source data supports them.
6. **User control:** review local profile editing, export and deletion flows so users can understand where their information is stored.

## Constraints and non-goals

- A match score is a heuristic text estimate, not a hiring probability.
- The tool does not verify qualifications, legal work eligibility, salary suitability or hiring outcomes.
- Do not scrape job sites or republish job-advert content unless the relevant provider explicitly permits the intended use.
- Do not commit real personal profile data, credentials, email settings or database exports.
- Potential directions are not delivery promises; implementation depends on technical value, data permissions and testing.
