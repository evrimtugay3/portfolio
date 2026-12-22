# Static delivery and recovery design

Phase 08 · CI package and isolated recovery verified · Operator-controlled deployment

## Operating boundary

GitHub Actions builds the site on Linux. The [runtime](../deploy) serves
the selected output with a non-root Nginx container on a private application
network. Public ports, TLS, compression and routing stay with the existing
ingress. A second public reverse proxy would add an extra routing decision.
The alternative for a smaller installation is direct static serving by Caddy.
The container approach provides an isolated Nginx exercise and a service the
existing publisher can manage.

```mermaid
flowchart LR
  PR["Pull request"] --> Verify["Types, content, tests and static build"]
  Main["Trusted main revision"] --> Verify
  Verify --> Test["Test the serving package in isolated Nginx"]
  Test -->|Trusted revision only| Bundle["Versioned files and checksums"]
  Bundle --> Gate{"Approved revision and verified handoff?"}
  Gate -->|Yes| Release["Existing release tool builds runtime image"]
  Gate -->|No| Stop["Keep current release"]
  Release --> Check{"Health, both locales and assets pass?"}
  Check -->|No| Recover["Restore and verify previous release"]
  Check -->|Yes| Record["Record revision and test evidence"]
```

The expected request path is browser → Caddy → Nginx → static file. No Node
process or database is needed to serve the generated site. See
[Caddy reverse proxy](https://caddyserver.com/docs/caddyfile/directives/reverse_proxy)
and [Nginx file resolution](https://nginx.org/en/docs/http/ngx_http_core_module.html#try_files).

## Build once, then verify what crosses each boundary

1. **Pull request.** Clean install with a lockfile. Check formatting, ESLint,
   strict types including Astro templates, content pairs and unit tests.
   Build and run Playwright against Astro preview, then test HTTP responses
   separately with Docker. Untrusted branches receive no deployment access.
2. **Trusted main.** Repeat checks for the exact merged revision. Build the site
   once. Package just the static tree and reviewed server inputs. Pin the runtime
   base by digest. Tag the evidence with the Git revision, build ID and toolchain.
   Keep CI logs, screenshots and checksums separate from public files.
3. **Handoff.** Compare the downloaded package to the expected manifest from
   the approved run. Reject any extra, missing or mismatched entry. Verify the
   revision and workflow identity independently of the files being transferred.
   GitHub's [artifact validation](https://docs.github.com/en/actions/tutorials/store-and-share-data)
   can report a warning. Make a mismatch a hard failure in our release check.
4. **Approval.** Start with an operator-mediated handoff to the existing publisher.
   Keep the private deployment manifest outside this public repository. Do not
   assume a prebuilt registry image can be pulled directly. The target tool
   builds the small runtime image from the checked files. Record its actual
   image ID separately from the CI package digest. No frontend rebuild on the VPS.
5. **Controlled automation later.** Serialize each target, reject stale revisions
   and preserve the prior known-good release. Confirm availability of
   [environment reviewers](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments)
   for the repository plan. A manual workflow trigger alone does not establish
   review. Keep the operator approval path if protections are unavailable.
   Automate only after the publisher handoff, permissions and rollback are proven.

## Operator handoff

1. For a public candidate set the approved bare HTTPS origin in `SITE_ORIGIN`
   and `SITE_INDEXABLE=true` as repository variables. Trigger CI on `main`.
   Changes to variables require a fresh build. For a preview leave both unset.
2. Match a successful push or manual run of `.github/workflows/ci.yml` on
   `main` to the exact approved commit. Check for a newer revision before
   promotion. Record the run ID and artifact ID as well as the Git revision.
   A rerun can use different build variables at the same commit.
3. Download `portfolio-<full-commit-sha>` within 14 days. Compare the SHA-256
   digest of the downloaded ZIP with the artifact metadata. In an empty
   directory verify `sha256sum -c portfolio.tar.gz.sha256` and compare that
   digest with the archive step log. The bundled checksum alone cannot
   authenticate an archive.
4. Inspect the archive paths before extraction. Reject absolute and escaping
   paths, links, duplicates and unexpected files. Extract to a new directory.
   Match `portfolio/site/revision.txt` to the approved commit. Compare the
   four runtime files with `deploy/` at that revision. Inspect canonical URLs,
   robots, both translations, public downloads and the sitemap.
5. Run the private publisher's plan against the extracted `portfolio/`,
   compare its file list and validate its Compose output. Confirm the new
   hostname resolves only to the intended server and the current homepage
   stays intact. Apply the reviewed plan only after approval. Record the
   image ID and verify HTTPS, revision, language, assets and neighboring sites.

The package contains static files and runtime inputs. The server builds
the small Nginx image without installing Node, npm or the source tree.

## Nginx acceptance contract

| Request or condition | Expected behavior |
| --- | --- |
| Health probe | Dedicated extensionless path, direct 200 response, no redirect. Confirm the intended revision separately in HTML or a release marker. |
| English and Turkish detail URLs | Direct requests and hard refreshes resolve to the correct local HTML. Canonical paths use trailing slashes. |
| Unknown path or missing asset | Real HTTP 404. A missing script must never return the homepage with status 200. |
| HTML, sitemap, release marker and résumé | Revalidate or use a deliberately short lifetime. Replace text and downloads without stale immutable caching. |
| Content-hashed assets | Long immutable caching only for verified fingerprinted filenames. Preserve access during release transitions or prove a refresh recovery path. |
| Process and files | Non-root, read-only root, bounded resources, no host port, no application data volume. Validate readable files and writable temporary paths with the [unprivileged Nginx image](https://github.com/nginx/docker-nginx-unprivileged). |

Separate local test settings from the managed production template. Test the
health probe from inside the serving network. A passing probe cannot verify
language pairing, navigation, article contents or old asset references.

## First release and recovery

- During phase 08, inspect the actual OS, workloads, capacity, Docker and Compose
  versions, current edge routes, DNS, certificates, firewall, available ports,
  existing sites, backup state and CI permissions. Resolve host ownership before
  changing any route. Obtain explicit approval for production, DNS, publication
  and repository visibility. Review these independently.
- Rehearse on an isolated target first. Record the current release, expected
  routes, a baseline of neighboring sites and a recoverable copy of the approved
  edge configuration. Store private backups outside the web root and Git.
- On a normal update, keep the previous two validated packages, image/config
  pairs and their digests available through the rollback window. Verify the
  previous pair can be restored without rebuilding. Preserve release artifacts
  outside short-lived CI storage. Static content can be rebuilt from reviewed
  source, a lockfile and the licensed assets.
- Distinguish automatic recovery attempted inside the publisher from a semantic
  failure detected after it returns. The latter needs an explicit rollback by
  the approved operator or a separately tested automation. Recheck both locales,
  release identity, assets, invalid routes, TLS and unaffected sites afterward.
- On a failed first installation there may be no earlier image. Restore the
  previous ingress state and withdraw only the new workload using the validated
  recovery path. Escalate a failed restoration. Never claim zero downtime or
  release success from a process check.

The [portfolio case study](case-studies/portfolio.md) defines the drill.
The [test record](decisions/0007-delivery.md) covers the observed failures.
