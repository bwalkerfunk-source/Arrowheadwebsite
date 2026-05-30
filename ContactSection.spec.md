# ContactSection Specification

## Overview
- **Target file:** `src/components/ContactSection.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** static (form is static UI, no real submission)

## DOM Structure
```
div (bg: #f2f5ed, full-width)
  div.container (maxWidth: 1320px, padding: 0 20px)
    div (2-col: ~50% left, ~50% right)
      div.left-col
        h2 "Contact Us"
        div (2-col sub-grid for contact details)
          div
            p.label "Front Desk Phone"
            p "(864) 990-1918"
            p.label "24/7 Admission Support"
            p "Tel: (864) 990-1918"
            p "Fax: (864) 214-2438"
          div
            p.label "Office Hours"
            p "Monday – Friday: 8:00am – 5:00pm"
            p.label "Street Address"
            p "2 Griffith Road"
            p "Greenville, SC 29607"
        a.btn "VIEW MAP AND DIRECTIONS →"
        p.small "SUPPORTED BY PACS | PACS.COM"
      div.right-col
        h2 "Get In Touch"
        p "Fields marked with an * are required"
        form
          label "Full Name *"
          input[type=text] placeholder="Jane"
          label "Phone Number *"
          input[type=tel] placeholder="(000)-000-0000"
          label "Message *"
          textarea placeholder="Enter text here"
          button[type=submit] "SUBMIT →"
```

## Computed Styles

### Section wrapper
- backgroundColor: rgb(242, 245, 237) — #f2f5ed
- padding: ~80px 0

### Container
- maxWidth: 1320px
- padding: 0 20px
- display: grid or flex, 2 columns
- gap: ~80px
- alignItems: start

### h2 "Contact Us" / "Get In Touch"
- fontSize: ~36-40px
- fontWeight: 700
- color: rgb(49, 59, 30)
- marginBottom: ~24px

### Contact labels (bold)
- fontWeight: 700
- fontSize: 18px
- color: rgb(49, 59, 30)
- marginBottom: ~4px

### Contact values
- fontSize: 18px
- fontWeight: 400
- color: rgb(49, 59, 30)

### "VIEW MAP AND DIRECTIONS →" button
- Same filled dark green button style
- backgroundColor: rgb(49, 59, 30)
- color: white
- padding: 12px 47px 12px 24px
- borderRadius: 57px
- fontSize: 18px, fontWeight: 700, uppercase

### "SUPPORTED BY PACS | PACS.COM"
- fontSize: ~14px
- fontWeight: 700
- textTransform: uppercase
- color: rgb(49, 59, 30)
- marginTop: ~24px

### Form fields
- display: block (labels above inputs)
- label: fontWeight: 700, fontSize: 18px, color: rgb(49, 59, 30), marginBottom: 4px
- input: width: 100%, border: 1px solid #ccc, borderRadius: 4px, padding: 12px, fontSize: 18px
- textarea: width: 100%, height: ~200px, border: 1px solid #ccc, borderRadius: 4px, padding: 12px
- required star (*): color: red (rgb(255, 0, 0) or similar)

### Submit button
- Same dark green filled button style
- "SUBMIT →"

## States & Behaviors
- Static form (no real submission in clone)
- Button hover: opacity-90

## Text Content (verbatim)
**Left column:**
- H2: "Contact Us"
- "Front Desk Phone" / "(864) 990-1918"
- "24/7 Admission Support" / "Tel: (864) 990-1918" / "Fax: (864) 214-2438"
- "Office Hours" / "Monday – Friday: 8:00am – 5:00pm"
- "Street Address" / "2 Griffith Road" / "Greenville, SC 29607"
- Button: "VIEW MAP AND DIRECTIONS →"
- "SUPPORTED BY PACS | PACS.COM"

**Right column:**
- H2: "Get In Touch"
- "Fields marked with an * are required"
- Label: "Full Name *", placeholder: "Jane"
- Label: "Phone Number *", placeholder: "(000)-000-0000"
- Label: "Message *", placeholder: "Enter text here"
- Button: "SUBMIT →"

## Responsive Behavior
- **Desktop (1440px):** 2-column side by side
- **Mobile (390px):** 1-column stack, contact info top, form below
- **Breakpoint:** ~768px
