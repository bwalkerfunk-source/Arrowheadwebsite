# Footer Specification

## Overview
- **Target file:** `src/components/Footer.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** static

## DOM Structure
```
div.site-footer.large-footer.footer-logos (bg: #313b1e dark green)
  div (top row: logos — AHCA + Medicare Certified)
    img (AHCA Proud Member logo)
    img (Medicare Certified 4-Star logo)
  div (bottom row: 3+ columns)
    div.col-contact
      h3 "Contact Us"
      p "Patewood Post Acute"
      p "2 Griffith Road"
      p "Greenville, SC 29607"
      p "Front Desk: (864) 990-1918"
      p "Admissions: (864) 990-1918"
      p "Admissions Fax: (864) 214-2438"
    div.col-information
      h3 "Information"
      a "About Us"
      a "Photos"
      a "Careers"
      a "Contact Us"
    div.col-company
      h3 "Company"
      a "Employees"
      a "Notice of Privacy Practices"
      a "Privacy Policy"
      a "Terms & Conditions"
    div.col-connect
      h3 "Connect with us!"
      a "🔵 Facebook"
      a "🔴 Review us on Google"
```

## Computed Styles

### Footer wrapper (.site-footer)
- backgroundColor: rgb(49, 59, 30) — #313b1e
- color: rgb(255, 255, 255)
- padding: ~60-80px 0
- width: 100%

### Top logos row
- display: flex
- justifyContent: center
- alignItems: center
- gap: ~60-80px
- padding: ~40px 0
- marginBottom: ~40px (or border-bottom)

### AHCA logo
- width: ~150px
- filter: brightness(0) invert(1) or original white version

### Medicare Certified badge
- width: ~120px

### Bottom columns
- display: flex or grid
- gap: ~40-60px
- maxWidth: 1320px
- margin: 0 auto
- padding: 0 20px

### Column headings (h3)
- fontSize: 18px
- fontWeight: 700
- color: rgb(255, 255, 255)
- marginBottom: ~12px
- textTransform: none

### Footer links
- color: rgb(255, 255, 255)
- fontSize: 18px
- fontWeight: 400
- textDecoration: none
- display: block
- marginBottom: ~8px
- hover: opacity-70 or underline

### Contact text
- color: rgb(255, 255, 255)
- fontSize: 18px
- lineHeight: 26px

### Social icons (Facebook, Google)
- Color icons (Facebook blue circle, Google colored G)
- Displayed inline with icon + text

## States & Behaviors
- Static
- Link hover: opacity change or underline appears

## Assets
- AHCA logo: hosted at `public/images/ahca-logo.png` (white version on dark bg)
- Medicare Certified badge: `public/images/medicare-certified-badge.png`

## Text Content (verbatim)
**Contact Us:**
- "Patewood Post Acute"
- "2 Griffith Road"
- "Greenville, SC 29607"
- "Front Desk: (864) 990-1918"
- "Admissions: (864) 990-1918"
- "Admissions Fax: (864) 214-2438"

**Information:**
- "About Us", "Photos", "Careers", "Contact Us"

**Company:**
- "Employees", "Notice of Privacy Practices", "Privacy Policy", "Terms & Conditions"

**Connect with us!:**
- "Facebook" (Facebook icon)
- "Review us on Google" (Google icon)

## Responsive Behavior
- **Desktop (1440px):** Full multi-column layout
- **Mobile (390px):** Logos stack, columns stack to 1-col
- **Breakpoint:** ~768px
