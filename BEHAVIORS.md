# Behaviors — patewoodpa.com

## Scroll Behaviors
- **Header**: NOT sticky. `position: relative`. No change on scroll.
- **Scroll snap**: None detected.
- **Smooth scroll library**: None detected (no .lenis, no .locomotive-scroll).
- **Entrance animations**: None detected (elements are static, no AOS or similar).

## Click Behaviors

### Reviews Carousel (Hero)
- **Type**: Slick.js slider initialized as `.slick-initialized.slick-slider`
- **Visible cards**: 3 at a time
- **Navigation**: Left (←) and Right (→) arrow buttons
- **Interaction**: Click arrows to advance slides
- **Card layout**: Each card has Google icon + reviewer name + star rating + review text

### Nav Dropdowns
- **About Us** has dropdown with: About Us, New Patient FAQs, Blog
- **Contact Us** has dropdown with: Map and Directions, Send a Greeting, Online Bill Pay
- **Behavior**: Click to toggle (WordPress nav block behavior)

## Hover Behaviors
- **Buttons** (`.btn`, dark green): likely lightens on hover (standard WP theme)
- **Nav links**: color change on hover
- **Review cards**: no detected hover transform

## Responsive Behavior (from screenshots)
- **Desktop (1440px)**: Full layout as described in PAGE_TOPOLOGY
- **Mobile (390px)**: Stack layout expected (hero text full-width, 4-col features stack to 1-col)
- Hero text area: changes from 36% width to full-width on mobile
- Features grid: 4-col → 1-col on mobile (`.breakpoint-mobile` class present on blocks)

## Video Section
- Embedded iframe inside `.wp-block-group.has-light-bg-background-color`
- Outer container has background-image: lobby photo (patewood-lobby-1800.jpg)
- Card is centered: `padding: 80px 20px` on outer, iframe is 560×300px
- Video is NOT autoplay

## Static Behaviors
- Medicare Ratings, Send a Greeting, Reviews Listing, Contact, Footer: all static, no animation
