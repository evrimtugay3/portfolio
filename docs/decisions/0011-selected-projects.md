# 0011 · Lead with professional projects

30 December 2026 · Local review

## Decision

The owner approved the public names Umurbey, MinIO Fileserver and
ReportServer V2. Lead with those projects in that order. Keep Inkstone &
Wenlark visible as personal work. QuestPDF Service and the campaign archive
retain their existing routes on the project index.

The project collection supplies localized descriptions and optional short
résumé summaries. The professional reading map links each professional
project to its primary case study. It also identifies which group to show
on the home and project pages. The ordered entries with résumé summaries
form the selection on the public résumé. Every printed link uses the public
origin.

## Evidence and limits

The author describes work on forms and appointment scheduling, file intake
and resumable transfers, and template-based PDF generation. Employer names,
real records, internal interfaces and configuration stay outside the site.

The [independent checks](../../src/examples/project-checks.ts) run at build
time on fictional inputs. They check ownership at the time of a write, compare
short strings representing file contents and compare a printed reference
with a supplied code reading. The [tests](../../tests/unit/project-checks.test.ts)
do not run a scheduler, transfer customer files or scan a printed document.
Native disclosures keep each result readable without client scripts.

The [browser journeys](../../tests/e2e/projects.spec.ts) check the reading
order, language pairs, links and keyboard interaction. The public PDFs have
no application email or telephone. Release requires separate approval.
