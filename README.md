# Remote Job Fit

**An experimental job-discovery and skills-matching tool.**

Remote Job Fit explores public job listings and compares their requirements with a skills profile stored locally on the user's computer. It includes a Python CLI and API, a local SQLite database, a TypeScript dashboard and a simplified public browser demo.

> **Prototype:** An experimental job-discovery tool, not a recruitment product or a production-hosted service.


## Architecture

See [ARCHITECTURE.md](ARCHITECTURE.md) for a Mermaid architecture diagram, component map and data-flow notes.

## Features

- Retrieves listings from documented public feeds. Remote OK is enabled by default; Remotive is an optional adapter disabled by default pending confirmation of the exact use under its API guidance and broader Terms of Service.
- Filters for remote roles that explicitly include Finland or are worldwide; EU/EEA/Europe-wide roles can be included as candidates for manual eligibility checks. Generic remote labels without country evidence are excluded.
- Compares job descriptions with a configurable local skills profile.
- Shows a heuristic match score, matched and missing skills, and experience signals.
- Stores discovered listings in a local SQLite database.
- Supports CSV export and optional email digests.
- Includes a Python API and optional TypeScript dashboard.
- Provides a client-side [browser demo](https://marikamatala.github.io/remote-job-fit/) with a bilingual role explorer, skill-overlap indicators, remote-location checks and a directory of original job-search sources. The public demo does not run the Python backend or fetch, cache or reproduce live listings.

A match score is a text-based estimate, not a hiring probability or a decision about eligibility. Always verify location, experience, language and other requirements in the original job advert.

## My role

I initiated and developed this independent portfolio project: defining its scope, designing the workflow, implementing the Python job-processing and matching components, integrating data sources, building the TypeScript dashboard, adding privacy safeguards, tests and documentation.

## Technology

Python · FastAPI · SQLite · TypeScript · HTML · CSS · Vite · YAML · GitHub Actions

## Requirements

- Python 3.11+
- Node.js 22+ and npm for the dashboard
- Internet access for job-source requests
- SMTP settings only if email digests are used

## Quick start

```bash
git clone https://github.com/MarikaMatala/remote-job-fit.git
cd remote-job-fit
python3.11 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
pip install -e ".[dev]"
cp config/profile.example.yaml config/profile.yaml
```

On Windows PowerShell, create the environment with `py -3.11 -m venv .venv`, activate it with `.venv\Scripts\Activate.ps1`, and copy the profile with `Copy-Item config/profile.example.yaml config/profile.yaml`.

Edit `config/profile.yaml` locally. It is intended for your own job titles and skills and is excluded from Git. Never commit personal profile data, `.env` files, credentials or database exports.

## Common commands

```bash
remotefit scan
remotefit list
remotefit export --output exports/jobs.csv
pytest
```

To use the dashboard, install its dependencies in `web/` with `npm install`. Start the API from the repository root using `uvicorn remotefit.api:app --host 127.0.0.1 --port 8000`, then run `npm run dev` from `web/`.

See the [project roadmap](ROADMAP.md) for implemented milestones, design rationale and potential future directions. Also see the [Configuration Guide](docs/CONFIGURATION.md) for profile and source settings, [Bilingual Job-title Taxonomy](config/job_titles.yaml) for Finnish and English role names, [Job-source Permissions](docs/JOB-SOURCE-PERMISSIONS.md) for reviewed provider rules, and [Quality Assurance Checklist](docs/QUALITY-CHECKLIST.md) for testing and safe data handling.

## Privacy and limitations

- Personal profile and source overrides belong in local, ignored configuration files.
- Job-source availability, API behaviour and terms may change. Automated collection is limited to documented public feeds with explicit provider guidance; other job sites are offered as manual-search destinations only.
- The bilingual job-title taxonomy is a search aid, not a qualification assessment. A role title being included does not mean the user's profile meets its requirements.
- Matching and experience extraction are heuristic and can misinterpret advert wording.
- The tool does not verify qualifications, legal work eligibility, salary suitability or hiring outcomes.
- The public browser demo uses illustrative client-side examples and role-search vocabulary only; its source directory opens provider websites for manual searches and does not scrape them.

## Development

GitHub Actions runs the Python tests, TypeScript dashboard build and browser-demo syntax checks. Automated checks support development but do not make the project production-ready.

Issues and pull requests are welcome. Use fictional examples and never submit real personal data or credentials.

## License and third-party data

The repository's [MIT License](LICENSE) applies to original project materials covered by it. Job adverts, provider APIs, datasets, employer names, trademarks and other third-party content remain subject to their respective owners' rights and terms.

