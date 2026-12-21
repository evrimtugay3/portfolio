# 0003 · Modern Professional with engineering detail

2026-12-21 · B + C selected by the owner

## Decision

Use **Modern Professional** for the main reading path and **Architect’s
Portfolio** for technical explanations. See the [concept comparison](../design/concepts.md)
and the [release rehearsal](../case-studies/portfolio.md).

The first screen should answer a recruiter's questions about the role and
relevant experience. The next layer should let a technical reader examine
one engineering decision and its limits. Keeping one header, typographic
hierarchy and set of controls preserves context as the reader moves between
those tasks.

| Surface | Design rule |
| --- | --- |
| Home | Pair a concise profile, role and two actions with a cobalt monogram. Keep the project and résumé actions high on mobile. |
| Selected work | Use two illustrated covers. Show a problem summary and a short technology line. The whole card opens its detail. |
| Project detail | Open with the product and its purpose. Follow a concrete question through a small flow diagram, a decision and a limitation or proposed test. |
| Engineering case | Pair the question with a labelled architecture figure. Use numbered sections. State the evidence status before the reader sees any example responses. |
| Shared navigation | Retain the horizontal header on desktop and collapse the links into one menu on mobile. Keep language and theme controls available outside that menu. |

## Working design tokens

| Role | Light | Dark |
| --- | --- | --- |
| Page | `#FBFCFF` | `#0D111C` |
| Main text | `#10182C` | `#F3F6FF` |
| Secondary text | `#4E5E77` | `#AEBAD0` |
| Links and role | `#224FE2` | `#88A8FF` |
| Primary button with white text | `#214EE0` | `#335AE4` |
| Technical annotation | `#007466` | `#65E7CA` |
| Diagram surface | `#F0F7F6` | `#0D2027` |

Use Manrope for headings, DM Sans for prose and IBM Plex Mono for short
labels and example responses. Reserve teal for diagrams and technical
annotations. Pair every result color with text. Limit movement to brief
interaction feedback and respect reduced motion.

## Prototype and implementation boundary

- The private offline study uses a mobile monogram width of `min(42vw, 200px)`
  to make room for the profile. This and the color values are implementation
  starting points. The owner selected the overall direction.
- The detail template keeps its own short caption alongside the figure.
  A reader should be able to explain the request path without enlarging an SVG.
- The release simulation compares expected responses for a valid pair, a
  missing file and a wrong-language page. It performs no deployment or live
  measurement. Actual results require the planned rehearsal.
- For the [Astro build](0002-rendering.md), render each locale and article
  as HTML with a normal URL. Keep the simulated inputs and feedback inside
  the React island. Provide a static explanation for readers without scripts.
  The offline prototype uses hash navigation only for local review.
- Check the monogram, artwork licenses, public copy, résumé and project
  permissions separately. The design selection grants no publication rights.
