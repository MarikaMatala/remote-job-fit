# Job-source permissions and data-handling policy

Last reviewed: 2026-12-21 (official provider pages checked again for the browser-demo update)

This project is a local, user-operated job discovery and matching tool. It is not an official employment service, a recruitment agency, or a public job board. Provider permission is source-specific: a public webpage, RSS feed, or API must never be treated as blanket permission to scrape, republish, or store its content.

## Approved integrations in this project

### Remotive public API

- Endpoint documented by Remotive: https://remotive.com/api/remote-jobs
- The API documentation says access is granted so developers can share listings with attribution, but the general Terms of Service also contain broader restrictions on reproducing and redistributing site content. These documents must be read together. This repository does not assume the API permission overrides every general restriction.\n- The Remotive adapter is therefore disabled by default in the example configuration. Enable it only after confirming that your exact personal/local use is covered by the current API terms, or obtaining written clarification from Remotive.\n- Never scrape the Remotive website; use only the documented API if enabled.
- Every displayed listing must link to its original Remotive listing and credit Remotive as the source.
- Do not submit or syndicate Remotive listings to third-party job boards.
- Remotive says API data is delayed by 24 hours and recommends no more than four requests per day. The application enforces a six-hour minimum interval between requests.
- Do not use the feed as a signup/email-collection mechanism. This project must not collect signups in exchange for displaying Remotive listings.
- The API terms can change. Re-check the live provider terms before changing the integration or deploying it as a hosted/public service.

Official documentation and terms: https://remotive.com/remote-jobs/api

### Remote OK public JSON/RSS feeds

- Public feed documentation: https://www.remoteok.com/faq
- The provider's official FAQ says its JSON and RSS feeds are free and do not require authentication. The current Terms of Service (updated 26 October 2026) also require a hyperlink back to Remote OK on the page/app screen where API data is used.
- When sharing feed data, credit Remote OK and link directly to the original job post.
- Keep provider notices/metadata and attribution intact. Do not scrape pages outside the documented feeds.
- Re-check the current terms before expanding usage or deploying a hosted/public service.

Official terms: https://www.remoteok.com/legal

## Link-only sources (no automated collection)

The following sources are useful places for a person to search, but this repository does not scrape their pages or assume that public listings may be harvested:

- Jobs Portal Finland: https://www.jobsportal.fi/
  - Its own About page describes a manually curated job board. No public job-listing API permission was identified in the reviewed material. Use a search link and open the original listing on the provider's site.
- Work in Finland: https://www.workinfinland.com/en/open-jobs/
  - Use as a destination for manual search unless an explicit API/feed licence for this project is obtained.
- EURES: https://eures.europa.eu/
  - Use as a destination for manual search unless the applicable API access and reuse terms are confirmed.
- Job Market Finland / Työmarkkinatori:
  - A job-posting retrieval API exists, but access requires an organisation/business ID, activation/approval, and credentials from the KEHA Centre. Its terms require source attribution, current listings, immediate removal of withdrawn listings, and prohibit forwarding the API listings to third parties without separate permission. This personal project does not have those credentials or permission, so it must not call this API or scrape the public site.

Official Job Market Finland API overview: https://tyomarkkinatori.fi/en/instructions-and-support/interfaces/interfaces-for-job-postings
Official API terms: https://tyomarkkinatori.fi/en/instructions-and-support/interfaces/interfaces-for-job-postings/terms-of-use-for-job-market-finlands-job-posting-apis

## Mandatory implementation safeguards

1. Use only provider-documented public APIs/feeds whose terms expressly support the intended use.
2. Never scrape HTML pages, bypass authentication, bypass paywalls, evade rate limits, or use undocumented/private endpoints.
3. Do not republish a provider's listings as this project's own job board. This project is for personal discovery; each result must preserve the provider name and original listing URL.
4. Keep source fetches rate-limited and user-initiated or conservatively scheduled. Respect provider-specific limits and notices.
5. Store only what is needed for personal matching. Retain the source URL and fetch timestamp. Revalidate a listing before presenting it as active; remove withdrawn/expired listings from active results.
6. Do not send provider listings to third parties or email them to other people. Remotive listings are explicitly excluded from email digests because the recipient cannot be reliably verified and Remotive's general terms prohibit forwarding listings. Any permitted personal exports/digests must remain private to the local user and retain source attribution.
7. Do not use job descriptions to train models or send them to external AI services unless the provider's terms and the user's consent explicitly permit it.
8. Do not expose a public endpoint or hosted dashboard that redistributes provider content without obtaining the required permission first.
9. Treat location, work authorisation, language, salary, seniority and contract type as uncertain unless the listing states them. Link to the original listing and require the user to verify.
10. If a provider's terms are unclear or change, disable automated fetching for that source until permission is confirmed.\n11. The public GitHub Pages demo must remain a manual-search and illustrative interface: it must not fetch, cache, or display live third-party job listings. The local Python application is separate from the public demo.

## Important distinction

The repository's MIT licence covers only the project's own code and documentation. It does not grant rights to third-party job adverts, company logos, provider databases, trademarks, or other source content.
