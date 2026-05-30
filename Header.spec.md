# Header Specification

## Overview
- **Target file:** `src/components/Header.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** static + click (nav dropdowns)

## DOM Structure
```
header.wp-block-template-part (height: 95.5px, position: relative, z-index: 11, transparent bg)
  div (logo + nav row, white bg)
    a.custom-logo-link (logo link)
      img.custom-logo (300×110 logo)
    nav.wp-block-navigation (flex, gap: 7px, items-end/right justified)
      ul
        li > a "About Us" ▾ (dropdown)
          ul (dropdown)
            li > a "About Us"
            li > a "New Patient FAQs"
            li > a "Blog"
        li > a "Photos"
        li > a "Careers"
        li > a "Contact Us" ▾ (dropdown)
          ul (dropdown)
            li > a "Map and Directions"
            li > a "Send a Greeting"
            li > a "Online Bill Pay"
        li > a "📍 Directions" (with pin icon)
        li > a "📞 (864) 990-1918" (with phone icon)
```

## Computed Styles

### Header wrapper
- position: relative
- height: 95.5px
- zIndex: 11
- backgroundColor: rgba(0,0,0,0) — transparent, white comes from inner

### Inner row (logo + nav)
- display: flex
- justifyContent: space-between
- alignItems: center
- backgroundColor: rgb(255, 255, 255) — white
- padding: 0 20px (or similar)
- maxWidth: 100% full-width

### Logo image
- width: ~150px (rendered, original 300×110)
- height: auto

### Nav links
- color: rgb(49, 59, 30) — dark green
- fontSize: 18px
- fontWeight: 600 (semibold)
- textDecoration: none
- gap between items: 7px

### Nav items with icons
- "Directions" has a map pin (📍 or SVG icon) before text
- Phone number has phone icon (📞 or SVG icon) before text

## States & Behaviors

### Dropdown (About Us, Contact Us)
- **Trigger:** click on parent nav item
- **State A:** dropdown hidden (display: none)
- **State B:** dropdown visible, positioned below
- **Implementation:** CSS class toggle or WordPress nav default behavior
- Clone with simple hover/click state using useState

### Hover states on nav links
- Color likely slightly changes (opacity or shade) — implement with standard hover:opacity-80

## Assets
- Logo: `public/images/patewood-logo.png`
- No other images

## Text Content
- "About Us" (with dropdown)
- "Photos"
- "Careers"
- "Contact Us" (with dropdown)
- "Directions" (with location pin icon)
- "(864) 990-1918" (with phone icon)

## Responsive Behavior
- **Desktop (1440px):** Full horizontal nav bar, logo left, links right
- **Mobile (390px):** Hamburger menu expected (WordPress responsive nav), logo centered or left
- **Breakpoint:** ~768px nav collapses
