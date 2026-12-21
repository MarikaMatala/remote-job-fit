# Configuration Guide

This guide explains which files you can edit, what each setting means, and where private information belongs. Remote Job Fit began as a personal skills-mapping and career-exploration experiment. Its public examples now cover a broad range of IT, ICT, software, media, design, and communications roles so that other people can adapt the project to their own goals. The examples were expanded using public job adverts and Finnish market listings reviewed in November 2026. See [Role and Skill Research](ROLE-RESEARCH.md) for the dated sources and notes about education, experience and portfolio requirements.

> **Project status: WORK IN PROGRESS — EXPERIMENTAL.** This project is still being built and tested. Some profile fields and planned features are not yet active. Do not treat it as production-ready.

## 1. Configuration file map

| File | Purpose | Should it be committed? |
| --- | --- | --- |
| `config/profile.example.yaml` | Public, generic profile template | Yes |
| `config/profile.yaml` | Your personal skills and job-search preferences | **No** |
| `config/sources.example.yaml` | Public, generic job-source template | Yes |
| `config/sources.yaml` | Your local source and filter overrides | **No** |
| `.env.example` | Public template with empty secret fields | Yes |
| `.env` | Your local SMTP credentials and database path | **No** |

The application reads the private profile from `config/profile.yaml`. If `config/sources.yaml` does not exist, it uses `config/sources.example.yaml`.

## 2. Create your private files

Run these commands from the repository root.

Windows PowerShell:

```powershell
Copy-Item config/profile.example.yaml config/profile.yaml
Copy-Item config/sources.example.yaml config/sources.yaml
Copy-Item .env.example .env
```

macOS / Linux:

```bash
cp config/profile.example.yaml config/profile.yaml
cp config/sources.example.yaml config/sources.yaml
cp .env.example .env
```

You do not need to configure email if you only want to search and view jobs. You do need to create `config/profile.yaml` before running the application.

## 3. Personal profile: config/profile.yaml

This file describes the skills and job-search terms you want the tool to use. Do not add passwords, account credentials, private contact details, or any information you do not want stored locally.

### target_titles

A list of job titles you want to explore. The public example file includes ideas from several fields, for example:

- Software and web: Frontend Developer, Backend Developer, Full-Stack Developer, Web Developer, Application Developer, Mobile App Developer.
- IT and ICT: IT Support Specialist, Service Desk Analyst, ICT Specialist, Systems Administrator, Cloud Support Associate.
- Quality, data, and security: QA Tester, Software Tester, Data Analyst, Cybersecurity Analyst.
- Design and media: UI/UX Designer, Web Designer, Graphic Designer, Multimedia Producer, Video Editor, Photographer.
- Marketing and communications: Digital Marketing Specialist, Social Media Specialist, Content Creator, Communications Specialist, Technical Writer.
- Project work: Digital Project Coordinator, IT Project Coordinator.

These are suggestions, not a fixed catalogue. Remove titles that do not interest you, rename them, or add local-language and industry-specific titles that appear in job advertisements.

**Current behavior:** saved in the profile, but not yet used to filter the Python job results. It is intended for a future title-matching feature. The separate browser demo uses its own sample-role list; editing `target_titles` does not change that demo's sample cards.

### skills

Add one entry for each skill or skill group.

```yaml
skills:
  - name: "Frontend Development"
    level: 3
    keywords:
      - "frontend"
      - "javascript"
      - "typescript"
      - "react"
      - "css"
    aliases:
      "react": ["reactin", "reactia"]
      "javascript": ["javascriptin", "javascriptillä"]
  - name: "Testing"
    level: 2
    keywords:
      - "unit testing"
      - "pytest"
      - "jest"
```

- `name`: A short label displayed in match results.
- `level`: Your own level from 1 to 5. The Python matcher uses this value only when the job advert explicitly states a nearby proficiency level (for example, basic, intermediate, or advanced). If the advert does not state a proficiency level, no level penalty or bonus is applied.
- `keywords`: Canonical terms used in the current matching feature.
- `aliases`: Optional mapping from a canonical keyword to alternative spellings, Finnish inflections, abbreviations or equivalent terms. Aliases are treated as alternatives to the canonical keyword, not as additional score items. Matching is case-insensitive and Unicode-normalized, but it does not perform automatic Finnish stemming.

**You are not limited to a predefined list of programming languages.** Add any language or technology you want to track, provided you can write its name as a text keyword. Examples include Python, JavaScript, TypeScript, Java, C, C++, C#, F#, Go, Rust, Ruby, PHP, Swift, Kotlin, Dart, Scala, R, MATLAB, Perl, Lua, Elixir, Erlang, Haskell, Clojure, Objective-C, SQL, PL/SQL, HTML, CSS, Bash, and PowerShell. You can also add languages or tools not listed here.

