# MedicareRatings Specification

## Overview
- **Target file:** `src/components/MedicareRatings.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** static

## DOM Structure
```
div.content-group-block.content-group-block--align-left (bg: white, full-width)
  div.container (maxWidth: 1320px, padding: 0 20px)
    div (2-column flex: text left ~40%, images right ~60%)
      div.text-column
        h2 "Proud Recipient of High Ratings from Medicare"
        p "We are proud to announce..."
        a.btn "LEARN MORE AT MEDICARE.GOV →"
      div.images-column
        img (4-star badge, ~300px)
        img (5-star badge, ~300px)
```

## Computed Styles

### Section wrapper
- backgroundColor: rgb(255, 255, 255) — white
- padding: ~60-80px 0

### Container
- maxWidth: 1320px
- padding: 0 20px
- display: flex or grid (2 columns)
- alignItems: center
- gap: ~40px

### h2 heading
- fontSize: ~36-40px
- fontWeight: 700
- color: rgb(49, 59, 30)
- lineHeight: 1.1
- marginBottom: ~20px

### Body text paragraph
- fontSize: 18px
- fontWeight: 400
- color: rgb(49, 59, 30)
- lineHeight: 26px
- marginBottom: ~24px

### Button "LEARN MORE AT MEDICARE.GOV →"
- Same style as hero CTA:
- backgroundColor: rgb(49, 59, 30)
- color: rgb(255, 255, 255)
- padding: 12px 47px 12px 24px
- borderRadius: 57px
- fontSize: 18px
- fontWeight: 700
- textTransform: uppercase
- display: inline-flex, alignItems: center

### Badge images
- width: ~280-300px each
- displayed side by side
- no border/shadow

## States & Behaviors
- Static section, no hover on badges
- Button hover: opacity-90

## Assets
- 4-star badge: `public/images/CMS-2026-4-star-overall-ratings.png`
- 5-star badge: `public/images/CMS-2026-5-star-QM-ratings.png`

## Text Content (verbatim)
- H2: "Proud Recipient of High Ratings from Medicare"
- Body: "We are proud to announce that we've been recognized by the Centers for Medicaid and Medicare Services (CMS) as a Four-Star Overall and Five-Star Quality Measures facility. Nursing homes are rated from 1-5 stars based on health inspections, staffing, and quality measures. According to CMS, a rating of five stars means that quality is 'much above average.'"
- Button: "LEARN MORE AT MEDICARE.GOV →"

## Responsive Behavior
- **Desktop (1440px):** 2-column: text left, badges right side-by-side
- **Mobile (390px):** Stacks to 1-column, badges stack or remain side-by-side below text
- **Breakpoint:** ~768px
