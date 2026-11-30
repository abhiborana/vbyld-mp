---
version: alpha
name: VBYLD 2027
description: >-
  Government of India youth platform for the VBYLD 2027 quiz competition. A civic, saffron-and-navy institutional system
  with a warm terracotta CTA, built on Poppins and a clean white canvas.
logo:
  src: https://cdn-prod.mybharats.in/mybharat/assets/img/yuva_landing/mybharatlogo_opt_2x.png
  mark: https://cdn-prod.mybharats.in/mybharat/assets/img/yuva_landing/mybharat_favicon.png
  alt: My Bharat Logo
colors:
  surface: '#fafafa'
  surface-dim: '#e0e0e0'
  surface-bright: '#ffffff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f9fa'
  surface-container: '#f2f2f2'
  surface-container-high: '#e5e5e5'
  surface-container-highest: '#e0e0e0'
  on-surface: '#1f2937'
  on-surface-variant: '#4a4a4a'
  inverse-surface: '#2c2c2c'
  inverse-on-surface: '#fafafa'
  outline: '#bdbdbd'
  outline-variant: '#e0e0e0'
  surface-tint: '#f15b43'
  primary: '#f15b43'
  on-primary: '#111111'
  primary-container: '#bc4717'
  on-primary-container: '#ffffff'
  inverse-primary: '#f58c22'
  secondary: '#081854'
  on-secondary: '#ffffff'
  secondary-container: '#1d1b4b'
  on-secondary-container: '#ffffff'
  tertiary: '#1937b2'
  on-tertiary: '#ffffff'
  tertiary-container: '#005696'
  on-tertiary-container: '#ffffff'
  on-error: '#ffffff'
  error-container: '#fde2de'
  on-error-container: '#7a1f12'
  primary-fixed: '#fde3dc'
  primary-fixed-dim: '#f15b43'
  on-primary-fixed: '#3a1206'
  on-primary-fixed-variant: '#bc4717'
  secondary-fixed: '#d9dcef'
  secondary-fixed-dim: '#081854'
  on-secondary-fixed: '#000627'
  on-secondary-fixed-variant: '#1d1b4b'
  tertiary-fixed: '#dbe5fb'
  tertiary-fixed-dim: '#1937b2'
  on-tertiary-fixed: '#0b1a4d'
  on-tertiary-fixed-variant: '#0b6bbe'
  background: '#fafafa'
  on-background: '#1f2937'
  surface-variant: '#f2f2f2'
typography:
  display:
    fontFamily: Poppins
    fontSize: 36px
    fontWeight: 800
    lineHeight: 45px
    letterSpacing: 0.72px
  headline-lg:
    fontFamily: Poppins
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Poppins
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
  title-lg:
    fontFamily: Poppins
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Poppins
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Poppins
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  label-md:
    fontFamily: Poppins
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
  label-sm:
    fontFamily: Poppins
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 10px
  xl: 18px
  full: 9999px
spacing:
  unit: 4px
  xs: 8px
  sm: 10px
  md: 12px
  lg: 14px
  xl: 16px
  2xl: 18px
  gutter: 16px
  container-max: 1400px
elevation:
  sm: '0 8px 24px #0f172a0f'
  md: '0 6px 14px #bc471747'
  lg: '0 6px 14px #1e4fa347'
layout:
  containerMaxWidth: 1400px
  gridColumns: 4
components:
  button-primary:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.on-primary}'
    typography: '{typography.label-md}'
    rounded: '{rounded.sm}'
    padding: 8px 12px
    height: 40px
  button-primary-hover:
    backgroundColor: '{colors.primary-container}'
    textColor: '{colors.on-primary-container}'
  button-secondary:
    backgroundColor: '{colors.secondary}'
    textColor: '{colors.on-secondary}'
    typography: '{typography.label-md}'
    rounded: '{rounded.sm}'
    padding: 8px 12px
    height: 40px
  button-secondary-hover:
    backgroundColor: '{colors.secondary-container}'
    textColor: '{colors.on-secondary-container}'
  card:
    backgroundColor: '{colors.surface-container-lowest}'
    rounded: '{rounded.xl}'
    padding: '{spacing.xl}'
    elevation: '{elevation.sm}'
  card-hover:
    backgroundColor: '{colors.surface-container-low}'
    elevation: '{elevation.md}'
  input-field:
    backgroundColor: '{colors.surface-bright}'
    textColor: '{colors.on-surface}'
    typography: '{typography.body-md}'
    rounded: '{rounded.md}'
    padding: '{spacing.sm}'
  input-field-focus:
    backgroundColor: '{colors.surface-bright}'
    textColor: '{colors.on-surface}'
  list-item:
    backgroundColor: transparent
    rounded: '{rounded.md}'
    padding: '{spacing.sm}'
  list-item-hover:
    backgroundColor: '{colors.surface-container-high}'
    textColor: '#111111'
  badge:
    backgroundColor: '{colors.primary-container}'
    textColor: '{colors.on-primary-container}'
    typography: '{typography.label-sm}'
    rounded: '{rounded.full}'
    padding: '{spacing.xs}'
  badge-tech:
    backgroundColor: '{colors.tertiary-container}'
    textColor: '{colors.on-tertiary-container}'
    typography: '{typography.label-sm}'
    rounded: '{rounded.full}'
    padding: '{spacing.xs}'