For best results, create a separate skill entry for each language or a meaningful group. Include aliases and related ecosystem terms because job advertisements may use different names. For example:

```yaml
skills:
  - name: "Rust"
    level: 2
    keywords:
      - "rust"
      - "rustlang"
      - "cargo"
  - name: "Kotlin"
    level: 3
    keywords:
      - "kotlin"
      - "android"
      - "jetpack compose"
  - name: "Your own language"
    level: 1
    keywords:
      - "your-language-name"
      - "common alias"
      - "related framework"
```

Replace these examples with your own skills. You can also customize the project beyond software roles—for example, add media production, graphic design, communications, marketing, IT support, data, or project-coordination skills. The language or skill name does not need to be added to the Python source code; profile keywords are read from your local YAML file.

The public example profile includes editable groups across several areas:

- Software development: frontend, backend, full-stack, web, mobile, programming languages, APIs, testing, and version control.
- IT and ICT: technical support, service desk, operating systems, networking, systems administration, cloud, and infrastructure.
- Security and data: cybersecurity, application and web security, privacy, SQL/NoSQL databases, data analysis, and reporting.
- Design: UI/UX, prototyping, graphic design, visual identity, typography, and accessibility.
- Media: photography, video and audio production, editing, motion graphics, and multimedia.
- Digital marketing and communications: SEO, social media, content marketing, journalism, technical writing, copywriting, and digital communications.
- Project work: coordination, documentation, collaboration, Agile, and Scrum.

These are generic starting points, not a claim that every contributor knows every technology or a recommendation to select every skill. Use the level field as your own estimate, and remove or edit the examples to reflect your actual experience. Add any other language, tool, role, or skill as a keyword; no code change is required for ordinary keyword matching.

**API privacy:** add API technologies (such as REST or JSON) as skill keywords if relevant. Never add API keys, bearer tokens, passwords, private endpoint URLs, or real account details to this YAML file. The current public job feeds do not require API keys. If a future integration needs credentials, keep them in a local environment variable and access them only from the Python backend—not from browser code.

**Current behavior:** keywords are compared with the job title, description, tags, and category. When an advert explicitly states a proficiency level near a matched skill, the Python scorer compares that cue with your self-rating. A keyword match is not proof of experience or proficiency. Avoid adding very broad words that will match unrelated jobs.

### experience_keywords

A list of phrases describing experience you may want to track.

```yaml
experience_keywords:
  - "team projects"
  - "customer support"
  - "content management"
```

**Current behavior:** stored but not yet used in the score. Do not expect these terms to affect the current results.

### excluded_keywords

A list of terms you may want to exclude from job results.

```yaml
excluded_keywords:
  - "unpaid"
  - "volunteer only"
```

**Current behavior:** stored but not yet applied by the current filtering code. Adding terms here will not currently remove matching jobs.

### YAML editing tips

- Keep indentation consistent. YAML uses spaces, not tabs.
- Use two spaces for nested fields, as shown in the examples.
- Put each list item on a new line beginning with a hyphen.
- Put quotation marks around phrases containing punctuation such as colons.
- Keep the top-level `profile:` key in place.
- If you remove all skills, the score will be zero because there are no keywords to compare.

## 4. Job sources and location filters: config/sources.yaml

### Enable or disable a supported source

```yaml
sources:
  remotive:
    enabled: false
    url: "https://remotive.com/api/remote-jobs"
  remoteok:
    enabled: true
    url: "https://remoteok.com/api"
```

Set `enabled` to `true` to request listings or `false` to skip that source. The current version has adapters for `remotive` and `remoteok`. Remote OK is enabled by default; Remotive is disabled by default until you confirm that the exact use is covered by its API guidance and broader Terms of Service. The source key must match an adapter in `src/remotefit/sources.py`.

### Remote work eligibility from Finland

The scanner is designed to find remote listings that may be workable from Finland. It classifies location evidence into four practical groups:

- `finland`: Finland is explicitly named in the provider's location field or the description says the role can be worked from Finland.
- `worldwide`: a documented structured location field explicitly says worldwide / work from anywhere in the world.
- `eu_eea_check`: the listing says EU, EEA or Europe. These roles are included for review, not treated as guaranteed eligibility; the employer may still limit hiring countries or payroll.
- `unknown` or `restricted`: generic "Remote" without eligible countries, or an explicit restriction that excludes Finland. These are not added to the Finland-focused results by default.

