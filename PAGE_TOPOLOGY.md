# Page Topology — patewoodpa.com

## Overall Layout
- Standard vertical scroll page, no scroll snap, no smooth scroll library detected
- Single column, full-width sections
- Max content width: 1320px (with 20px side padding)
- No sticky header — header is `position: relative`
- z-index 11 on header wrapper

## Section Map (top to bottom)

| # | Name | Interaction | BG Color | Notes |
|---|------|------------|---------|-------|
| 1 | Header/Nav | static | transparent | 95.5px tall, z-index 11 |
| 2 | Hero Banner | static | #f2f5ed (light) + building photo | 700px tall, text left 36%, photo right |
| 3 | Reviews Carousel | click (Slick.js arrows) | #f2f5ed cards on white | 3-up slider with ← → arrows |
| 4 | Video Tour | static | lobby bg image + #f2f5ed center card | 651px tall, iframe 560×300 |
| 5 | Medicare Ratings | static | white | text left, 2 gold badge images right |
| 6 | Facility Features Grid | static | #f2f5ed | 4-col photo+title+text, VIEW PHOTOS btn |
| 7 | Send a Greeting | static | white | text+btn left, photo right |
| 8 | Reviews Listing | static | white | left description, right 2-col card grid |
| 9 | Contact + Form | static | #f2f5ed | left info+button, right Ninja Forms form |
| 10 | Footer | static | #313b1e (dark green) | logos top, 3-col links bottom |

## Dependencies
- Header overlays everything via z-index 11 but is not sticky
- Reviews Carousel uses Slick.js (already initialized on page)
- Video Tour uses embedded iframe (Wistia/YouTube — inside wp-block-group)
- Contact form uses Ninja Forms plugin
- reCAPTCHA present (grecaptcha iframe) — use static form placeholder in clone

## File Structure Plan
```
src/components/
  Header.tsx
  HeroBanner.tsx
  ReviewsCarousel.tsx
  VideoTour.tsx
  MedicareRatings.tsx
  FeaturesGrid.tsx
  SendGreeting.tsx
  ReviewsListing.tsx
  ContactSection.tsx
  Footer.tsx
```
