# Design System: Jarjish Siddibapa portfolio

Format follows the `DESIGN.md` convention from google-labs-code/stitch-skills. Source of truth for tokens is `src/index.css`.

## 1. Visual theme
Calm, plain and content-first: a developer's work record, not a marketing page. One accent colour, flat surfaces, no gradients. The reader is a recruiter with about a minute, so hierarchy matters more than decoration.

## 2. Colour palette and roles
| Role | Token | Light | Dark |
|---|---|---|---|
| Page background (cool off-white / near-black navy) | `bg` | `#eef4fb` | `#05060a` |
| Cards | `surface` | `#ffffff` | `#0d0f1a` |
| Hairlines | `border` | `#dbe5f2` | `#1c2030` |
| Primary text | `ink` | `#0b0d12` | `#f4f6fb` |
| Body text | `ink-dim` | `#4b5565` | `#9aa3b8` |
| Captions | `ink-faint` | `#5d6a7e` | `#8089a0` |
| Primary action (strong blue / soft blue) | `accent` | `#1558d6` | `#6aa5ff` |
| Text on the accent | `on-accent` | `#ffffff` | `#05060a` |
| Secondary labels and bullets (deep teal / cyan) | `accent-2`, `accent-3` | `#0e7490` | `#22d3ee` |

Always pair `bg-accent` with `text-on-accent`: white on the dark-theme blue fails contrast.

## 3. Typography
- Headings: Space Grotesk, semibold, tight tracking, balanced wrapping.
- Body: Inter. 14 px inside cards, 18 px for section descriptions.
- One `h1`; section titles are `h2`; cards are `h3`. No skipped levels.

## 4. Components
- **Buttons:** pill shaped. Primary is accent fill; secondary is surface fill.
- **Cards:** generously rounded (16 px), surface fill, no heavy shadow.
- **Chips:** pill, hairline border, 12 px. For technologies and categories only.
- **Disclosures:** native `<details>` for secondary project detail.
- **Screenshots:** simple browser frame, labelled "demo data"; always fictional data.
- **Inputs:** 12 px radius, hairline border, visible label, error text plus border colour.

## 5. Layout and motion
- Container max width about 1280 px; sections separated by 112 to 144 px.
- Order by hiring value: Hero, Projects, Experience, Skills, About, Education, GitHub, Interests, Contact.
- Motion moves and fades; it never gates content. Nothing above the fold starts invisible. Respect `prefers-reduced-motion`.
- Touch targets at least 24 px (44 px preferred). WCAG 2.2 AA in both themes.
