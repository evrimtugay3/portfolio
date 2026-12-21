# Static delivery and recovery design

Phase 02 · Proposed workflow · No environment has been changed

## Operating boundary

Build the site on a Linux CI runner. Serve the selected output with a non-root
Nginx container on a private application network. Leave public ports, TLS,
compression and routing with the existing ingress if the live review confirms
the design. A second public reverse proxy would add an extra routing decision.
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
   strict types including Astro templates, content pairs and pure unit tests.
   Build, validate emitted HTML and run Playwright against the production-style
   static server. Untrusted branches receive no deployment access.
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

A [multi-stage Docker build](https://docs.docker.com/build/building/multi-stage/)
is useful for a reproducible local build. When the publisher receives a prebuilt
static tree, use its runtime-only packaging path. The two paths should consume
the same server configuration and be tested for equivalent behavior.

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

The [portfolio case study](case-studies/portfolio.md) defines the release drill
and the evidence that can turn these plans into publishable results.