Set `include_eu_eea_for_manual_check: false` to exclude EU/EEA/Europe listings until you can confirm Finland eligibility. Add only specific country restrictions to `reject_restrictions`; broad phrases such as "must be based in" would incorrectly exclude Finland-based roles too.

The classifier is a text heuristic. It cannot determine tax residence, employer-of-record coverage, right to work, contractor status, payroll availability or time-zone feasibility. Always check the employer's original advert before applying.

**Remotive request interval:** the application enforces a six-hour minimum interval for each Remotive API endpoint (at most four requests per 24 hours). The timestamp is stored locally under `~/.cache/remote-job-fit/` or the directory set by `REMOTE_JOB_FIT_CACHE_DIR`; the raw feed response is not cached. A repeated scan inside the interval reports a source warning instead of making another request.

**Provider attribution and terms:** dashboard, CLI, CSV and email outputs identify the source and retain the original listing URL. Remotive listings are excluded from email digests; its general terms prohibit forwarding job listings, and the recipient cannot be verified by the app. Remotive's API guidance asks developers to credit Remotive and link to the original listing, but its general Terms of Service also contain restrictions on copying or redistributing listing content. Those documents should be read together; this project does not treat API availability as blanket permission to republish listings. Before distributing stored listing descriptions or bulk exports, seek clarification from Remotive. Remote OK's feed also requires source credit and a link to the original listing.

### Add or remove location restriction phrases

```yaml
filters:
  include_eu_eea_for_manual_check: true
  reject_restrictions:
    - "us only"
    - "must be based in"
    - "must reside in"
    - "europe only"
```

Add phrases that commonly indicate the job is limited to a country, region, or residency. Remove a phrase only if you understand the consequences.

**Important:** the filter includes Finland-explicit and worldwide listings, plus EU/EEA/Europe listings when the manual-review option is enabled. Generic remote listings with no eligible country information are excluded. This remains a heuristic and may miss restrictions expressed in other wording or languages. Always check the employer's original listing.

## 5. Email settings: .env

Email is optional. If you do not want email notifications, leave these values empty and do not run the `digest` command.

Example structure (use your own values only in your private `.env` file):

```dotenv
SMTP_HOST=
SMTP_PORT=587
SMTP_USERNAME=
SMTP_PASSWORD=
SMTP_FROM=
SMTP_TO=
SMTP_USE_TLS=true
```

| Variable | What to enter |
| --- | --- |
| `SMTP_HOST` | SMTP server hostname provided by your email provider |
| `SMTP_PORT` | SMTP port specified by your provider; 587 is a common STARTTLS port |
| `SMTP_USERNAME` | SMTP login name, if required |
| `SMTP_PASSWORD` | SMTP password or app-specific password |
| `SMTP_FROM` | Sender address accepted by the SMTP server |
| `SMTP_TO` | Address where you want to receive the digest |
| `SMTP_USE_TLS` | `true` to use STARTTLS, as expected for the common port 587 setup |
| `DATABASE_PATH` | Optional local path for the SQLite database |

Use your provider's official SMTP documentation to find the correct server and port. Some providers require an app password or OAuth-based setup and may not allow ordinary account-password SMTP login. Never put real values in `.env.example`, YAML examples, Python source files, TypeScript/HTML/CSS files, issues, or pull requests. Do not expose API keys or private API URLs in frontend code; browser-delivered code is public to its users.

## 6. Database and CSV export

By default, the local database is stored at `data/jobs.sqlite3`. It contains collected job listing details and first-seen timestamps. It is not uploaded by this application.

Change `DATABASE_PATH` in your private `.env` file if you want another local location. CSV exports are created where you specify them, for example:

```bash
remotefit export --output exports/jobs.csv
```

The `data/` and `exports/` folders and common database/export file extensions are excluded by `.gitignore`.

## 7. Run the application

After creating your profile and installing the project:

```bash
remotefit scan
remotefit list
remotefit export --output exports/jobs.csv
```

To send a digest, configure the SMTP variables in `.env` first:

```bash
remotefit digest
```

## 8. Optional browser dashboard (Python + TypeScript)

The project can be used from the command line or through the browser dashboard.

- Python provides the local FastAPI service and continues to run job discovery, matching, and database operations.
- TypeScript provides the dashboard interface in `web/src/`.
- HTML defines the page structure in `web/index.html`.
- CSS controls responsive layout and styling in `web/src/style.css`.
- Vite runs the frontend development server and proxies `/api` requests to the local Python API.
- SQLite remains the local database.

Install the frontend dependencies from the `web/` directory:

```bash
npm install
```

Run the API from the repository root:

