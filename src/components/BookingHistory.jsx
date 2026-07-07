import React from 'react';

export default function BookingHistory({ isOpen, onClose, history }) {
  if (!isOpen) return null;

  return (
    <>
      <div className="history-drawer-backdrop" onClick={onClose} />
      <div className="history-drawer">
        <div className="drawer-header">
          <div className="drawer-title">Booking History</div>
          <button className="drawer-close" onClick={onClose}>✕</button>
        </div>
        <div className="drawer-content">
          {history.length === 0 ? (
            <div className="no-history">
              No tickets booked yet.<br />
              Any tickets you book will appear here!
            </div>
          ) : (
            history.slice().reverse().map((booking) => (
              <div key={booking.bookingId} className="history-card">
                <div className="history-card-header">
                  <div>
                    <div className="history-movie">{booking.movieTitle}</div>
                    <div className="history-date">
                      {booking.showtimeTime} · {booking.showtimeLabel}
                    </div>
                  </div>
                  <span style={{
                    fontSize: '0.62rem',
                    fontFamily: 'monospace',
                    background: 'rgba(255,255,255,0.06)',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    color: 'var(--text-dim)'
                  }}>
                    ID: {booking.bookingId}
                  </span>
                </div>

                <div className="history-details">
                  <div>
                    Seats: <span className="history-seats">{booking.seats.join(', ')}</span>
                  </div>
                  {booking.concessions && (
                    <div style={{ fontSize: '0.72rem' }}>
                      Snacks: {booking.concessions}
                    </div>
                  )}
                  <div className="history-total">
                    Total Paid: ${booking.totalPrice.toFixed(2)}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
