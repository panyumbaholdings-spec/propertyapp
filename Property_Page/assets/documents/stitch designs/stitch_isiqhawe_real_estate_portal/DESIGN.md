---
name: Sovereign Institutional Aesthetic
colors:
  surface: '#f9f9ff'
  surface-dim: '#d3daef'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f3ff'
  surface-container: '#e9edff'
  surface-container-high: '#e1e8fd'
  surface-container-highest: '#dce2f7'
  on-surface: '#141b2b'
  on-surface-variant: '#45464e'
  inverse-surface: '#293040'
  inverse-on-surface: '#edf0ff'
  outline: '#75777f'
  outline-variant: '#c5c6cf'
  surface-tint: '#4f5e82'
  primary: '#00030f'
  on-primary: '#ffffff'
  primary-container: '#0b1c3d'
  on-primary-container: '#7685ab'
  inverse-primary: '#b7c6f0'
  secondary: '#735c00'
  on-secondary: '#ffffff'
  secondary-container: '#fed65b'
  on-secondary-container: '#745c00'
  tertiary: '#020405'
  on-tertiary: '#ffffff'
  tertiary-container: '#1a1e20'
  on-tertiary-container: '#838688'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d9e2ff'
  primary-fixed-dim: '#b7c6f0'
  on-primary-fixed: '#091a3b'
  on-primary-fixed-variant: '#374669'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#e0e3e6'
  tertiary-fixed-dim: '#c4c7ca'
  on-tertiary-fixed: '#191c1e'
  on-tertiary-fixed-variant: '#44474a'
  background: '#f9f9ff'
  on-background: '#141b2b'
  surface-variant: '#dce2f7'
  accent-gradient: 'linear-gradient(135deg, #d4af37 0%, #f6d365 100%)'
  surface-glass: rgba(11, 28, 61, 0.95)
  text-muted: '#6b7280'
  border-subtle: '#e5e7eb'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1280px
  section-padding-v: 100px
  section-padding-h: 8%
  gutter: 24px
  stack-gap-lg: 48px
  stack-gap-md: 24px
  stack-gap-sm: 12px
---

## Brand & Style

The visual identity of the design system is anchored in the concepts of **Stability, Growth, and Heritage**. Designed for a diversified investment enterprise, the aesthetic balances the gravitas of a traditional financial institution with the agility of a modern technology-driven firm.

The design style is **Modern Corporate with Glassmorphic accents**. This approach utilizes heavy whitespace and precise geometry to signal professionalism, while employing translucent layers and subtle blurs to evoke a "premium" digital experience. The interface should feel expensive but efficient, avoiding unnecessary ornamentation in favor of structural clarity and high-production-value finishes.

**Target Emotional Response:**
- **Trust:** Established through the deep navy foundation.
- **Excellence:** Signaled by the metallic gold precision.
- **Clarity:** Driven by a rigorous typographic scale and generous margins.

## Colors

The palette is high-contrast and authoritative. 

- **Primary (Midnight Navy):** Used for structural foundations, headers, and primary branding to establish a sense of permanence and depth.
- **Secondary (Sovereign Gold):** Reserved for high-value interactions, success states, and primary calls to action. It acts as the "light" within the dark navy environments.
- **Tertiary (Cloud Gray):** Provides a soft alternative to pure white for large background areas, reducing eye strain and increasing the perceived quality of the interface.
- **Neutral (Obsidian):** Used for high-contrast text and deep shadows to ensure accessibility and legibility.

The **Accent Gradient** should be used sparingly for high-impact sections like lead generation or "Hero" banners to inject energy into the otherwise sober palette.

## Typography

This design system utilizes a dual-font strategy to balance character with utility. 

**Plus Jakarta Sans** is used for all headlines and display text. Its geometric yet soft construction offers a contemporary feel that mirrors the "premium" objective. It should be set with tighter letter-spacing at larger sizes to maintain a cohesive, "locked-in" look.

