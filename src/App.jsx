import React, { useState, useEffect } from 'react';
import MovieCarousel, { MOVIES } from './components/MovieCarousel';
import ShowtimePicker from './components/ShowtimePicker';
import SeatMap, { seatKey, ROWS, LEFT_COLS, CENTER_COLS, RIGHT_COLS, VIP_ROWS } from './components/SeatMap';
import BookingSummary, { TICKET_PRICES } from './components/BookingSummary';
import ConcessionsStore, { CONCESSIONS } from './components/ConcessionsStore';
import ConfirmationModal from './components/ConfirmationModal';
import BookingHistory from './components/BookingHistory';
import { Menu, Receipt, Sparkles } from 'lucide-react';

export default function App() {
  // ── States ──────────────────────────────────────────────────────────────────
  const [activeMovie, setActiveMovie] = useState(MOVIES[0]);
  const [activeShowtime, setActiveShowtime] = useState(MOVIES[0].showtimes[0]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  
  // Cart for concessions: { [id]: quantity }
  const [concessionsCart, setConcessionsCart] = useState({
    popcorn: 0,
    nachos: 0,
    soda: 0,
    candy: 0
  });

  // Seating states dict: { [`${movieId}-${showtimeId}`]: [occupiedSeatKeys] }
  const [seatingStates, setSeatingStates] = useState({});

  // Booking history: [{ bookingId, movieTitle, showtimeTime, showtimeLabel, seats, totalPrice, concessions }]
  const [bookingHistory, setBookingHistory] = useState([]);

  // Modal / Drawer open states
  const [concessionsOpen, setConcessionsOpen] = useState(false);
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [lastBookingId, setLastBookingId] = useState('');
  const [lastGrandTotal, setLastGrandTotal] = useState(0);

  // Custom Toast notifications state: [{ id, message }]
  const [toasts, setToasts] = useState([]);

  // ── Load state from localStorage ───────────────────────────────────────────
  useEffect(() => {
    // Load booking history
    const storedHistory = localStorage.getItem('sugarland_booking_history');
    if (storedHistory) {
      try {
        setBookingHistory(JSON.parse(storedHistory));
      } catch (e) {
        console.error(e);
      }
    }

    // Load custom seating configurations
    const storedSeating = localStorage.getItem('sugarland_seating_states');
    if (storedSeating) {
      try {
        setSeatingStates(JSON.parse(storedSeating));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // ── Helper: Save history to localStorage ─────────────────────────────────────
  const saveHistory = (newHistory) => {
    setBookingHistory(newHistory);
    localStorage.setItem('sugarland_booking_history', JSON.stringify(newHistory));
  };

  // ── Helper: Save seating states to localStorage ──────────────────────────────
  const saveSeatingStates = (newSeating) => {
    setSeatingStates(newSeating);
    localStorage.setItem('sugarland_seating_states', JSON.stringify(newSeating));
  };

  // Get occupied seats for the currently selected movie + showtime
  const getOccupiedSeatsSet = () => {
    const key = `${activeMovie.id}-${activeShowtime.id}`;
    const list = seatingStates[key] || activeMovie.occupiedSeats;
    return new Set(list);
  };

  // ── Custom Toast Handler ────────────────────────────────────────────────────
  const showToast = (message) => {
    const id = Date.now() + Math.random().toString(36).substr(2, 5);
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2000);
  };

  // ── Handle Movie / Showtime Change ─────────────────────────────────────────
  const handleSelectMovie = (movie) => {
    setActiveMovie(movie);
    setActiveShowtime(movie.showtimes[0]);
    setSelectedSeats([]); // reset selections
  };

  const handleSelectShowtime = (showtime) => {
    setActiveShowtime(showtime);
    setSelectedSeats([]); // reset selections
  };

  // ── Toggle Seat manually on map ─────────────────────────────────────────────
  const handleToggleSeat = (key, isVip) => {
    if (selectedSeats.includes(key)) {
      setSelectedSeats(prev => prev.filter(k => k !== key));
    } else {
      setSelectedSeats(prev => [...prev, key]);
      showToast(`Seat ${key.replace('-', ' · ')} added`);
    }
  };

  // ── Ticket auto-allocator logic (Fixes the ticket quantity bug) ────────────
  const getAvailableSeatOfCategory = (isVip) => {
    const occupied = getOccupiedSeatsSet();
    const rowsToSearch = ROWS.filter(r => isVip ? VIP_ROWS.has(r) : !VIP_ROWS.has(r));

    // Heuristic: Search center section first, then left, then right
    const sectionOrder = ['C', 'L', 'R'];

    for (const row of rowsToSearch) {
      for (const sec of sectionOrder) {
        const colsCount = sec === 'C' ? CENTER_COLS : (sec === 'L' ? LEFT_COLS : RIGHT_COLS);
        for (let c = 1; c <= colsCount; c++) {
          const key = seatKey(row, sec, c);
          if (!occupied.has(key) && !selectedSeats.includes(key)) {
            return key;
          }
        }
      }
    }
    return null;
  };

  const handleAddTicket = (type) => {
    const isVip = type === 'vip';
    const key = getAvailableSeatOfCategory(isVip);

    if (key) {
      setSelectedSeats(prev => [...prev, key]);
      showToast(`Seat ${key.replace('-', ' · ')} added`);
    } else {
      showToast(`No available ${isVip ? 'VIP' : 'Standard'} seats!`);
    }
  };

  const handleRemoveTicket = (type) => {
    const isVip = type === 'vip';
    
    // Find the last selected seat of this category
    const categorySeats = selectedSeats.filter(key => {
      const row = key.split('-')[0];
      return isVip ? VIP_ROWS.has(row) : !VIP_ROWS.has(row);
    });

    if (categorySeats.length > 0) {
      const lastSeatToRemove = categorySeats[categorySeats.length - 1];
      setSelectedSeats(prev => prev.filter(key => key !== lastSeatToRemove));
    }
  };

  // ── Concession standalone controls ──────────────────────────────────────────
  const handleUpdateConcessionQty = (itemId, delta) => {
    setConcessionsCart(prev => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) + delta)
    }));
  };

  // ── Confirm Booking and Persist in Database / LocalStorage ────────────────
  const handleConfirmBooking = () => {
    if (selectedSeats.length === 0) return;

    const bookingId = 'SLT-' + Math.floor(100000 + Math.random() * 900000);
    const occupiedSet = getOccupiedSeatsSet();
    
    // Mark selected seats as permanently occupied
    const newOccupiedList = [...occupiedSet, ...selectedSeats];
    const seatingKey = `${activeMovie.id}-${activeShowtime.id}`;
    
    const updatedSeating = {
      ...seatingStates,
      [seatingKey]: newOccupiedList
    };
    saveSeatingStates(updatedSeating);

    // Calculate total price
    const vipSeatsCount = selectedSeats.filter(key => VIP_ROWS.has(key.split('-')[0])).length;
    const stdSeatsCount = selectedSeats.length - vipSeatsCount;
    const ticketPrice = stdSeatsCount * TICKET_PRICES.standard + vipSeatsCount * TICKET_PRICES.vip;
    
    let concessionsPrice = 0;
    const concessionsList = [];
    Object.keys(concessionsCart).forEach(id => {
      const qty = concessionsCart[id];
      if (qty > 0) {
        const item = CONCESSIONS.find(c => c.id === id);
        if (item) {
          concessionsPrice += item.price * qty;
          concessionsList.push(`${item.name} (x${qty})`);
        }
      }
    });

    const grandTotal = ticketPrice + concessionsPrice;

    // Create history entry
    const historyEntry = {
      bookingId,
      movieTitle: activeMovie.title,
      showtimeTime: activeShowtime.time,
      showtimeLabel: activeShowtime.label,
      seats: [...selectedSeats].sort(),
      totalPrice: grandTotal,
      concessions: concessionsList.join(', '),
      timestamp: new Date().toLocaleString()
    };

    const newHistory = [...bookingHistory, historyEntry];
    saveHistory(newHistory);

    // Set confirmation variables
    setLastBookingId(bookingId);
    setLastGrandTotal(grandTotal);
    setConfirmationOpen(true);
  };

  // Close booking modal and reset selections
  const handleCloseConfirmation = () => {
    setConfirmationOpen(false);
    setSelectedSeats([]);
    setConcessionsCart({
      popcorn: 0,
      nachos: 0,
      soda: 0,
      candy: 0
    });
  };

  return (
    <div className="app-container">
      {/* ── Toasts container ── */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className="toast">
            {toast.message}
          </div>
        ))}
      </div>

      {/* ── Header ── */}
      <header className="header">
        <div className="logo-group">
          <a href="#" className="logo" onClick={(e) => { e.preventDefault(); setSelectedSeats([]); }}>
            Sugar<span>land</span>
          </a>
          <div className="movie-header-info">
            <span className="movie-header-title">{activeMovie.title}</span>
            <span className="movie-header-meta">
              {activeMovie.screen} · {activeMovie.duration} · {activeMovie.rating}
            </span>
          </div>
        </div>

        <div className="header-actions">
          <button
            className="history-trigger-btn"
            onClick={() => setHistoryOpen(true)}
          >
            <Receipt size={16} />
            My Tickets
          </button>
        </div>
      </header>

      {/* ── Main Layout ── */}
      <div className="layout">
        <main className="main-content">
          {/* Movie selection carousel */}
          <MovieCarousel
            activeMovie={activeMovie}
            onSelectMovie={handleSelectMovie}
          />

          {/* Showtime selection grid */}
          <ShowtimePicker
            activeMovie={activeMovie}
            activeShowtime={activeShowtime}
            onSelectShowtime={handleSelectShowtime}
          />

          {/* Seat map layout */}
          <SeatMap
            occupiedSeats={getOccupiedSeatsSet()}
            selectedSeats={selectedSeats}
            onToggleSeat={handleToggleSeat}
          />

          {/* Mobile navigation shortcuts for actions */}
          <div className="mobile-actions-row">
            <button
              className="mobile-action-card-btn"
              onClick={() => setConcessionsOpen(true)}
            >
              🍿 Snacks stand
            </button>
            <button
              className="mobile-action-card-btn"
              onClick={() => setHistoryOpen(true)}
            >
              🎟️ My Tickets ({bookingHistory.length})
            </button>
          </div>
        </main>

        {/* Desktop Sidebar summary */}
        <BookingSummary
          activeMovie={activeMovie}
          activeShowtime={activeShowtime}
          selectedSeats={selectedSeats}
          concessionsCart={concessionsCart}
          onOpenConcessions={() => setConcessionsOpen(true)}
          onRemoveSeat={(key) => setSelectedSeats(prev => prev.filter(k => k !== key))}
          onAddTicket={handleAddTicket}
          onRemoveTicket={handleRemoveTicket}
          onConfirmBooking={handleConfirmBooking}
        />
      </div>

      {/* ── Mobile bottom sheet bar ── */}
      {selectedSeats.length > 0 && (
        <div className="mobile-bar">
          <div className="mobile-bar-row">
            <div>
              <div className="mobile-seats-label">
                {selectedSeats.length} seat{selectedSeats.length > 1 ? 's' : ''} selected
              </div>
              <div className="mobile-seats-detail">
                {selectedSeats.slice().sort().map(k => k.replace('-', ' · ')).join('  ')}
              </div>
            </div>
            <div className="mobile-total">
              ${(
                selectedSeats.filter(k => !VIP_ROWS.has(k.split('-')[0])).length * TICKET_PRICES.standard +
                selectedSeats.filter(k => VIP_ROWS.has(k.split('-')[0])).length * TICKET_PRICES.vip +
                Object.keys(concessionsCart).reduce((total, id) => {
                  const item = CONCESSIONS.find(c => c.id === id);
                  return total + (item ? item.price * concessionsCart[id] : 0);
                }, 0)
              ).toFixed(2)}
            </div>
          </div>
          <button className="mobile-confirm" onClick={handleConfirmBooking}>
            Confirm Booking
          </button>
        </div>
      )}

      {/* ── Concessions stand modal ── */}
      {concessionsOpen && (
        <ConcessionsStore
          cart={concessionsCart}
          onUpdateQty={handleUpdateConcessionQty}
          onClose={() => setConcessionsOpen(false)}
        />
      )}

      {/* ── Booking confirmation modal ── */}
      {confirmationOpen && (
        <ConfirmationModal
          bookingId={lastBookingId}
          activeMovie={activeMovie}
          activeShowtime={activeShowtime}
          selectedSeats={selectedSeats}
          concessionsCart={concessionsCart}
          grandTotal={lastGrandTotal}
          onClose={handleCloseConfirmation}
        />
      )}

      {/* ── Booking History drawer ── */}
      <BookingHistory
        isOpen={historyOpen}
        onClose={() => setHistoryOpen(false)}
        history={bookingHistory}
      />
    </div>
  );
}
