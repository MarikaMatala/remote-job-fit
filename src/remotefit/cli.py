"""Command-line interface.

WORK IN PROGRESS: configure personal job-search data in the ignored local
config/profile.yaml file. Configure SMTP credentials only in the ignored local
.env file. Never hard-code personal details, API keys, or passwords here.
"""

# CODE MAP / COMMENTING GUIDE
# File purpose: Command-line interface: handles commands and user input.
# Structure: imports and settings first, followed by data structures and helper functions, with main operations last.
# Navigation map: scan listings -> display saved jobs -> export results -> send digest -> command-line entry point.
# Editing tip: add a new command in main(), then implement its work in a separate function above.
# Keep personal profile data and credentials in ignored local configuration files, never in this source file.

import argparse
import csv
from pathlib import Path

from .analysis import is_finland_remote_candidate, score_job
from .config import load_settings
from .db import (
    connect, list_jobs, list_unsent_jobs, mark_jobs_sent,
    save_jobs, save_source_notice,
)
from .emailer import send_digest
from .sources import fetch_all


# SECTION 1 START: scan public job sources, apply filters, analyse matches, and save new listings.
# FUNCTION SECTION START: scan.
def scan(settings):
    notices = []
    jobs, errors = fetch_all(
        settings["sources"],
        notice_callback=lambda source, notice: notices.append((source, notice)),
    )
    accepted = []
    for job in jobs:
        if not is_finland_remote_candidate(job, include_eu_eea=settings["filters"].get("include_eu_eea_for_manual_check", True), reject_restrictions=settings["filters"].get("reject_restrictions", [])):
            continue
        job["analysis"] = score_job(settings["profile"], job, settings["filters"].get("reject_restrictions", []))
        accepted.append(job)
    connection = connect(settings["database_path"])
    inserted = save_jobs(connection, accepted)
    for source, notice in notices:
        save_source_notice(connection, source, notice)
    connection.close()
    for source, notice in notices:
        print(f"{source} API notice (last_updated: {notice.get('last_updated', 'not supplied')}):")
        print(notice["legal"])
    print(f"Fetched {len(jobs)} listings; {len(accepted)} passed the Finland remote eligibility filter (EU/EEA roles flagged for verification).")
    print(f"Saved {inserted} new listings. Existing listings are not duplicated.")
    for error in errors:
        print(f"Source warning: {error}")


# SECTION 2 START: display saved job listings.
# FUNCTION SECTION START: show_list.
# FUNCTION SECTION END: scan. The next section starts at the next function or class.
def show_list(settings):
    connection = connect(settings["database_path"])
    rows = list_jobs(connection)
    connection.close()
    if not rows:
        print("No jobs saved yet. Run 'remotefit scan' first.")
        return
    source_homepages = {"Remotive": "https://remotive.com/", "Remote OK": "https://remoteok.com/"}
    for row in rows:
        print(
            f"[{row['score'] if row['score'] is not None else 'N/A'}/10] "
            f"{row['title']} — {row['company']} | Source: {row['source']} ({source_homepages.get(row['source'], 'not supplied')}) | "
            f"Published: {row['published_at'] or 'unknown'} | "
            f"Deadline: {row['deadline'] or 'not provided'} | "
            f"First seen: {row['first_seen_at']}\nOriginal listing: {row['url']}\n"
        )


# SECTION 3 START: export saved listings to a file.
# FUNCTION SECTION START: export_jobs.
# FUNCTION SECTION END: show_list. The next section starts at the next function or class.
def export_jobs(settings, output):
    connection = connect(settings["database_path"])
    rows = list_jobs(connection, limit=10000)
    connection.close()
    Path(output).parent.mkdir(parents=True, exist_ok=True)
    with open(output, "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(["source", "source_website", "title", "company", "location", "score", "published_at", "deadline", "first_seen_at", "url"])
        source_homepages = {"Remotive": "https://remotive.com/", "Remote OK": "https://remoteok.com/"}
        for row in rows:
            writer.writerow([row["source"], source_homepages.get(row["source"], ""), row["title"], row["company"], row["location"], row["score"], row["published_at"], row["deadline"], row["first_seen_at"], row["url"]])
    print(f"Exported {len(rows)} jobs to {output}")


# SECTION 4 START: prepare and send the job-search digest.
# FUNCTION SECTION START: digest.
# FUNCTION SECTION END: export_jobs. The next section starts at the next function or class.
def digest(settings):
    connection = connect(settings["database_path"])
    rows = list_unsent_jobs(connection, limit=25)
    if not rows:
        connection.close()
        print("No unsent saved listings to email. Previously sent listings were skipped.")
        return
    jobs = [dict(row) for row in rows]
    for job in jobs:
        import json
        job["analysis"] = json.loads(job.get("analysis_json") or "{}")
    # Remotive terms restrict forwarding listings by email; do not include them.
    digest_jobs = [job for job in jobs if job.get("source") != "Remotive"]
    excluded = len(jobs) - len(digest_jobs)
    if excluded:
        print(f"Skipped {excluded} Remotive listing(s): provider terms do not allow forwarding them by email.")
    if not digest_jobs:
        connection.close()
        print("No email-eligible listings to send.")
        return
    # Mark only included listings as sent after SMTP confirms delivery.
    try:
        send_digest(settings["smtp"], digest_jobs)
        mark_jobs_sent(connection, [job["id"] for job in digest_jobs])
    finally:
        connection.close()
    print(f"Email digest sent with {len(digest_jobs)} listings.")


# SECTION 5 START: parse command-line arguments and dispatch the selected command.
# FUNCTION SECTION START: main.
# FUNCTION SECTION END: digest. The next section starts at the next function or class.
def main():
    parser = argparse.ArgumentParser(prog="remotefit", description="Discover and analyse remote jobs that may be available from Finland.")
    subparsers = parser.add_subparsers(dest="command", required=True)
    subparsers.add_parser("scan", help="Fetch and analyse current public listings.")
    subparsers.add_parser("list", help="List saved job listings.")
    export_parser = subparsers.add_parser("export", help="Export saved listings to CSV.")
    export_parser.add_argument("--output", default="exports/jobs.csv")
    subparsers.add_parser("digest", help="Email a digest of saved listings.")
    args = parser.parse_args()
    try:
        settings = load_settings()
        if args.command == "scan":
            scan(settings)
        elif args.command == "list":
            show_list(settings)
        elif args.command == "export":
            export_jobs(settings, args.output)
        elif args.command == "digest":
            digest(settings)
    except (FileNotFoundError, RuntimeError, ValueError) as exc:
        parser.exit(1, f"Error: {exc}\n")


if __name__ == "__main__":
    main()

# FUNCTION SECTION END: main. The next section starts at the next function or class.