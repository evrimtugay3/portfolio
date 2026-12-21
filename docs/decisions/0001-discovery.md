# 0001 · Keep research separate from publishable material

Date 2026-12-21 · Accepted for discovery

## Context

This portfolio should eventually be suitable for a public code review. Assessing
career evidence requires access to private work, draft résumés, incomplete local
changes and professional experiences with disclosure restrictions.

## Decision

Use a standalone local Git repository. Track the public-safe project brief,
development plan and contributor instructions. Keep the detailed assessment
under the ignored `.local/` directory. An ignore rule prevents accidental Git
staging. It provides no encryption or protection from folder synchronization.

Only introduce approved material to tracked content through a deliberate
editorial review. Distinguish code present on a workstation from code available
in a named commit. Describe a test as passing only when execution evidence exists
for the relevant version.

## Consequences

A clean clone can explain the process and scope without carrying personal
research or private project links. The private assessment must be retained
separately if the workspace moves. Framework selection, visual identity and
deployment remain open decisions.
