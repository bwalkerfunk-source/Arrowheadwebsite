# ReviewsListing Specification

## Overview
- **Target file:** `src/components/ReviewsListing.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** static

## DOM Structure
```
div (bg: white, full-width section)
  div.container (maxWidth: 1320px, padding: 0 20px)
    div (2-col flex/grid)
      div.left-col (~30%)
        h2 "Reviews"
        div (orange/green underline decoration below heading)
        p "See all of the Patewood Post Acute reviews..."
        a.btn-outline "VIEW ALL REVIEWS →"
      div.right-col (~70%)
        div.reviews-grid (2-column grid)
          div.review-card ×4 (Google icon + stars + name + text + business response)
```

## Computed Styles

### Section wrapper
- backgroundColor: rgb(255, 255, 255) — white
- padding: ~60-80px 0

### Left column
- width: ~30%

### h2 "Reviews"
- fontSize: ~40-48px
- fontWeight: 700
- color: rgb(49, 59, 30)
- marginBottom: ~4px

### Underline decoration below "Reviews"
- width: ~60px
- height: ~3-4px
- backgroundColor: rgb(135, 167, 78) — light green accent OR orange (from screenshot it looked orange-ish, may be #e8632a or similar)
- Note: The underline appeared orange in screenshot — needs verification. Use rgb(135, 167, 78) as fallback.

### Left body text
- fontSize: 18px
- color: rgb(49, 59, 30)
- lineHeight: 26px
- marginBottom: ~24px

### "VIEW ALL REVIEWS →" button
- This button has OUTLINE style (not filled):
- backgroundColor: transparent
- color: rgb(49, 59, 30)
- border: 2px solid rgb(49, 59, 30)
- padding: 10px 24px
- borderRadius: 57px
- fontSize: 18px
- fontWeight: 700
- textTransform: uppercase

### Review cards (right col, 2-col grid)
- backgroundColor: rgb(255, 255, 255) — white, inside white section → likely have border or shadow
- border: 1px solid rgb(230, 230, 230) or similar light border
- padding: ~24-30px
- marginBottom: ~16px

### Google icon in review card
- width: ~32-40px
- height: ~32-40px

### Star rating
- 1-5 stars, filled/empty
- Yellow/gold stars

### Reviewer name
- fontWeight: 700
- fontSize: 18px

### Review text
- fontSize: 16-18px
- lineHeight: 24-26px

### Business Response section
- backgroundColor: rgb(242, 245, 237) — light bg
- padding: ~12px 16px
- fontSize: ~14-16px (smaller)
- label "BUSINESS RESPONSE" in uppercase small text
- response text below

## States & Behaviors
- Static — no hover effects on cards beyond outline button hover
- Button hover: bg fills dark green, text turns white

## Reviews Content (from page)

### Card 1 — Paul Beaumont (1 star)
"I'm a patient. I've had direct experience. I'm here for rehab and had 90 minutes of exposure to PT and OT in over one week. Nursing staff not much better. Several examples of medication requested taking several hours."
Business Response: "We appreciate your honest feedback, as we are always looking for ways to improve. Thanks for bringing this matter to our attention. I have shared this with our management team. We would like to g..."

### Card 2 — Joyce Willis-Pautz (1 star)
"When my father was there, they wanted to DC him on a Friday although the place he was going to could not accept him til Monday. At their insistence we paid out of pocket for the weekend stay and then later learned that Medicare did cover his room and board for that time. Despite numerous calls to the..."
Business Response: "Hello there, thank you; we appreciate your feedback!"

### Card 3 — Laquisa Boyd (4 stars)
"Great facility and the staff was amazing!"
Business Response: (has response)

### Card 4 — Charles Reynolds (4 stars)
"As a pastor, I have visited many facilities. My assessment of Patewood differs from some previous reviews I have read. The staff were extremely friendly..."
Business Response: (has response)

## Assets
- Google review icon: `public/images/review-module-icon-google.png`

## Responsive Behavior
- **Desktop (1440px):** 2-col left/right layout, right has 2-col review grid
- **Mobile (390px):** All stacks to 1 column
- **Breakpoint:** ~768px
