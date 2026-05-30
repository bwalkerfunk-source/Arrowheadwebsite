# VideoTour Specification

## Overview
- **Target file:** `src/components/VideoTour.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** static (video plays on click inside iframe)

## DOM Structure
```
div.wp-block-group (outer, has background-image: lobby photo, height: 651px, padding: 80px 20px)
  div.wp-block-group.has-light-bg-background-color (inner card, bg: #f2f5ed, max-width ~700px, centered)
    h2 "Take a Video Tour of Patewood Post Acute"
    iframe (560×300px, video embed)
```

## Computed Styles

### Outer container
- backgroundImage: url('public/images/patewood-lobby-1800.jpg')
- backgroundSize: cover
- backgroundPosition: center
- height: 651.008px
- padding: 80px 20px
- display: flex (or uses WP constrained layout to center child)
- justifyContent: center / alignItems: center

### Inner card (.has-light-bg-background-color)
- backgroundColor: rgb(242, 245, 237) — #f2f5ed
- padding: ~40px (has-global-padding WP class)
- maxWidth: ~700px (constrained layout)
- width: 100%

### h2 title
- fontSize: ~32-36px (WP heading default)
- fontWeight: 700
- color: rgb(49, 59, 30)
- textAlign: center
- marginBottom: ~24px

### iframe
- width: 560px
- height: 300px
- display: block
- margin: 0 auto

## States & Behaviors
- Static — video only plays when user clicks play in iframe
- No entrance animation

## Assets
- Background image: `public/images/patewood-lobby-1800.jpg`
- Video: embedded iframe — use placeholder with play button in clone (no backend needed)
  - Render as a static thumbnail or YouTube-style embed placeholder

## Text Content (verbatim)
- Title: "Take a Video Tour of Patewood Post Acute"

## Responsive Behavior
- **Desktop (1440px):** Centered card ~700px wide with bg image sides showing
- **Mobile (390px):** Card full-width, iframe shrinks to fit, bg image still behind
- **Breakpoint:** ~768px
