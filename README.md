# Bosphorus

A responsive travel and experiences website concept, presented under the brand name **Yunora**. This is an independent front-end portfolio project built to demonstrate interface development, responsive layouts, and interactive JavaScript features.

> The GitHub repository is named `Bosphorus`, while the website itself uses the brand name `Yunora`.

## Tech Stack

- **HTML5** for semantic page structure and the multi-section website layout.
- **Tailwind CSS** (CDN) for utility-based styling, responsive breakpoints, spacing, and layout composition.
- **CSS3** for the custom visual system, theme variables, component styling, transitions, and responsive adjustments.
- **Vanilla JavaScript** for data-driven content rendering, UI state, form handling, counters, and navigation behavior.
- **Swiper.js 11** for touch-friendly category sliders on smaller screens.
- **Font Awesome** for interface icons.
- **Google Fonts** using Plus Jakarta Sans for typography.
- **Browser APIs**, including `IntersectionObserver` and `requestAnimationFrame`, for scroll-triggered reveals and animated statistics.

## What This Project Demonstrates

### Responsive Interface Development

A complete travel-service landing page with sections for tours, traditional Chinese medicine experiences, hotels, apartments, cottages, flights, and car rentals. The layout adapts between desktop and mobile, including a dedicated mobile navigation menu.

### Data-Driven UI Rendering

Service cards are generated from structured JavaScript data. A shared card-building function keeps the presentation consistent across different content categories.

### Responsive Slider Behavior

The project renders desktop card grids and mobile Swiper sliders from the same category data. Slider instances are initialized or destroyed according to the current viewport width.

### Interactive JavaScript

The interface includes animated statistic counters, scroll-reveal effects, navigation interactions, and a booking form with required-field checks. Submitting the form prepares a booking message and opens WhatsApp.

### Front-End Structure and Presentation

The project combines a consistent color system, reusable visual patterns, responsive sections, external icon and typography libraries, SEO metadata, and TravelAgency structured data.

## Main Features

- Travel and destination service sections.
- Dynamically generated content cards.
- Desktop grids and mobile sliders.
- Responsive navigation with an overlay sidebar.
- Animated statistics triggered when the stats section enters view.
- Scroll-based section reveal effects.
- Booking form with basic input validation and WhatsApp handoff.
- Floating WhatsApp call-to-action.

## Project Structure

```text
Bosphorus/
├── css/
│   └── style.css
├── js/
│   └── script.js
├── index.html
├── logo.png
└── README.md
```

## Run Locally

No build step is required.

1. Clone the repository.
2. Open `index.html` in a browser.

The project loads Tailwind CSS, Swiper.js, Font Awesome, Google Fonts, and some image assets from external sources, so an internet connection is needed for all external resources to appear.

## Scope

This is a front-end portfolio demonstration. It does not include a booking backend, database, authentication, or payment processing. The booking interaction hands the entered details to WhatsApp rather than storing a reservation. Contact details and external assets should be reviewed before adapting the concept for real-world use.
