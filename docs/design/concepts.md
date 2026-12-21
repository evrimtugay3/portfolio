# Three ways to introduce the same engineer

Phase 03 · [B + C selected](../decisions/0003-visual-direction.md)

The [architecture decision](../decisions/0002-rendering.md) covers static
Astro pages and a focused React interaction. Each direction below can use
that architecture. The choice here concerns what a visitor sees first.

## What stays constant

Each home page introduces the developer, shows two examples of work and
links to [a proposed release rehearsal](../case-studies/portfolio.md).
The examples pair a user-facing product with a backend service. English
and Turkish versions share the same tasks and section order.

1. A recruiter should be able to identify the specialty, see relevant
   experience and locate the résumé without opening a menu.
2. An engineer should be able to find a design decision, see the system
   boundary and follow the evidence for a claim.

## A · Engineering Editorial

An editorial masthead gives the name most of the first screen. A city
engraving connects the writing to its author. The horizontal navigation
leads into two illustrated project summaries and a case study headline.
On a phone the city sits between the name and the introduction. The
summaries stack and keep their small illustrations.

Source Serif 4 carries the name and headings. DM Sans handles controls
and IBM Plex Mono labels the figures. Keep motion to link and focus
feedback. The result suits an engineer who writes about decisions and
trade-offs. The smaller role label deserves a first-impression check.

## B · Modern Professional

The role, a short summary and two prominent actions form a compact
introduction next to a sculptural initial. The header keeps contact
within reach. Two illustrated project covers separate the product from
the service. On a phone the initial leads, followed by a centered profile
and a single column of work.

Manrope carries the headings and DM Sans the body. Short button and link
transitions keep the monogram still. The hierarchy favors a quick résumé
review. A tall mark may delay the first useful action on smaller phones.
Test a smaller mark if this direction wins.

## C · Architect’s Portfolio

A side navigation rail frames an annotated drawing of the proposed static
delivery path. Numbered sections and compact project rows keep technology
labels visible. On a phone the rail becomes a menu, the primary actions
precede the diagram and the technology labels sit below each summary.

Space Grotesk headings, DM Sans body text and IBM Plex Mono annotations
make the page read like an engineering document. Keep the diagram static
with brief feedback on links. The drawing gives a technical reader an
entry point into the release case. Check whether a nontechnical reader
can still identify the developer's core .NET experience.

## Color and motion

| Concept | Theme | Canvas | Text | Secondary text | Accent | Primary button |
| --- | --- | --- | --- | --- | --- | --- |
| A | Light | `#F8F5EC` | `#24251F` | `#54554A` | `#AA3E23` | `#24251F` |
| A | Dark | `#201F1C` | `#F6EDDD` | `#C0B9AB` | `#F49065` | `#F6EDDD` |
| B | Light | `#FBFCFF` | `#10182C` | `#4E5E77` | `#224FE2` | `#214EE0` |
| B | Dark | `#0D111C` | `#F3F6FF` | `#AEBAD0` | `#88A8FF` | `#335AE4` |
| C | Light | `#F0F6F4` | `#102D32` | `#425F64` | `#007467` | `#007467` |
| C | Dark | `#09191D` | `#E2F3F1` | `#A7C0C3` | `#65E7CA` | `#65E7CA` |

The lowest contrast ratio among the primary, secondary and accent text
colors on their own canvas is 5.20 to 1. The calculation uses sRGB relative
luminance. Check other surfaces, states, diagram labels and keyboard focus
in the implemented site. Honor reduced motion, supply accessible equivalents
for meaningful graphics and keep essential information in HTML.

## Review method

The private prototype contains alternate layouts, draft copy and original
illustrations. Full-page captures use 1440 and 390 CSS pixels. Chrome checks
via Playwright covered three layouts, two languages, two themes and eight
viewport widths. The review found no horizontal document overflow in those
96 combinations. This is a prototype check. Production browser coverage and
user testing are still open.

Show a reviewer the mobile page briefly. Ask what kind of work the author
does and where they would open a project. Then ask them to find the release
case on desktop and explain the failure it explores. Record the answer before
asking about color or type. Use this exercise to evaluate the selected hybrid.

## References examined

- [Lee Robinson](https://leerob.com/) separates notes and longer writing.
  This suggested giving a technical essay its own heading.
- [Brittany Chiang](https://brittanychiang.com/) introduces her role early
  and links to a separate [project archive](https://brittanychiang.com/archive).
  This informed the distinction between selected work and a complete list.
- [Tania Rascia](https://www.taniarascia.com/) distinguishes an article,
  a demo and source code. Her [TakeNote write-up](https://www.taniarascia.com/building-takenote/)
  illustrates the value of explaining how a project was built.

These references informed the reading tasks. Layouts, illustrations and
copy for the concepts were developed separately.
