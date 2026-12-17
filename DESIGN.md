---
name: Jirayuth Portfolio
description: A low-lit portfolio with graphite surfaces, pale type, and a restrained lichen accent.
colors:
  background: '#111417'
  foreground: '#e3e6e2'
  muted-foreground: '#a3aeae'
  folio-panel: '#191f22'
  folio-selected: '#26302e'
  folio-rule: '#343c3e'
  folio-control-rule: '#687675'
  folio-mark: '#adc1b5'
typography:
  display:
    fontFamily: 'Barlow, Trebuchet MS, sans-serif'
    fontSize: 'clamp(2.9rem, 7.8vw, 6rem)'
    fontWeight: 400
    lineHeight: 0.97
    letterSpacing: '-0.04em'
  case-title:
    fontFamily: 'Barlow, Trebuchet MS, sans-serif'
    fontSize: 'clamp(2rem, 4.2vw, 3.4rem)'
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: '-0.032em'
  case-summary:
    fontFamily: 'Barlow, Trebuchet MS, sans-serif'
    fontSize: 'clamp(1.1rem, 1.7vw, 1.35rem)'
    fontWeight: 400
    lineHeight: 1.45
  evidence-heading:
    fontFamily: 'Barlow, Trebuchet MS, sans-serif'
    fontSize: '1.15rem'
    fontWeight: 600
    lineHeight: 1.3
  decision-title:
    fontFamily: 'Barlow, Trebuchet MS, sans-serif'
    fontSize: 'clamp(1.15rem, 2vw, 1.45rem)'
    fontWeight: 600
    lineHeight: 1.25
  discipline:
    fontFamily: 'Barlow, Trebuchet MS, sans-serif'
    fontSize: '0.9375rem'
    fontWeight: 400
    lineHeight: 1.5
  group-title:
    fontFamily: 'Barlow, Trebuchet MS, sans-serif'
    fontSize: 'clamp(1.35rem, 2.1vw, 1.75rem)'
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: '-0.025em'
  entry-title:
    fontFamily: 'Barlow, Trebuchet MS, sans-serif'
    fontSize: '1.25rem'
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: 'Barlow, Trebuchet MS, sans-serif'
    fontWeight: 400
    lineHeight: 1.5
  introduction:
    fontFamily: 'Barlow, Trebuchet MS, sans-serif'
    fontSize: 'clamp(1.2rem, 2.2vw, 1.5rem)'
    fontWeight: 400
    lineHeight: 1.5
  case-note:
    fontFamily: 'Barlow, Trebuchet MS, sans-serif'
    fontSize: '1.0625rem'
    fontWeight: 400
    lineHeight: 1.45
  small-note:
    fontFamily: 'Barlow, Trebuchet MS, sans-serif'
    fontSize: '0.875rem'
    fontWeight: 400
    lineHeight: 1.5
rounded:
  square: '0px'
spacing:
  site-gutter: 'clamp(1rem, 4.8vw, 4.25rem)'
  folio-gap: 'clamp(1.75rem, 5.4vw, 5rem)'
  case-gap: '0.8rem'
  index-padding: '0.65rem 0'
components:
  index-link:
    textColor: '{colors.foreground}'
    typography: '{typography.body}'
    padding: '{spacing.index-padding}'
    height: '2.75rem'
  drawing-frame:
    backgroundColor: '{colors.folio-panel}'
    rounded: '{rounded.square}'
---

# Design System: Jirayuth Portfolio

## Overview

**Creative North Star: “The Low-Lit Folio”**

Near-black graphite and large, plain-spoken type put the work first. Home stays concise and uses one original drawing of layered material. Projects expands into readable engineering case studies: role, problem, decisions, implementation evidence, and stack. The information architecture supplies the distinction; decoration stays quiet.

## Colors

[`layout.css`](src/routes/layout.css) is the source of truth. `background` keeps the page dark; `folio-panel` lifts a screenshot frame. `foreground` and `muted-foreground` distinguish decisions from supporting evidence without dimming either out of readability. `folio-rule` divides cases and evidence rows. Keep `folio-control-rule` for control boundaries.

**The Small Marks Rule.** Use `folio-mark` for links, focus, disciplines, and the selected language. The low-chroma `folio-selected` fill supports selection; it does not carry the state by itself.

## Typography

Use locally served Barlow 400 and 600. Keep route titles large and regular, case titles semibold, and decision evidence readable at up to `68ch`. Supporting stack notes can span `75ch`. Thai uses slightly more line height and less display-letter compression. Monospace is reserved for literal identifiers; wrap them rather than truncating or rewriting them.

## Layout

One masthead and gutter system spans all four routes. The shared shell is at most `74rem` wide. Home pairs its introduction with the device study at `48rem` and links to the two lead cases directly. Projects places three case links beside the introduction, then gives Mobile Check and Vendor Portal full case-study sections. At `48rem`, pair the case introduction with its problem; at `64rem`, pair each decision title with its evidence. Below those widths, stack in reading order. QR Document Tracker and iCare remain compact secondary entries.

## Elevation & Depth

The interface is flat: separate surfaces with tone, spacing, and one-pixel rules. The illustration's bevels and shadows belong inside the artwork, not around page regions. No glow, floating card shadow, or ambient animation.

## Shapes

Use square media and controls. A diagonal through the device study is the visual counterpoint to horizontal rules and the upright text.

## Components

- **Navigation and language.** Primary nav uses underlines for the current route and hover. The language control uses two native buttons with `aria-pressed` and visible keyboard focus. Keep a `2.75rem` minimum hit height. Home and About share the selected-work link; About and Contact use the same reading width.
- **Device study.** [`DeviceStudy`](src/lib/components/DeviceStudy.svelte) uses an [original vector illustration](static/art/device-section.svg) without external imagery. It is decorative on Home and does not substitute for project evidence on Projects.
- **Engineering case study.** [`ProjectCaseStudy`](src/lib/components/ProjectCaseStudy.svelte) presents the case role, problem, three decisions, evidence, and implementation stack. Horizontal rules structure the evidence; avoid nested cards and collapsed text walls. [`ProjectArtifact`](src/lib/components/ProjectArtifact.svelte) remains available for cleared screenshots with authentic colors, alt text, and captions.

## Do's and Don'ts

- Do keep the palette muted while preserving contrast and visible focus.
- Do give both build cases substantial, directly reachable engineering evidence.
- Do disclose hand-built work, AI-assisted implementation, maintenance, and non-production status precisely.
- Don't make unrelated artifacts fit identical bright panels.
- Don't present illustration as a product screen or invent outcomes to make a case sound stronger.
