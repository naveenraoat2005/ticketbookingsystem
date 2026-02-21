# BookMyShow — React Project Structure

## Quick Start
```bash
npm install
npm run dev
```

---

## Folder Structure

```
bookmyshow/
├── index.html                        # Vite HTML entry
├── vite.config.js                    # Vite + React plugin
├── package.json
└── src/
    ├── main.jsx                      # ReactDOM.createRoot — wraps App in AppProvider
    ├── App.jsx                       # Root shell: Navbar + page router + global modals
    ├── index.css                     # CSS variables, resets, keyframe animations
    │
    ├── constants/
    │   └── index.js                  # MOVIES_DB, THEATERS_DB, SEAT_ROWS, STORAGE_KEYS, PAGES
    │
    ├── utils/
    │   └── index.js                  # storage helper, date formatters, booking CRUD helpers
    │
    ├── context/
    │   └── AppContext.jsx            # Global state: currentUser, currentPage, toasts, auth modals
    │                                 # Exports: AppProvider + useApp() hook
    │
    ├── hooks/
    │   ├── useBooking.js             # All booking step state + completeBooking() logic
    │   └── useAuth.js                # Login/register form state, validation, submit handlers
    │
    ├── pages/
    │   ├── HomePage.jsx              # Hero + movie grid + features + footer
    │   ├── BookingPage.jsx           # Orchestrates all 5 booking steps
    │   └── TicketsPage.jsx           # Lists + cancels user's bookings
    │
    └── components/
        ├── ui/                       # Purely presentational, reusable primitives
        │   ├── Modal.jsx             # Backdrop + ESC-close modal wrapper
        │   ├── ToastManager.jsx      # Renders toast queue from context
        │   ├── StepBadge.jsx         # Numbered circle badge for booking steps
        │   ├── QRCode.jsx            # Deterministic SVG QR pattern (no external lib)
        │   ├── FormField.jsx         # Label + input slot + inline error message
        │   └── index.js              # Barrel export for all ui components
        │
        ├── layout/
        │   ├── Navbar.jsx            # Sticky nav with logo, links, auth section
        │   └── Footer.jsx            # Simple site footer
        │
        ├── auth/
        │   ├── AuthModal.jsx         # Login + Register forms (uses useAuth hook)
        │   └── LoginRequiredModal.jsx # "Please login" gate modal
        │
        ├── home/
        │   ├── HeroBanner.jsx        # Full-width gradient hero section
        │   ├── MovieCard.jsx         # Individual movie card for the home grid
        │   └── FeaturesSection.jsx   # "Why Choose Us" 3-card section
        │
        ├── booking/
        │   ├── BookingFilters.jsx    # Language checkboxes + price range slider
        │   ├── DatePicker.jsx        # 7-day horizontal date strip
        │   ├── MovieSelector.jsx     # Movie card grid for booking step 2
        │   ├── TheaterSelector.jsx   # Theater cards + show-time buttons (step 3)
        │   ├── SeatMap.jsx           # Interactive seat grid with legend (step 4)
        │   ├── PaymentPanel.jsx      # Order summary + payment method + CTA (step 5)
        │   └── BookingSummary.jsx    # Sticky right sidebar showing live booking summary
        │
        └── tickets/
            └── TicketCard.jsx        # Single ticket: details + QR code + cancel action
```

---

## Data & State Flow

```
localStorage
    │
    ▼
utils/index.js          ← storage helpers (get/set/remove)
    │
    ├── context/AppContext.jsx   ← global: user, page, toasts, modal open/close
    │       │
    │       └── consumed by every component via useApp()
    │
    ├── hooks/useAuth.js         ← form state + validation (used only by AuthModal)
    │
    └── hooks/useBooking.js      ← all 5 booking steps + completeBooking()
            │
            └── consumed only by BookingPage.jsx
```

## Key Design Decisions

| Concern | Solution |
|---|---|
| Global state (user, nav, toasts) | React Context (`AppContext`) |
| Complex booking state | Isolated custom hook (`useBooking`) |
| Auth form state | Isolated custom hook (`useAuth`) |
| Persistence | Thin `storage` util wrapping `localStorage` |
| Booked seats across sessions | `useBooking` merges hardcoded + persisted seats |
| No external UI libraries | All components are plain inline-style JSX |
| No routing library | Simple `currentPage` string in context |
