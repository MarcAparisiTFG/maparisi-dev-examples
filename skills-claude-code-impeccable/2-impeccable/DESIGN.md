---
name: Taller de Claude Code
description: A green Mallorcan shutter set into Palma's marès stone, under a dusk sky.
colors:
  green: "#1f4535"
  green-lit: "#2f6449"
  green-edge: "#4b8565"
  green-shade: "#12301f"
  mares: "#d9b885"
  mares-light: "#f0dfbf"
  ink: "#2b1d0f"
  on-green: "#f3e6cb"
  on-green-soft: "#d6e4d0"
  dusk: "#1d1626"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.1rem, 10.5vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.035em"
  numeral:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontFeature: "\"tnum\", \"lnum\""
  headline:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 3.4vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.3rem, 3vw, 1.9rem)"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  figure:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.2rem, 2.6vw, 1.5rem)"
    fontWeight: 700
    letterSpacing: "-0.01em"
    fontFeature: "\"tnum\""
  lede:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.15rem, 2.2vw, 1.4rem)"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1
rounded:
  hairline: "2px"
  rail: "3px"
  button: "4px"
  card: "6px"
spacing:
  xs: "0.6rem"
  sm: "1rem"
  md: "1.25rem"
  lg: "1.5rem"
  xl: "1.75rem"
components:
  button-signup:
    backgroundColor: "{colors.mares}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "1.1rem 1.5rem"
  button-signup-hover:
    backgroundColor: "{colors.mares-light}"
    textColor: "{colors.ink}"
  persiana-card:
    backgroundColor: "{colors.green}"
    textColor: "{colors.on-green}"
    rounded: "{rounded.card}"
    padding: "clamp(1.75rem, 4vw, 2.75rem) clamp(1.1rem, 4vw, 2.75rem)"
  louvre-rail:
    backgroundColor: "{colors.green-shade}"
    rounded: "{rounded.rail}"
    padding: "0.35rem 0.35rem 0.6rem"
  louvre:
    backgroundColor: "{colors.green-lit}"
    textColor: "{colors.on-green}"
    typography: "{typography.title}"
    padding: "1.5rem 1.5rem 1.85rem"
  fact:
    textColor: "{colors.on-green}"
    typography: "{typography.figure}"
---

# Design System: Taller de Claude Code

## Overview

**Creative North Star: "The Shutter in the Stone Wall"**

The page is a Palma facade at dusk. Honey-coloured marès sandstone is the ground; a painted-wood persiana in deep green is the one object set into it; the sky behind La Seu is the only place colour is allowed to be atmospheric. Everything that carries information lives on the shutter, and the shutter's louvres are the content itself: each slat is one dated session, read top to bottom as a single ordered line.

Surfaces are painted, not rendered. Louvres are flat bands of unmixed green with a lit top edge and a shadowed underside; depth between them comes from overlap, never from tonal shading inside a surface. Typography is one face, Bricolage Grotesque, set heavy and tight for anything the eye should land on and plain for everything else. Density is low and deliberate: one card, few facts, one action.

The build diverges from the direction contract in one place, recorded here because the build wins: the shutter card itself carries a soft, ink-tinted drop shadow where it rises over the photo onto the stone. The louvres inside it stay strictly flat.

**Key Characteristics:**
- Marès honey ground, persiana green object, dusk photograph above.
- One face (Bricolage Grotesque), weight does all the hierarchy work, from 400 to 800.
- Ordered content as louvres: flat bands, lit top edge, shaded underside, overlapping by 0.3rem.
- One card overlapping the photo's bottom edge, centred in a 58rem column.
- Signature motion: louvres tilt open once on load, then hold still.

## Colors

Two material families, stone and painted wood, plus a single dusk neutral for the photograph's frame.

### Primary
- **Persiana Green** (`green`): the shutter's painted face. Background of the one card that holds all information; also the selection highlight and scrollbar thumb. Doubles as the browser `theme-color`.
- **Lit Slat Green** (`green-lit`): the face of each louvre, catching light. Also the 1px divider between the louvre stack and the fact list.
- **Slat Edge Green** (`green-edge`): the 3px lit top edge of every louvre. Never used as a fill.
- **Shutter Shadow Green** (`green-shade`): the rail behind the louvres, each louvre's underside band, the card's 1px border, and the closed state of the open-on-load motion.

