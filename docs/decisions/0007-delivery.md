# 0007 · How to detect a broken translation before release

2026-12-22 · Phases 07 and 08 · Local and CI evidence

## Decision

Build the static site in CI. Exercise the packaged HTML through the same
Nginx configuration used by the release tool. Keep the existing ingress,
its certificates and the current homepage. The portfolio gets a separate
hostname and an isolated service with no public port. The additional
container gives us a reproducible HTTP test and lets us keep a previous
image for recovery. It also adds a base image to maintain.

A request to `/healthz` answers a narrow question. Can the server handle a
request? To check the reader's experience, request the translated document
and inspect both the status and the HTML language. Keep real examples in
the [test](../../scripts/test-nginx.mjs) and simulated responses in the
[interactive article](../../src/components/ReleaseCheck.tsx).

## What the experiment caught

| Step | Observation | Decision |
| --- | --- | --- |
| Omit a translation in the source fixture | The Astro build fails before staging. Adding its counterpart repairs the build. | Keep the translation check in every build. |
| Drop the Turkish release article after building | The directory remains. The first Nginx configuration returned 403 while the probe returned 200. | Resolve the index file explicitly for paths ending in a slash. Repeat the test and require 404. |
| Put an English article at a Turkish API path in the same disposable copy | The server returns 200 with `lang="en"`. The probe still passes. | Require the requested language at the deep link. |
| Start the original image again | The revision, translations, error pages, stylesheet and PDF downloads pass again without a rebuild. | Retain a working image and verify the response after any recovery. |

Run `npm run verify`, `npm run release:pack` and `npm run test:nginx` from
a clean checkout with Chromium installed and Docker available. The test
starts separate containers on temporary loopback ports. An unexpected
response fails the test. Restarting the original image here proves only
isolated recovery. The experiment does not measure a live traffic switch,
DNS propagation, certificate issuance, downtime or recovery time.

## Browser and performance evidence

The final local preview passed 44 Playwright tests across desktop Chromium,
Firefox, WebKit and an emulated iPhone 14 in WebKit. Each profile ran the
same 11 journeys. The routine Linux CI suite uses desktop and mobile
Chromium. Emulation leaves real devices and assistive technology to check.

An earlier phase 07 snapshot was tested with a reserved example HTTPS
origin and indexing enabled, before the final case study paragraphs were
added. The lab used Windows, Astro preview on loopback, Lighthouse 13.9.1
and Chromium 161.0.8219.4. Each row shows three runs. All 12 runs scored
100 in performance, accessibility, best practices and SEO, a range of
100–100 in each category. Local timings exclude a real network and TLS.

| URL | Profile | Median LCP | Range |
| --- | --- | ---: | ---: |
| `/en/` | Mobile | 1,207 ms | 1,207–1,213 ms |
| `/en/` | Desktop | 348 ms | 326–348 ms |
| `/tr/case-studies/is-sahipligi/` | Mobile | 1,056 ms | 1,056–1,057 ms |
| `/tr/case-studies/is-sahipligi/` | Desktop | 250 ms | 248–252 ms |

Axe-core 4.14.1 checked 32 localized pages and the shared 404 in light
desktop and dark mobile layouts. After correcting the mobile brand link's
accessible name and a low-contrast illustration label, the 66 views had no
automatically confirmed violations. Forty views still flagged contrast for
manual inspection. Backgrounds, focus visibility and screen reader behavior
need human review before drawing a broader accessibility conclusion.

## Release evidence and limits

A successful trusted run produced a GitHub artifact. An independent local
check matched its ZIP digest to the artifact metadata, its archive checksum
to the workflow log and its revision to the selected main commit. The
runtime inputs matched the Git versions. The private publisher accepted all
78 files and validated the service configuration locally. CI holds no
production keys. Follow the [handoff](../delivery.md#operator-handoff)
for any subsequent release.

The Docker check also compares every localized response with the staged
HTML to catch routing errors within one language. A wrong article already
in the staged files still needs editorial review. Before enabling automatic
promotion, exercise a failed first install
and a failed upgrade on an isolated target, then verify neighboring sites.
