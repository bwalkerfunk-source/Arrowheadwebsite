# HeroBanner Specification

## Overview
- **Target file:** `src/components/HeroBanner.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** static

## DOM Structure
```
div.hero-banner-section (700px height, bg: #f2f5ed)
  div.hero-banner-inner (position: relative, 700px)
    div.image-wrap (position: absolute, 0 0 0 0, fills right ~60%)
      img.desktop-bg-image (building exterior photo, 1440×480, object-fit cover)
    div.container (maxWidth: 1320px, padding: 0 20px)
      div.content-wrap (maxWidth: 36%, ~460px, flex column)
        div.content-wrap__inner
          h2.section-sub-heading "PATEWOOD POST ACUTE"
          h1.section-heading "Skilled Nursing & Rehabilitation Care in Greenville"
          p "We're more than a skilled nursing home..."
          a.btn "GET IN TOUCH →"
```

## Computed Styles (exact from getComputedStyle)

### .hero-banner-section
- backgroundColor: rgb(242, 245, 237) — #f2f5ed
- height: 700px
- display: block
- position: static
- width: 1440px

### .hero-banner-inner
- position: relative
- height: 700px
- width: 1440px

### .image-wrap
- position: absolute
- right: 0, top: 0, bottom: 0
- width: ~60% of container (the photo fills right portion, left fades into bg)
- The image fades left edge into the section bg (#f2f5ed) via gradient or object-position

### .container
- maxWidth: 1320px
- padding: 0 20px
- display: block
- position: relative (above absolute image)

### .content-wrap
- maxWidth: 36% (460.797px)
- display: flex
- flexDirection: column
- position: relative
- paddingTop: ~80-100px (vertically centered in 700px)

### h2.section-sub-heading (eyebrow)
- fontSize: 18px
- fontWeight: 700
- color: rgb(49, 59, 30)
- textTransform: uppercase
- letterSpacing: normal
- marginBottom: ~8px

### h1.section-heading
- fontSize: 50px
- fontWeight: 700
- color: rgb(49, 59, 30)
- lineHeight: 50px (1:1)
- marginBottom: ~16px

### p (body text)
- fontSize: 18px
- fontWeight: 400
- color: rgb(49, 59, 30)
- lineHeight: 26.01px
- marginBottom: ~24px

### a.btn "GET IN TOUCH →"
- backgroundColor: rgb(49, 59, 30)
- color: rgb(255, 255, 255)
- padding: 12px 47px 12px 24px
- borderRadius: 57px
- fontSize: 18px
- fontWeight: 700
- textTransform: uppercase
- letterSpacing: normal
- display: inline-flex
- alignItems: center
- gap: ~8px (arrow is inline text or icon)

## States & Behaviors
- Static — no scroll animation, no hover on section
- Button hover: slightly lighter bg (implement hover:opacity-90)

## Assets
- Hero building photo: `public/images/patewood-front-1800.jpg`
  - Original: 1440×480, displayed at 700px height via object-fit cover
  - The image sits on the RIGHT side and the left edge dissolves into #f2f5ed
  - Implementation: use a gradient overlay on left edge of image (linear-gradient from #f2f5ed to transparent)

## Text Content (verbatim)
- Eyebrow: "PATEWOOD POST ACUTE"
- H1: "Skilled Nursing & Rehabilitation Care in Greenville"
- Body: "We're more than a skilled nursing home. Our experienced team delivers skilled nursing and rehabilitation care for those in **Greenville, South Carolina**, providing a safe, welcoming environment with the comforts of home."
  - "Greenville, South Carolina" is bold
- Button: "GET IN TOUCH →"

## Responsive Behavior
- **Desktop (1440px):** 36% content left, 64% photo right, 700px height
- **Mobile (390px):** content-wrap becomes full-width, photo either hidden or stacked below
- **Breakpoint:** ~768px
