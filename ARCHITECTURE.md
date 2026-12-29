# Architecture overview

Remote Job Fit has two distinct user-facing surfaces: a local Python application (CLI/API and optional dashboard) and a static public browser demo. The public demo does **not** call the Python backend or collect live listings.

```mermaid
flowchart TD
  Sources["Documented public job feeds"] --> Adapters["Source adapters"]
  Adapters --> Normalize["Normalize and filter listings"]
  Normalize --> Match["Skills and experience matching"]
  Profile["Local skills profile<br/>config/profile.yaml"] --> Match
  Match --> Store["SQLite storage"]
  Store --> CLI["Python CLI"]
  Store --> API["FastAPI"]
  API --> Dashboard["TypeScript dashboard"]
  Store --> Export["CSV export"]
  Store --> Digest["Optional email digest"]
  Taxonomy["Finnish / English job-title taxonomy"] --> Match
  Demo["Static browser demo<br/>illustrative client-side data"] -.-> Manual["Original job-source links"]
  click Adapters "https://github.com/MarikaMatala/remote-job-fit/tree/main/src/remotefit/" "Open src/remotefit/" _blank
  click Normalize "https://github.com/MarikaMatala/remote-job-fit/tree/main/src/remotefit/" "Open src/remotefit/" _blank
  click Match "https://github.com/MarikaMatala/remote-job-fit/tree/main/src/remotefit/" "Open src/remotefit/" _blank
  click Profile "https://github.com/MarikaMatala/remote-job-fit/blob/main/config/profile.example.yaml" "Open config/profile.example.yaml" _blank
  click Store "https://github.com/MarikaMatala/remote-job-fit/tree/main/src/remotefit/" "Open src/remotefit/" _blank
  click CLI "https://github.com/MarikaMatala/remote-job-fit/tree/main/src/remotefit/" "Open src/remotefit/" _blank
  click API "https://github.com/MarikaMatala/remote-job-fit/tree/main/src/remotefit/" "Open src/remotefit/" _blank
  click Dashboard "https://github.com/MarikaMatala/remote-job-fit/tree/main/web/src/" "Open web/src/" _blank
  click Export "https://github.com/MarikaMatala/remote-job-fit/tree/main/src/remotefit/" "Open src/remotefit/" _blank
  click Digest "https://github.com/MarikaMatala/remote-job-fit/tree/main/src/remotefit/" "Open src/remotefit/" _blank
  click Taxonomy "https://github.com/MarikaMatala/remote-job-fit/blob/main/config/job_titles.yaml" "Open config/job_titles.yaml" _blank
  click Demo "https://github.com/MarikaMatala/MarikaMatala.github.io/blob/main/remote-job-fit-demo.html" "Open https://github.com/MarikaMatala/MarikaMatala.github.io/blob/main/remote-job-fit-demo.html" _blank
  click Manual "https://github.com/MarikaMatala/remote-job-fit/blob/main/docs/JOB-SOURCE-PERMISSIONS.md" "Open docs/JOB-SOURCE-PERMISSIONS.md" _blank
  click Sources "https://github.com/MarikaMatala/remote-job-fit/blob/main/docs/JOB-SOURCE-PERMISSIONS.md" "Open docs/JOB-SOURCE-PERMISSIONS.md" _blank
```

## Interactive diagram

Select a diagram node to open its corresponding source file, folder or project page in GitHub. Links open in a new tab.

## Component map

| Area | Responsibility |
|---|---|
| `src/remotefit/` | Python package: source retrieval, filtering, matching, persistence, CLI and API |
| `config/` | Example local profile/source settings and bilingual job-title taxonomy |
| `web/` | Optional TypeScript dashboard, built with Vite |
| `tests/` | Automated Python and application checks |
| `docs/` | Configuration, source permissions, quality and usage guidance |
| Public portfolio demo | Separate static browser experience; no backend connection or live scraping |

## Data flow and boundaries

1. Configured adapters retrieve listings only from enabled, documented sources.
2. Listings are normalized and filtered for Finland/worldwide location evidence.
3. Matching compares listing text with a local profile and role taxonomy.
4. Results are stored in a local SQLite database and exposed through the CLI/API.
5. The optional dashboard consumes the local API; CSV export and email digests are optional outputs.

The local profile, credentials, database and exports must remain outside version control. Match scores are heuristic guidance, not hiring probabilities or eligibility decisions. The static demo is separate and uses illustrative examples only.

## Verification note

This is a high-level map of the documented architecture. Check implementation details against the current source before relying on an individual connection.
