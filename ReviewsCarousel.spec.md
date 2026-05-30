# ReviewsCarousel Specification

## Overview
- **Target file:** `src/components/ReviewsCarousel.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** click-driven (carousel prev/next arrows)

## DOM Structure
```
div.wp-block-pacs-reviews.hero-banner-content
  div.reviews-slider.slick-initialized.slick-slider
    div.slick-list
      div.slick-track
        div.review-card.slider-item (×N, with .slick-cloned duplicates)
          div.review-card-content
            div.review-card-top
              div.review-platform (Google icon)
              div.review-stars (5 filled stars)
              div.reviewer-name "Rita C."
            p.review-text "The staff seems helpful..."
    button.slick-prev (←)
    button.slick-next (→)
```

## Computed Styles

### Section wrapper
- backgroundColor: rgb(255, 255, 255) — white background between hero and video sections
- padding: ~40px 0

### .review-card
- backgroundColor: rgb(242, 245, 237) — #f2f5ed
- color: rgb(49, 59, 30)
- padding: 30px
- borderRadius: 0 (square corners)
- fontSize: 18px
- fontWeight: 400
- width: ~33.3% of container (3 visible at once)

### .review-card-top
- display: flex (or flex-wrap)
- alignItems: center
- gap: ~8px
- marginBottom: ~12px

### Google icon (.review-platform img)
- width: 62px
- height: 62px

### Reviewer name
- fontWeight: 700
- fontSize: 18px
- color: rgb(49, 59, 30)

### Stars
- 5 star icons (filled gold/yellow)
- rendered as star characters or SVG/image

### Review text
- fontSize: 18px
- fontWeight: 400
- lineHeight: 26px
- color: rgb(49, 59, 30)

### Arrow buttons (.slick-prev, .slick-next)
- backgroundColor: rgb(49, 59, 30) — dark green circles
- color: rgb(255, 255, 255)
- borderRadius: 50%
- width: ~40px, height: ~40px
- position: absolute, vertically centered

## States & Behaviors

### Carousel
- **Interaction model:** CLICK-DRIVEN — click left/right arrows
- **Visible:** 3 cards at a time
- **Implementation:** Use React state + CSS transform/scroll, or embed a simple carousel
- Do NOT use Slick.js — implement with Embla or simple CSS scroll snap

### Arrow hover
- slightly lighter bg on hover

## Per-State Reviews (3 slides visible from initial screenshots)

### Slide 1 — Rita C. (5 stars)
"The staff seems helpful. I understand everyone is short staff which limits their ability to get to patients once they ring for help. Thanks to each one for the care they give our loved ones while they are recuperating and away from their loved ones."

### Slide 2 — Alexandra W. (5 stars)
"I would like to brag on one of your wound care nurses by the name of Summer. My mother was over there for about a month and she was a godsend to my family. I would just like to thank Summer for all of..."

### Slide 3 — Fran A. (5 stars)
"It was my first visit to Patewood Post Acute Care to visit a friend. My first opinion of mine it was clean, the staff was friendly, and my friend seemed I guess about as happy as somebody in her position can be. She said the food was pretty good there too."

### Slide 4 — C.D. (5 stars)
"I was involved in a pretty bad car accident. From nursing care to physical and occupational therapy, I learned everything I needed to be able to come home with minimal help. Can't thank them enough."

## Assets
- Google icon: `public/images/google.png` (62×62)

## Responsive Behavior
- **Desktop (1440px):** 3 cards visible simultaneously
- **Mobile (390px):** 1 card visible, arrows still present
- **Breakpoint:** ~768px