---

## Overview

MY Bharat is the Government of India's youth engagement platform, and this page sells the VBYLD 2027 online quiz as a first civic step. The system reads as institutional and patriotic rather than startup-driven: a deep navy (#081854) government header, a saffron-terracotta accent (#f15b43) reserved for action, and a warm off-white canvas (#fafafa) that keeps long-form information legible. The movement is best described as Civic Modernism — formal hierarchy, bold Poppins headlines and a restrained gradient-tinted card set that borrows from the national flag's palette without becoming decorative.

Voice is direct, aspirational and officially courteous. Headlines use imperative, two-part constructions split by colour, such as "BE A YOUNG LEADER. SHAPE VIKSIT BHARAT." Taglines are short triads ("Innovate. Inspire. Impact."). Example sentence: "Take your first step towards Viksit Bharat — the quiz closes on 10 January."

## Colors

Primary (#f15b43) is the signature action colour: it fills the Sign In and Register Now buttons in the header and the Participation CTA, and it marks the active state of nav affordances. Its deeper sibling #bc4717 (primary-container) is used for category tags such as LEADERSHIP and for hover states, so a hovered CTA deepens toward burnt orange rather than changing hue. Secondary (#081854) is the government navy used for the top utility bar, headline emphasis and body-level headings; it should never be used as a filled CTA. Tertiary (#1937b2) and #005696 supply the blue family for the Design for BHARAT card and informational chips, while green tags (TECH) and amber (STARTUP) act as category colours only.

Surfaces stay near-white: the page canvas is #fafafa, cards sit on #ffffff, and divide

## Typography

The system uses Poppins throughout, with Segoe UI and the system sans stack as fallbacks. The scale is measured: h1 display at 36px/800 with a 0.72px tracking increase for uppercase hero lines, h2 headline at 32px/700 with a 40px line-height, card titles around 20px/600, and body at 16px/400 on a 24px rhythm. Apply letter-spacing: 0.05em and weight 600 to category labels such as LEADERSHIP or TECH at 12px so they remain legible on tinted card headers. Reserve weight 800 for a single hero headline per screen; secondary headings should drop to 700 to keep the hierarchy calm.

## Layout

The layout is a fixed container of 1400px maximum (with 1180px and 920px used for narrower sections), centred with 16px gutters on mobile and 18px internal padding on desktop. Feature cards sit on a 4-column grid at desktop breakpoints, collapsing to a single column below 991px. Use the lg spacing token (14px) for intra-card rhythm and xl (16px) between cards; section separation relies on the 2xl (18px) step and on full-bleed background photography rather than hairline dividers. Whitespace is generous around the hero but compact inside cards, which keeps the grid scannable.

## Elevation & Depth

Depth is conveyed with restrained shadows rather than glass. The base card uses 0 8px 24px #0f172a0f, a barely visible cool-grey lift. On hover, the shadow shifts to 0 6px 14px #bc471747, a warm terracotta glow that echoes the primary colour, and category chips use the blue variant 0 6px 14px #1e4fa347 to differentiate informational from action surfaces. The sticky header adds shadow-lg from Tailwind for separation from scrolling content.

## Shapes

The shape language is Soft-Institutional: moderately rounded, never pill-shaped for primary actions. Buttons use 4px (rounded.sm) radius to read as firm and official. Input fields and list items use 8px (rounded.md). Feature cards use 18px (rounded.xl), the largest radius on the page, so the cards feel approachable against the square government chrome. Category badges and avatar circles use full pill or 50% radii.

## Components

### Action Elements
Primary buttons are filled #f15b43 with white 600-weight Poppins at 16px, 40px tall, padding 8px 12px and 4px radius. On hover, the fill transitions to #bc4717 over 200ms ease. Secondary actions use the navy #081854 fill with the same geometry. Do not place two filled buttons side by side; pair a filled primary with an outlined or ghost secondary.

### Containers & Surfaces
Feature cards are white with a 1px #e0e0e0 border, 18px radius and a 16px internal padding. The top 120px of each card carries a tinted gradient header with a 1px circular logo medallion (white, centred, subtle shadow). On hover, lift the card with the md shadow and translate Y by -2px over 250ms.

### Inputs & Interaction
Inputs are white on the #fafafa canvas with a 1px #bdbdbd border, 8px radius a

## Do's and Don'ts

**Do**
- Do use #f15b43 exclusively for primary calls to action and active states so users learn to read it as 'act here'.
- Do split hero headlines into two colour runs, navy for the first clause and primary orange for the imperative clause.
- Do keep card header gradients tinted and low-saturation so category colours read as hints, not backgrounds.
- Do use Poppins at 800 for one hero headline per screen and 700 for all section headings.

**Don't**
- Don't fill secondary navigation with #f15b43; reserve it for the single most important action on a view.
- Don't apply glassmorphism, heavy blurs or dark-mode gradients; the system is light, flat and institutional.
- Don't use more than one saturated category colour inside a single card header.
- Don't round primary buttons beyond 4px; the firm corner is part of the official voice.