### Neutral
- **Marès Honey** (`mares`): the page ground (html and body) and the sign-up button. The stone the shutter is set into.
- **Lit Marès** (`mares-light`): the sign-up button on hover and the global focus ring. Stone in full sun.
- **Carob Ink** (`ink`): text on marès, and the tint of every shadow on the page.
- **Whitewash on Green** (`on-green`): primary text on the shutter and on the photograph.
- **Lichen on Green** (`on-green-soft`): secondary labels on the shutter (fact labels, weekday).
- **Dusk Violet** (`dusk`): the hero's fallback ground behind the photo and the tint of its scrim (applied as `rgb(22 16 28 / alpha)`).

### Named Rules
**The Two Materials Rule.** Every surface is either stone (marès family) or painted wood (green family). Text on stone is `ink`; text on wood is `on-green` or `on-green-soft`. A third material needs a reason the facade would have.

**The Stone Button Rule.** The one action on the shutter is a piece of marès: `mares` fill, `ink` text. It reads as the wall showing through the wood, not as a new accent colour.

## Typography

**Display Font:** Bricolage Grotesque (with ui-sans-serif, system-ui, sans-serif), self-hosted variable woff2, weight axis 200 to 800.
**Body Font:** the same face.

**Character:** A single grotesque with workshop warmth: at 800 and tight tracking it is the sign painted above the door; at 400 it is the note pinned beside it.

### Hierarchy
- **Display** (800, clamp(3.1rem, 10.5vw, 6rem), 0.9, -0.035em): the page title on the photograph, max 11ch, balanced wrap.
- **Numeral** (800, 3.5rem, 2.6rem below 40rem, -0.04em, tabular lining figures): the day of month on each louvre.
- **Headline** (700, clamp(1.5rem, 3.4vw, 2rem), 1.1, -0.02em): the card heading above the louvres.
- **Title** (650, clamp(1.3rem, 3vw, 1.9rem), 1.15, -0.015em): the session topic on each louvre, balanced wrap.
- **Figure** (700, clamp(1.2rem, 2.6vw, 1.5rem), -0.01em, tabular, no wrap): fact values (hours, place, seats, price).
- **Lede** (400, clamp(1.15rem, 2.2vw, 1.4rem), 1.4): the one sentence under the title, max 34ch.
- **Body** (400, 1.0625rem, 1.5): default running text.
- **Label** (400 or 600, 0.9rem, sentence case): month/year (600, `on-green`) and weekday and fact labels (400, `on-green-soft`).

### Named Rules
**The One Face Rule.** Bricolage Grotesque only. Hierarchy comes from weight (400, 600, 650, 700, 750, 800) and size, never from a second family.

**The Tabular Date Rule.** Any date, time, count or price is set with tabular figures so stacked louvres and fact columns align.

## Layout

A single centred column, `min(100% - 2rem, 58rem)`, shared by the hero text and the card so the title and the shutter align on the same left edge. Side gutter is 1rem at every width.

The hero is full-bleed, at least 34rem and up to `min(92svh, 58rem)` tall, with its text block pinned to the bottom-left. The card is pulled up over the photo by `clamp(8rem, 18vh, 11rem)` so it straddles the photo's bottom edge and its first louvre shows above the fold on desktop.

Inside a louvre, a two-column grid: an 11rem date column and a flexible topic column, 1.5rem gap. Facts sit in a four-column grid below a 1px divider. Vertical rhythm inside the card steps in 1.25rem and 1.75rem.

At 40rem and below: louvres stack date over topic (0.6rem gap, 1rem padding), the day numeral drops to 2.6rem, and facts reflow to a 2 x 2 grid with 1rem row gap.

## Elevation & Depth