**Inter** is the workhorse for all body copy, inputs, and labels. Its neutral, systematic design ensures that complex investment data and legal text remain perfectly legible across all devices.

**Hierarchy Rules:**
- Use `display-lg` exclusively for Hero sections.
- `label-sm` should always be used with the defined uppercase transformation and increased letter spacing to serve as category headers or overlines.
- Maintain a minimum 1.6 line-height for body text to support the "generous whitespace" brand pillar.

## Layout & Spacing

The layout philosophy follows a **Fixed Grid** model within a flexible viewport. Content is housed within a 1280px central container to ensure a controlled reading experience on ultra-wide displays, maintaining the "sophisticated" editorial feel.

**Grid Specs:**
- **Desktop:** 12-column grid with 24px gutters.
- **Margins:** 8% horizontal margins provide significant "breathing room," pushing the content into a prestigious center-stage position.
- **Vertical Rhythm:** Sections are separated by a mandatory 100px of vertical padding to prevent the diversified service offerings from feeling cluttered.

**Mobile Adaptation:**
- At the 768px breakpoint, margins reduce to 20px and the 12-column grid collapses into a single-column stack. 
- Section padding scales down to 60px to maintain momentum while scrolling.

## Elevation & Depth

Visual hierarchy is established through a mix of **Tonal Layers** and **Ambient Shadows**. 

1.  **Level 0 (Base):** The Tertiary (#f5f7fa) background provides a soft, matte foundation.
2.  **Level 1 (Cards):** Surfaces use pure white with a "Large/Diffuse" shadow: `0px 12px 32px rgba(11, 28, 61, 0.08)`. This soft lift creates a physical presence without the harshness of traditional borders.
3.  **Level 2 (Interaction):** On hover, cards transition to a more pronounced shadow: `0px 20px 48px rgba(11, 28, 61, 0.12)` and a subtle `-8px` Y-axis translation.
4.  **Glassmorphism:** Navigation bars and sticky elements use the `surface-glass` token with a `backdrop-filter: blur(12px)`. This maintains context of the content behind while creating a "high-tech" premium layer.

Avoid using heavy borders. Depth should feel like it is created by light and shadow, not lines.

## Shapes

The design system employs a **Rounded** shape language to soften the institutional navy and make the brand feel "accessible."

- **Standard Elements (Buttons, Inputs):** Use a 0.5rem (8px) radius to maintain a professional, clickable feel.
- **Container Elements (Cards, Feature Boxes):** Use a 1rem (16px) to 1.5rem (24px) radius. This larger radius is essential for the "High-end Real Estate" look, as it mirrors contemporary architectural curves.
- **Icons:** Should be housed in circular or heavily rounded containers to contrast with the sharp lines of typography.

## Components

### Buttons
- **Primary:** Solid `secondary_color_hex` (Gold) with `neutral_color_hex` text. No border. High-gloss finish.
- **Secondary:** Transparent background with a 2px `primary_color_hex` border. 
- **Interaction:** All buttons must have a `0.3s ease` transition on background-color and a subtle `translateY(-2px)` on hover.

### Property Cards
- **Design:** Full-bleed image at the top, followed by a content area with 24px padding.
- **Typography:** Headline-sm for the title, Body-md for the description.
- **Footer:** Use `label-sm` for property specs (e.g., "3 BED • 2 BATH") in muted text.

### Input Fields
- **Style:** Minimalist. 1px border using `border-subtle`. 
- **Focus State:** Border changes to `secondary_color_hex` (Gold) with a subtle outer glow. 

### Chips/Tags
- **Style:** Small, pill-shaped backgrounds using 10% opacity of the Navy or Gold color to indicate categories without overwhelming the hierarchy.

### Lists
- Use custom iconography (e.g., gold-checkmarks or geometric chevrons) rather than standard bullets to maintain the bespoke enterprise feel.