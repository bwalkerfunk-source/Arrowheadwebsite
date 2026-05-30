# SendGreeting Specification

## Overview
- **Target file:** `src/components/SendGreeting.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** static

## DOM Structure
```
div.media-text-with-list.breakpoint-mobile (bg: white)
  div.container (maxWidth: 1320px, padding: 0 20px)
    div (2-col: text left ~50%, image right ~50%)
      div.text-column
        h2 "Send a Greeting!"
        p "Ecards are a simple and thoughtful way..."
        a.btn "SEND GREETING →"
      div.image-column
        img (two women smiling with greeting card)
```

## Computed Styles

### Section wrapper
- backgroundColor: rgb(255, 255, 255) — white
- padding: ~60-80px 0

### Container
- maxWidth: 1320px
- padding: 0 20px
- display: grid or flex, 2 columns ~50/50
- alignItems: center
- gap: ~40-60px

### h2 heading
- fontSize: ~36-40px
- fontWeight: 700
- color: rgb(49, 59, 30)
- marginBottom: ~16px

### Body text
- fontSize: 18px
- fontWeight: 400
- color: rgb(49, 59, 30)
- lineHeight: 26px
- marginBottom: ~24px

### "SEND GREETING →" button
- backgroundColor: rgb(49, 59, 30)
- color: rgb(255, 255, 255)
- padding: 12px 47px 12px 24px
- borderRadius: 57px
- fontSize: 18px
- fontWeight: 700
- textTransform: uppercase

### Image
- width: 100%
- height: ~450px
- objectFit: cover
- borderRadius: 0 (square)

## States & Behaviors
- Static
- Button hover: opacity-90

## Assets
- Photo: `public/images/greeting-card-4.jpg` (two Asian women, one hugging other who holds greeting card)

## Text Content (verbatim)
- H2: "Send a Greeting!"
- Body: "Ecards are a simple and thoughtful way to let your loved one(s) know you are thinking of them. Choose from our growing collection of Ecard designs, personalize it with a greeting, email it to us, and we will hand-deliver it to the patient of your choice."
- Button: "SEND GREETING →"

## Responsive Behavior
- **Desktop (1440px):** 2-column: text left, large photo right
- **Mobile (390px):** 1-column stack, text top, photo below (or hidden)
- **Breakpoint:** ~768px