```bash
uvicorn remotefit.api:app --host 127.0.0.1 --port 8000
```

In a second terminal, run the dashboard:

```bash
cd web
npm run dev
```

Use the local URL printed by Vite. To verify that the frontend compiles, run `npm run build` inside `web/`.

The API exposes only a health endpoint, saved job listings, and a scan action. It does not provide endpoints for reading the private profile or SMTP credentials. It rejects non-local Host headers and untrusted browser Origin headers for scan requests. Keep the API bound to localhost for personal use. The local API is experimental and is not designed for public internet deployment; it has no user authentication.

## 9. Verify that private files are ignored

Run from the repository root:

```bash
git check-ignore config/profile.yaml config/sources.yaml .env data/jobs.sqlite3
```

Git should print the paths it is ignoring. You can also inspect pending changes:

```bash
git status --short
```

Do not force-add private files with `git add -f`. If you accidentally commit a secret, removing it in a later commit is not enough: revoke or rotate the exposed credential immediately and follow GitHub's guidance for removing sensitive data from repository history.

## 10. What is configurable now, and what is planned?

| Setting / feature | Current status |
| --- | --- |
| Skill keywords and skill groups | Used by the match score |
| Skill level (1–5) | Stored for reference; does not affect score |
| Target job titles | Stored; title filtering is planned |
| Experience keywords | Stored; not yet analyzed |
| Excluded keywords | Stored; not yet applied |
| Supported source enable/disable | Works for the two built-in adapters |
| Source endpoint URL | Used by the matching built-in adapter |
| Restriction phrases | Used by the Finland remote-eligibility filter |
| SMTP settings | Used by the optional email digest |
| Database path | Used for local SQLite storage |
| Applicant counts and hiring probabilities | Not currently collected or predicted |
| Company hiring history and company-fit score | Not currently implemented |

## 11. Adding a new job source (developer task)

Adding a new source requires a code change, not just a YAML entry:

1. Read the provider's official API documentation and terms.
2. Add a fetch function in `src/remotefit/sources.py`.
3. Map each provider result to the same fields used by the existing adapters: `source`, `source_id`, `title`, `company`, `location`, `description`, `url`, `published_at`, `deadline`, `applicant_count`, `fetched_at`, `tags`, and `category`.
4. Register the adapter in the `adapters` mapping in `fetch_all`.
5. Add a matching source section to `config/sources.example.yaml`.
6. Add tests using fictional sample responses. Never commit real user profiles, credentials, or private job-search records.

Do not scrape login-protected pages, bypass access controls, or violate a job board's terms.


## CV and LinkedIn data in the portfolio browser demo

The portfolio browser demo can extract a limited set of known skill keywords from pasted CV or LinkedIn profile text, or from a local `.txt` or `.md` file. PDF and Word documents are not parsed directly by this lightweight demo; copy their text into the field instead. Extracted terms are added to the skills field for review and editing. This is keyword extraction, not a complete CV parser: it does not reliably interpret dates, employment history, education levels, seniority, or context.

A LinkedIn profile URL can be entered as a reference, but the demo does not fetch or scrape profile content. LinkedIn access is restricted and a public browser-only page cannot assume authenticated API access. To use LinkedIn information, copy the relevant profile sections yourself and paste the text. No CV text or file is transmitted or persisted by the demo.


## Remote OK legal notice and email delivery history

When the Remote OK source is enabled, the adapter reads the first feed object as metadata, validates that it contains the current `legal` notice, and stores that notice and its `last_updated` value in the local SQLite database. Each scan displays the notice in the terminal. The feed is not processed as job data if its legal notice is missing. The notice may change; follow the live wording supplied by Remote OK rather than relying on an old copied excerpt. Each displayed or emailed job retains its original Remote OK listing URL and source name. Do not use the Remote OK logo without written permission.

The email digest sends only listings that have not previously been included in a successfully sent digest, up to 25 per run. Sent job IDs and timestamps are tracked in the local SQLite database. A failed SMTP send does not mark listings as sent, so they remain eligible for the next attempt. Running `remotefit digest` when there are no unsent listings does not send an empty email. Existing databases are upgraded automatically when opened; no manual migration is required.

## CI checks and branch protection

The GitHub Actions workflow runs the Python tests, TypeScript dashboard build, and browser-demo JavaScript syntax check on pushes and pull requests. These jobs are blocking: a failed check makes the workflow fail. The repository's main branch was not protected in the last repository review. To prevent unreviewed direct pushes, configure a GitHub branch protection rule or repository ruleset requiring the `Tests` workflow checks (Python and dashboard jobs) and pull requests before merging. Branch protection could not be changed from this project update.