Depth is physical and sparse. Inside the shutter everything is flat: louvres overlap by 0.3rem so each one's lit edge sits on the previous one's shaded underside, and the rail behind them is a darker flat colour. The only true shadow belongs to the shutter card as a whole, an ink-tinted ambient lift where it crosses from photograph onto stone. The photograph gets a dusk-tinted gradient scrim (bottom and left) so the title reads.

### Shadow Vocabulary
- **Shutter lift** (`box-shadow: 0 30px 60px -28px rgb(43 29 15 / .55), 0 10px 22px -12px rgb(43 29 15 / .35)`): the persiana card only.

### Named Rules
**The Overlap Not Shading Rule.** Louvres and anything stacked inside the shutter show depth by overlap and flat edge bands (3px lit top, 0.6rem shaded underside), never by gradients or inner shadows.

**The One Lift Rule.** One object on the page casts a shadow: the shutter. Shadows are always tinted with `ink`, never neutral black.

## Shapes

Barely softened carpentry. Corners are small and graded by size: the card 6px, the sign-up button 4px, the louvre rail and photo-credit chip 3px, the focus ring 2px. Louvres themselves are square-cornered bands that run the full width of the rail. Borders are 1px and only in `green-shade` (card edge) or `green-lit` (divider); the louvre's lit edge is a 3px top border in `green-edge`.

## Components

### Buttons
Stone set into wood: wide, heavy, quiet.
- **Shape:** gently squared (4px).
- **Sign-up:** full card width, `mares` fill, `ink` text at 750 weight, clamp(1.25rem, 2.8vw, 1.5rem), padding 1.1rem 1.5rem; label left, inline stroke arrow (1.6rem, 2px stroke) right.
- **Hover / Focus:** fill lifts to `mares-light` over 0.25s; the arrow slides 0.35rem right over 0.35s; active presses down 1px. Focus is the global 3px `mares-light` outline at 3px offset.

### Cards / Containers
- **Corner Style:** 6px.
- **Background:** `green`, text `on-green`.
- **Shadow Strategy:** Shutter lift (see Elevation & Depth).
- **Border:** 1px `green-shade`.
- **Internal Padding:** clamp(1.75rem, 4vw, 2.75rem) top, clamp(1.1rem, 4vw, 2.75rem) sides, clamp(1.5rem, 4vw, 2.5rem) bottom.

### Louvre Stack (signature)
An ordered list rendered as a shutter's slats. Rail: `green-shade`, 3px radius, padding 0.35rem 0.35rem 0.6rem, 900px perspective. Each louvre: `green-lit` face, 3px `green-edge` top edge, a 0.6rem `green-shade` band along its underside, and a -0.3rem overlap onto the one above. Content: a date block (numeral spanning two rows beside month/year and weekday labels) and a title-weight topic. On load, with motion allowed, each louvre rotates from -58deg on X (hinged at its top edge, face in `green-shade`) to flat over 1.1s on the shared ease-out, staggered 0.25s / 0.4s / 0.55s. Reduced motion: louvres render flat, no animation.

### Fact List
A definition list on the shutter below a 1px `green-lit` divider: four equal columns (two below 40rem), label in `on-green-soft` 0.9rem over a Figure-weight value.

### Photo Credit
A small chip top-right on the photograph: 0.75rem text, 3px radius, `dusk` scrim at 72% opacity, underlined links.

## Do's and Don'ts

### Do:
- **Do** put every piece of information on the green shutter and keep the marès ground empty.
- **Do** render any ordered sequence (sessions, steps, dates) as louvres in one unbroken stack, overlapping by 0.3rem.
- **Do** set dates, times, counts and prices with tabular figures.
- **Do** tint shadows and photo scrims with `ink` or `dusk`, never pure black.
- **Do** gate the louvre opening behind `prefers-reduced-motion: no-preference` and let it run once.

### Don't:
- **Don't** split an ordered sequence into separate cards; the louvres are one object.
- **Don't** shade a painted surface with a gradient; gradients belong only to the photograph's scrim.
- **Don't** add a second typeface or a second accent colour outside the green and marès families.
- **Don't** add shadows to anything inside the shutter; depth there is overlap and edge bands.
