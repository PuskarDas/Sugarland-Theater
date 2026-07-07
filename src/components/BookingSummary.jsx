import React from 'react';
import { CONCESSIONS } from './ConcessionsStore';
import { VIP_ROWS } from './SeatMap';

export const TICKET_PRICES = {
  standard: 14.00,
  vip: 22.00
};

export default function BookingSummary({
  activeMovie,
  activeShowtime,
  selectedSeats,
  concessionsCart,
  onOpenConcessions,
  onRemoveSeat,
  onAddTicket,
  onRemoveTicket,
  onConfirmBooking
}) {
  // Split selected seats into standard and VIP
  const vipSeats = selectedSeats.filter(key => VIP_ROWS.has(key.split('-')[0]));
  const stdSeats = selectedSeats.filter(key => !VIP_ROWS.has(key.split('-')[0]));

  const stdCount = stdSeats.length;
  const vipCount = vipSeats.length;

  // Calculate ticket totals
  const ticketTotal = stdCount * TICKET_PRICES.standard + vipCount * TICKET_PRICES.vip;

  // Calculate concessions total
  let concessionsTotal = 0;
  let concessionsItemCount = 0;
  Object.keys(concessionsCart).forEach(id => {
    const item = CONCESSIONS.find(c => c.id === id);
    if (item) {
      concessionsTotal += item.price * concessionsCart[id];
      concessionsItemCount += concessionsCart[id];
    }
  });

  const grandTotal = ticketTotal + concessionsTotal;

  return (
    <aside className="sidebar">
      {/* Sidebar Header */}
      <div className="sidebar-header">
        <div className="sidebar-title">Your Booking</div>
        <div className="sidebar-sub">
          {activeMovie.title} · {activeMovie.screen}
        </div>
      </div>

      {/* Ticket Selection Area */}
      <div className="section-label">Select Tickets</div>
      <div className="ticket-grid">
        {/* Standard Tickets */}
        <div className="ticket-row">
          <div className="ticket-info">
            <span className="ticket-name">Standard Ticket</span>
            <span className="ticket-price">${TICKET_PRICES.standard.toFixed(2)}</span>
          </div>
          <div className="qty-ctrl">
            <button
              className="qty-btn"
              disabled={stdCount === 0}
              onClick={() => onRemoveTicket('standard')}
            >
              −
            </button>
            <span className="qty-num">{stdCount}</span>
            <button
              className="qty-btn"
              onClick={() => onAddTicket('standard')}
            >
              +
            </button>
          </div>
        </div>

        {/* VIP Tickets */}
        <div className="ticket-row">
          <div className="ticket-info">
            <span className="ticket-name">VIP Recliner</span>
            <span className="ticket-price">${TICKET_PRICES.vip.toFixed(2)}</span>
          </div>
          <div className="qty-ctrl">
            <button
              className="qty-btn"
              disabled={vipCount === 0}
              onClick={() => onRemoveTicket('vip')}
            >
              −
            </button>
            <span className="qty-num">{vipCount}</span>
            <button
              className="qty-btn"
              onClick={() => onAddTicket('vip')}
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Concessions Area */}
      <div className="section-label">Concessions</div>
      <div className="concessions-summary-row">
        <div className="concessions-summary-info">
          <span className="concessions-summary-title">Snacks & Drinks</span>
          <span className="concessions-summary-count">
            {concessionsItemCount === 0
              ? 'None added'
              : `${concessionsItemCount} item${concessionsItemCount > 1 ? 's' : ''} added ($${concessionsTotal.toFixed(2)})`}
          </span>
        </div>
        <button className="concessions-add-btn" onClick={onOpenConcessions}>
          {concessionsItemCount === 0 ? 'Browse Menu' : 'Edit Menu'}
        </button>
      </div>

      {/* Selected Seats Tags */}
      <div className="section-label">Selected Seats</div>
      <div className="selected-seats-area">
        {selectedSeats.length === 0 ? (
          <div className="no-seats">No seats selected yet. Click the map or use the ticket counters above.</div>
        ) : (
          <div className="seat-tags-list">
            {selectedSeats.slice().sort().map(key => {
              const row = key.split('-')[0];
              const isVip = VIP_ROWS.has(row);
              return (
                <span key={key} className="seat-tag" onClick={() => onRemoveSeat(key)}>
                  {key.replace('-', ' · ')} {isVip ? '★' : ''}
                  <span className="remove">✕</span>
                </span>
              );
            })}
          </div>
        )}
      </div>

      {/* Sidebar Footer */}
      <div className="sidebar-footer">
        <div className="price-row">
          <span className="price-label">Total Amount</span>
          <span className="price-total">${grandTotal.toFixed(2)}</span>
        </div>
        <button
          className="confirm-btn"
          disabled={selectedSeats.length === 0}
          onClick={onConfirmBooking}
        >
          Confirm Booking
        </button>
      </div>
    </aside>
  );
}
