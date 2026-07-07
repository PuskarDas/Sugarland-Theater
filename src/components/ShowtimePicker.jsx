import React from 'react';

export default function ShowtimePicker({ activeMovie, activeShowtime, onSelectShowtime }) {
  return (
    <div className="showtime-container">
      <span className="carousel-label">Select Showtime</span>
      <div className="showtime-grid">
        {activeMovie.showtimes.map((showtime) => {
          const isActive = activeShowtime.id === showtime.id;
          return (
            <button
              key={showtime.id}
              className={`showtime-btn ${isActive ? 'active' : ''}`}
              onClick={() => onSelectShowtime(showtime)}
            >
              <strong>{showtime.time}</strong>
              <span className="st-date">{showtime.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
