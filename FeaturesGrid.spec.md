# FeaturesGrid Specification

## Overview
- **Target file:** `src/components/FeaturesGrid.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** static

## DOM Structure
```
div.iconic-text.iconic-text-layout-2.grid-column-4.breakpoint-mobile.has-button (bg: #f2f5ed)
  div.container (maxWidth: 1320px, padding: 0 20px)
    div.iconic-text__grid (display: grid, 4 columns, gap)
      div.iconic-text__item ×4
        div
          img (facility photo, ~300×200)
          h3 "Convenient Location"
          p "We are conveniently located..."
      div.has-button (centered CTA)
        a.btn "VIEW PHOTOS →"
```

## Computed Styles

### Section wrapper
- backgroundColor: rgb(242, 245, 237) — #f2f5ed
- padding: ~60-80px 0

### Grid container
- display: grid
- gridTemplateColumns: repeat(4, 1fr)
- gap: ~20-24px
- marginBottom: ~40px

### Each .iconic-text__item
- display: flex
- flexDirection: column
- textAlign: center

### Feature image
- width: 100%
- height: ~220px (aspect ratio ~3:2)
- objectFit: cover
- marginBottom: ~16px

### Feature title (h3)
- fontSize: 22px (estimate — WP h3 default with Source Sans Pro)
- fontWeight: 700
- color: rgb(49, 59, 30)
- textAlign: center
- marginBottom: ~12px

### Feature description (p)
- fontSize: 18px
- fontWeight: 400
- color: rgb(49, 59, 30)
- lineHeight: 26px
- textAlign: center

### "VIEW PHOTOS →" button
- Same style as other CTAs
- backgroundColor: rgb(49, 59, 30)
- color: rgb(255, 255, 255)
- padding: 12px 47px 12px 24px
- borderRadius: 57px
- fontSize: 18px
- fontWeight: 700
- textTransform: uppercase
- display: block at section level, centered with margin: auto

## States & Behaviors
- Static — no hover on cards
- Button hover: opacity-90

## 4 Features Content

### Feature 1 — Convenient Location
- Image: `public/images/patewood-1200x800-4.jpg` (bedroom photo)
- Title: "Convenient Location"
- Text: "We are conveniently located next to SpareTime Entertainment Center. We are also within a mile of Patewood Hospital and St. Francis Eastside hospital."

### Feature 2 — 24/7 Nursing Care
- Image: `public/images/patewood-1200x800-12.jpg` (nurse with laptop)
- Title: "24/7 Nursing Care"
- Text: "At Patewood Post Acute, we believe in patient-centered care. That's why we ensure licensed nurses are available 24 hours a day, seven days a week."

### Feature 3 — Expansive Rehab Gym
- Image: `public/images/patewood-300x200-1.jpg` (rehab gym)
- Title: "Expansive Rehab Gym"
- Text: "Your successful recovery and quick return home begins in our expansive, state-of-the-art rehab gym under the guidance of licensed experts."

### Feature 4 — Spacious Common Areas & Courtyards
- Image: `public/images/patewood-300x200-21.jpg` (fireplace lounge)
- Title: "Spacious Common Areas & Courtyards"
- Text: "Patients and family enjoy visiting and resting in our beautiful courtyards and lobby."

## Assets
- 4 feature photos (see above)

## Responsive Behavior
- **Desktop (1440px):** 4-column grid
- **Mobile (390px):** 1-column stack (`.breakpoint-mobile` class present)
- **Breakpoint:** ~768px → 2-col, ~480px → 1-col
