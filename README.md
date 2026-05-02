# Sugarland Theaters Seat Booking

A polished, single-page cinema seat-booking prototype for Sugarland Theaters. The experience focuses on fast seat selection, clear ticket pricing, and a responsive theater map that works across desktop and mobile screens.

## Overview

Sugarland Theaters Seat Booking is a standalone HTML, CSS, and JavaScript project. It presents a premium theater reservation flow for **Interstellar: Director's Cut**, including an interactive auditorium layout, showtime selection, ticket totals, concession add-ons, and a booking confirmation modal.

The project does not require a build system, framework, package manager, or backend. Open the HTML file in a browser and it runs immediately.

## Features

- Interactive 14-row theater seat map with left, center, and right seating sections
- Available, selected, occupied, and VIP seat states
- VIP recliner pricing for back rows
- Live booking summary with selected seat tags
- Automatic ticket quantity updates based on selected standard and VIP seats
- Optional concession combo quantity controls
- Showtime selector with multiple showtimes
- Real-time total price calculation
- Responsive mobile layout with section-based seat navigation
- Confirmation modal that reserves selected seats in the current session
- Toast feedback when seats are added
- Premium dark cinema UI with gold accents, screen glow, and subtle animations

## Project Structure

```text
Sugarland Theater/
+-- README.md
`-- sugarland_theater.html
```

## Getting Started

Because this is a static project, there is nothing to install.

1. Open the project folder.
2. Double-click `sugarland_theater.html`.
3. The booking interface will open in your default browser.

You can also serve it locally with any static file server if you prefer:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000/sugarland_theater.html
```

## How To Use

1. Choose a showtime from the booking panel.
2. Select available seats from the theater map.
3. Add concession combos if desired.
4. Review the selected seats and total price.
5. Click **Confirm Booking**.
6. Close the confirmation modal with **Done** to mark those seats as occupied for the current browser session.

On mobile, the full theater is grouped into front, middle, and back sections. Tap a section to zoom into its seats, then use **Back** to return to the section overview.

## Seat And Pricing Model

The auditorium contains 14 rows, from `A` through `N`.

- Standard rows: `A` through `K`
- VIP rows: `L`, `M`, and `N`
- Standard ticket: `$14.00`
- VIP recliner ticket: `$22.00`
- Concession combo: `+$8.00`

Seat IDs use this pattern:

```text
Row-SectionColumn
```

Examples:

```text
A-L2
F-C5
N-R3
```

Where section values are:

- `L`: left section
- `C`: center section
- `R`: right section

## Customization

Most of the app can be customized directly inside `sugarland_theater.html`.

- Update branding in the header markup
- Change colors in the `:root` CSS variables
- Adjust seat count using `LEFT_COLS`, `CENTER_COLS`, and `RIGHT_COLS`
- Edit theater rows in the `ROWS` array
- Change VIP rows in `VIP_ROWS`
- Modify unavailable seats in `OCCUPIED_SEATS`
- Update ticket prices in the `prices` object
- Replace showtimes in the `.showtime-grid` markup

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts: Bebas Neue and Jost

## Notes

This is a frontend prototype. Seat reservations are stored only in memory while the page is open, so refreshing the page resets the theater state to the default layout.

## License

No license has been specified yet. Add one before publishing or distributing the project.
