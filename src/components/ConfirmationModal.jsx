import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CONCESSIONS } from './ConcessionsStore';
import { TICKET_PRICES } from './BookingSummary';

export default function ConfirmationModal({
  bookingId,
  activeMovie,
  activeShowtime,
  selectedSeats,
  concessionsCart,
  grandTotal,
  onClose
}) {
  useEffect(() => {
    // Trigger celebration confetti
    const duration = 1.5 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#d4af37', '#ffffff', '#8b5cf6']
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#d4af37', '#ffffff', '#8b5cf6']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  }, []);

  // Format seat selection lists
  const sortedSeats = selectedSeats.slice().sort();

  // Create QR Code mockup containing booking details
  const qrData = `Sugarland-${bookingId}-${activeMovie.id}-${activeShowtime.id}-${sortedSeats.join(',')}`;
  
  // Generating a simple QR-code style SVG pattern
  const renderMockQR = () => {
    // A simple grid to look like a QR code
    return (
      <svg width="120" height="120" viewBox="0 0 29 29" style={{ display: 'block', background: 'white' }}>
        {/* Finder pattern top-left */}
        <rect x="0" y="0" width="7" height="7" fill="black" />
        <rect x="1" y="1" width="5" height="5" fill="white" />
        <rect x="2" y="2" width="3" height="3" fill="black" />

        {/* Finder pattern top-right */}
        <rect x="22" y="0" width="7" height="7" fill="black" />
        <rect x="23" y="1" width="5" height="5" fill="white" />
        <rect x="24" y="2" width="3" height="3" fill="black" />

        {/* Finder pattern bottom-left */}
        <rect x="0" y="22" width="7" height="7" fill="black" />
        <rect x="1" y="23" width="5" height="5" fill="white" />
        <rect x="2" y="24" width="3" height="3" fill="black" />

        {/* Random fake QR code data blocks */}
        <rect x="9" y="1" width="2" height="1" fill="black" />
        <rect x="12" y="0" width="1" height="3" fill="black" />
        <rect x="14" y="2" width="3" height="1" fill="black" />
        <rect x="19" y="1" width="2" height="2" fill="black" />

        <rect x="9" y="5" width="4" height="2" fill="black" />
        <rect x="15" y="4" width="2" height="3" fill="black" />
        <rect x="18" y="6" width="3" height="1" fill="black" />

        <rect x="0" y="9" width="3" height="1" fill="black" />
        <rect x="4" y="8" width="1" height="3" fill="black" />
        <rect x="7" y="10" width="2" height="2" fill="black" />
        <rect x="10" y="9" width="4" height="4" fill="black" />
        <rect x="11" y="10" width="2" height="2" fill="white" />
        <rect x="16" y="8" width="3" height="1" fill="black" />
        <rect x="20" y="9" width="1" height="4" fill="black" />
        <rect x="23" y="9" width="4" height="2" fill="black" />

        <rect x="1" y="13" width="2" height="3" fill="black" />
        <rect x="5" y="14" width="3" height="1" fill="black" />
        <rect x="9" y="15" width="1" height="2" fill="black" />
        <rect x="12" y="14" width="3" height="1" fill="black" />
        <rect x="16" y="13" width="2" height="3" fill="black" />
        <rect x="19" y="15" width="2" height="1" fill="black" />
        <rect x="22" y="14" width="1" height="3" fill="black" />
        <rect x="25" y="13" width="3" height="1" fill="black" />

        <rect x="2" y="18" width="4" height="2" fill="black" />
        <rect x="8" y="19" width="2" height="1" fill="black" />
        <rect x="11" y="18" width="1" height="3" fill="black" />
        <rect x="14" y="19" width="4" height="2" fill="black" />
        <rect x="20" y="18" width="3" height="1" fill="black" />
        <rect x="24" y="19" width="2" height="2" fill="black" />

        <rect x="9" y="23" width="2" height="2" fill="black" />
        <rect x="13" y="22" width="3" height="4" fill="black" />
        <rect x="14" y="23" width="1" height="2" fill="white" />
        <rect x="18" y="24" width="3" height="1" fill="black" />
        <rect x="23" y="22" width="1" height="3" fill="black" />
        <rect x="26" y="24" width="2" height="1" fill="black" />
      </svg>
    );
  };

  return (
    <div className="modal-backdrop">
      <div className="modal" style={{ maxWidth: '400px' }}>
        <div className="modal-icon">🎉</div>
        <div className="modal-title">Booking Confirmed!</div>
        <div className="modal-body" style={{ marginBottom: '12px' }}>
          Your tickets have been reserved successfully. Show the QR code at the entrance.
        </div>

        {/* Simulated Receipt Details */}
        <div className="receipt">
          <div className="receipt-row">
            <span className="receipt-label">Booking ID</span>
            <span className="receipt-val" style={{ fontFamily: 'monospace', fontWeight: 600 }}>
              {bookingId}
            </span>
          </div>
          <div className="receipt-row">
            <span className="receipt-label">Movie</span>
            <span className="receipt-val" style={{ fontWeight: 500 }}>
              {activeMovie.title}
            </span>
          </div>
          <div className="receipt-row">
            <span className="receipt-label">Showtime</span>
            <span className="receipt-val">
              {activeShowtime.time} ({activeShowtime.label})
            </span>
          </div>
          <div className="receipt-row">
            <span className="receipt-label">Auditorium</span>
            <span className="receipt-val">{activeMovie.screen}</span>
          </div>
          <div className="receipt-row">
            <span className="receipt-label">Seats</span>
            <span className="receipt-val" style={{ fontWeight: 500 }}>
              {sortedSeats.join(', ')}
            </span>
          </div>
          
          {/* Concessions details if any */}
          {Object.keys(concessionsCart).some(id => concessionsCart[id] > 0) && (
            <div className="receipt-row">
              <span className="receipt-label">Concessions</span>
              <span className="receipt-val" style={{ fontSize: '0.75rem', textTransform: 'capitalize' }}>
                {Object.keys(concessionsCart)
                  .filter(id => concessionsCart[id] > 0)
                  .map(id => `${id} (x${concessionsCart[id]})`)
                  .join(', ')}
              </span>
            </div>
          )}

          <div className="receipt-row">
            <span className="receipt-label">Total Paid</span>
            <span className="receipt-val highlight">${grandTotal.toFixed(2)}</span>
          </div>
        </div>

        {/* QR Code Container */}
        <div className="ticket-qrcode-wrap">
          <div className="ticket-qrcode">
            {renderMockQR()}
          </div>
        </div>
        <div style={{ fontSize: '0.62rem', color: 'var(--text-dim)', marginBottom: '20px', letterSpacing: '0.04em' }}>
          TICKET SECURITY CODE: {bookingId}
        </div>

        <button className="confirm-btn" onClick={onClose}>
          Done
        </button>
      </div>
    </div>
  );
}
