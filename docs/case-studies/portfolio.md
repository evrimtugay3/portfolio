# A healthy server, a missing translation

**Engineering case study** · First production release verified · Live rollback untested

See the [production review](../decisions/0008-production-review.md) for
observed results. The protocol below also describes future experiments.

The [translation integration test](../../tests/integration/translations.test.ts)
now demonstrates the missing-pair failure from B1 and a successful corrected
build in an isolated copy. This test has no publishing step. The
[React preview](../../src/components/ReleaseCheck.tsx) shows synthetic examples
only. The [Docker test](../../scripts/test-nginx.mjs) exercises B2 and B3
in a disposable copy. Both faults coexist while the health probe stays
green. The test restores the original image and verifies its revision.
The [release record](../decisions/0007-delivery.md) separates the observations
from the remaining live checks in the plan below.

Local articles for review

- [What can a health check miss?](../../src/content/case-studies/en/portfolio-release.md)
- [Sağlık kontrolü neyi gözden kaçırabilir?](../../src/content/case-studies/tr/portfolio-release.md)

## The engineering question

A recruiter follows a deep link to a translated article. The web server answers
its health probe successfully. Can the release process also prove that the
article exists, matches the requested language and can be restored if the
release is faulty?

This is a proposed **controlled rehearsal**. No production incident occurred
as part of this study. Retain that distinction in both language versions.
The stable content key is `portfolio-release`. Provide one entry under
`case-studies` and link to it from the repository and footer. Avoid duplicating
the full story on a project page.

## Story to write after the rehearsal

1. **Context.** A bilingual developer portfolio shares a VPS with other workloads.
   A reader needs a working direct link, accessible prose and a printable résumé.
2. **Constraints.** Keep the application stateless, work within the verified
   package limits, support both languages and avoid changing unrelated routing.
3. **Alternatives.** Compare Astro with a React island, Next.js export and Next.js
   with a runtime. Explain the [rendering decision](../decisions/0002-rendering.md)
   and the opportunity cost of less App Router practice.
4. **Decision.** Generate pages from paired records, check the built files, serve
   them through an isolated static container and promote an identified package.
   Show the [delivery path and its approval boundary](../delivery.md).
5. **Experiment.** Run the isolated failure drill below. Show what each check
   detects, how the operator reacts and where automatic recovery stops.
6. **Results.** Report the observed status, release ID, timings and limitations.
   Label lab evidence and production observations separately. Include the actual
   author contribution, assisted work and review process.
7. **Trade-offs and next steps.** Explain what the probe missed, why the extra
   check was worth its cost, and whether the rollback could be automated safely.

## Rehearsal protocol

Use fictional articles and an isolated local or disposable target. Keep
production, real account data and the approved artifact untouched.

| Run | Intervention | Expected signal | Evidence to retain |
| --- | --- | --- | --- |
| A · Baseline | Serve a known-good bilingual pair. | Probe 200, both URLs 200, correct language, reciprocal links and expected release ID. | Package manifest, response checks, trace and revision. |
| B1 · Before build | Remove a translated entry in a fixture. | Pair validation fails before publication. A remains current. | Validation message and proof that promotion was skipped. |
| B2 · After build | In a disposable copy only, omit the Turkish HTML from the serving fixture. | File comparison rejects the altered copy. A separate isolated Nginx test shows a healthy probe and a failing deep link. | Both status codes, relevant assertion and sanitized screenshot. |
| B3 · Wrong content | In another fixture, serve English HTML at the Turkish path. | Both responses can be 200. The language, canonical and content assertions fail. | Expected vs observed language and stable article ID. |
| Recovery | Simulate a post-switch failure in the disposable environment. Restore A's retained image and configuration. | A's ID returns, both pages and assets pass, unknown URLs remain 404. | Event timeline, elapsed time, verification output and any failed attempts. |

A rejected candidate needs no rollback. A release already serving traffic needs
a recovery decision. Never bypass real release checks to manufacture a result.

## Focused React exercise

The localized article contains a **release rehearsal** with synthetic inputs.
The visitor selects a complete pair, a missing file or a wrong-language page.
React stores the selection and [the simulation](../../src/lib/rehearsal.ts)
derives the three responses and recommendation. The exercise sends no
deployment requests. HTML presents all three outcomes when scripts are disabled.

### Proposed extension after a server rehearsal

Use the observed release steps to model promotion, recovery and reset.
Keep the demonstration independent of any live deployment system.

Use discriminated unions for events and states and a pure reducer for valid
transitions. Preserve the active release separately from the candidate. Derive
the next permitted action from state. Test an invalid promotion, a failed
rollback and a reset after recovery. Keep keyboard focus predictable, announce
changes politely and provide a reduced-motion path. An independent reader
must still understand the conclusion without JavaScript.

```mermaid
stateDiagram-v2
    [*] --> Stable
    Stable --> Checking: Stage candidate
    Checking --> Rejected: Preflight fails
    Rejected --> Stable: Keep A
    Checking --> Verifying: Promote in sandbox
    Verifying --> Stable: All checks pass
    Verifying --> Recovering: Release check fails
    Recovering --> Stable: Verify previous release
    Recovering --> Escalate: Restore fails
```

## Measurement plan

| Question | Method | Publication rule |
| --- | --- | --- |
| What ships? | Count all package files and bytes, including server inputs. Record initial compressed JS and CSS on the same production route with a cold browser cache, then JS after the scenario enters view. | Report the environment and raw values. Do not infer a Next.js performance result from an Astro build. |
| Does the page work? | Use [Playwright](https://playwright.dev/docs/browsers) on Chromium, Firefox and WebKit. Exercise a direct link, language switch, keyboard, theme persistence, résumé download, images, console errors and 404s. Repeat the core reading journey without JS. | Report passed, failed, skipped and unrun cases by browser. Record manual review separately. |
| Is it usable on small screens? | Inspect 320, 375, 390, 768, 1024, 1366, 1440 and 1920 px layouts in both languages. Review focus, contrast, zoom, reduced motion and print. | Show approved screenshots and describe a real issue and correction if observed. |
| How does it perform? | Record tool versions and test conditions. Run Lighthouse three times per selected URL and device profile. Report the median and range for each category. | 95+ in each category is a target. [Lab runs vary](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring). Avoid claims about [field experience](https://web.dev/articles/vitals) without field data. |
| Can a bad release be reversed? | Measure detection time separately. Start the recovery timer at the rollback decision and stop when A's revision, both languages and required assets all pass. Record any interruption and test a stale browser tab. | Record actual elapsed time and scope. No availability guarantee. |

## Publication checklist

- A reader can follow a decision to the exact reviewed commit, a failing test,
  a recovery result and a limitation.
- Final diagrams use generic roles. Remove internal hosts, secrets, addresses,
  personal data, private repository links and raw traces from published material.
- Each language version carries the same verified facts. Add a review date and
  obtain owner approval for claims, screenshots, source visibility and publication.
- Keep a compact summary above the technical narrative. If evidence is missing,
  keep the article unpublished or describe only the completed design work.
