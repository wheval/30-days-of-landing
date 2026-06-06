# KOFFI design tokens

Mapped from the mockup into `src/index.css` (`@theme`).

| Token | Hex | Role |
|-------|-----|------|
| `primary` | `#f4a7d6` | Pink accent — CTAs, `Badge` highlights |
| `primary-foreground` | `#331a1a` | Text on pink / brutal shadow |
| `shadow` | `#331a1a` | Primary button hard shadow |
| `shadow-secondary` | `#0a2e24` | White button shadow on green hero |
| `secondary` | `#ffffff` | White surfaces — secondary button, cards |
| `secondary-foreground` | `#2d1b14` | Text on white / cream |
| `tertiary` | `#e8e4dc` | Subtle UI (ghost hovers, soft fills) |
| `background` | `#fdfcf7` | Cream page sections |
| `background-hero` | `#105036` | Forest green hero |
| `foreground` | `#2d1b14` | Body text on cream |
| `foreground-inverse` | `#ffffff` | Text on green hero |
| `muted` | `#5c4a42` | Supporting copy |
| `border` | `#d9d4cb` | Dividers |

## Typography

- **Body:** Poppins (Google Fonts, `index.html`)
- **Display / headlines:** Nimbu Demo (`public/fonts/NimbuDemo-*.otf`)

## Structure

```
src/
  components/layout/   Container, Section
  components/ui/       Button, ButtonLink, Badge, FeatureCard
  components/icons/    HandHeart, HandPeace, HandWave
  sections/            Hero, Features, Footer
  App.tsx              composes sections only
```
