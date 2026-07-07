# Sugarland Theaters Booking Platform

A polished, fully functional modern cinema seat-booking web application for Sugarland Theaters, built using **Vite + React** and **Vanilla CSS**. The platform offers multiple movies, persistent bookings, automated smart seat allocation, an interactive concession stand, and a transaction vault displaying historical tickets with generated QR codes.

---

## 🌟 Key Features

* **Smart Seat-Ticket Sync**: Click on the seat map directly or use the ticket counters (`+` / `−` buttons) to auto-assign the best available seats (prioritizing the center rows).
* **Multi-Movie & Showtime States**: Supports browsing and booking for three major films (*Interstellar: Director's Cut*, *Dune: Part Two*, and *Oppenheimer*). Seating configurations and ticket carts are isolated per movie and showtime.
* **Persistent Seating Databases**: Booking a seat marks it permanently as occupied for that specific showtime. Seating maps and transactions are preserved inside browser `localStorage` across refreshes.
* **Interactive Concession stand**: Popups for snacks (Popcorn Combo, Nachos Deluxe, Soda Fountain, and Sweet Cravings Bundle) with item quantity controls and pricing updates.
* **My Tickets Vault**: Click **My Tickets** in the header to view a historical record of all past bookings, complete with seat numbers, purchase breakdowns, and ticket QR codes.
* **Premium Cinema Aesthetics**: Dark mode UI with glassmorphic cards, screen glow filters, custom neon badges, custom scrollbars, and staggered seat entry animations.

---

## 🛠️ Technology Stack

* **Core**: React 19, Lucide React (for premium icons), Canvas Confetti (celebratory checkouts).
* **Build System**: Vite.
* **Styling**: Pure Vanilla CSS.
* **Fonts**: Bebas Neue (headers) and Jost (body text) via Google Fonts.

---

## 📁 Project Structure

```text
Sugarland Theater/
├── public/
├── src/
│   ├── assets/               # Movie posters and snack photos
│   │   ├── interstellar.jpg
│   │   ├── dune.jpg
│   │   ├── oppenheimer.jpg
│   │   └── popcorn.jpg
│   ├── components/           # Modular React components
│   │   ├── MovieCarousel.jsx  # Movie listing slider
│   │   ├── ShowtimePicker.jsx # Showtime select grids
│   │   ├── SeatMap.jsx        # Desktop layout & mobile zoomed views
│   │   ├── ConcessionsStore.jsx # Snack shop modal
│   │   ├── BookingSummary.jsx # Cart summary sidebar
│   │   ├── ConfirmationModal.jsx # Receipt popup with confetti & QR code
│   │   └── BookingHistory.jsx # Slide-out ticket drawer
│   ├── App.css               # Main container helper (empty)
│   ├── index.css             # Main styling, themes, animations
│   ├── App.jsx               # Global state coordinator
│   └── main.jsx              # React mount entry
├── index.html                # App mount template
├── package.json              # Build scripts and npm dependencies
├── vite.config.js            # Vite configuration
├── README.md                 # Project documentation
└── sugarland_theater.html    # Original static prototype (preserved for reference)
```

---

## 🚀 Getting Started

To run the application locally on your machine, follow these steps:

### Prerequisites
Make sure you have **Node.js** (v18+ recommended) and **npm** installed.

### 1. Install Dependencies
Navigate to the project root directory and run:
```bash
npm install
```

### 2. Run the Development Server
Start the hot-reloading dev server:
```bash
npm run dev
```
Once started, open **`http://localhost:5173/`** in your browser to view the application.

### 3. Build for Production
To build a optimized, static production bundle:
```bash
npm run build
```
The compiled assets will be outputted to the `dist/` directory.
