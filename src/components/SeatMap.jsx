import React, { useState, useEffect } from 'react';

export const ROWS = ['A','B','C','D','E','F','G','H','I','J','K','L','M','N'];
export const LEFT_COLS = 4;
export const CENTER_COLS = 8;
export const RIGHT_COLS = 4;
export const TOTAL_COLS = LEFT_COLS + CENTER_COLS + RIGHT_COLS;
export const VIP_ROWS = new Set(['L','M','N']);

export const ZONES = [
  { id:'front-left',   label:'Front Left',   rows:['A','B','C','D','E'],    sections:['L'], cols:LEFT_COLS,   wide:false },
  { id:'front-center', label:'Front Center', rows:['A','B','C','D','E'],    sections:['C'], cols:CENTER_COLS, wide:true  },
  { id:'front-right',  label:'Front Right',  rows:['A','B','C','D','E'],    sections:['R'], cols:RIGHT_COLS,  wide:false },
  { id:'mid-left',     label:'Mid Left',     rows:['F','G','H','I'],        sections:['L'], cols:LEFT_COLS,   wide:false },
  { id:'mid-center',   label:'Mid Center',   rows:['F','G','H','I'],        sections:['C'], cols:CENTER_COLS, wide:true  },
  { id:'mid-right',    label:'Mid Right',    rows:['F','G','H','I'],        sections:['R'], cols:RIGHT_COLS,  wide:false },
  { id:'back-left',    label:'Back Left',    rows:['J','K','L','M','N'],    sections:['L'], cols:LEFT_COLS,   wide:false },
  { id:'back-center',  label:'Back Center',  rows:['J','K','L','M','N'],    sections:['C'], cols:CENTER_COLS, wide:true  },
  { id:'back-right',   label:'Back Right',   rows:['J','K','L','M','N'],    sections:['R'], cols:RIGHT_COLS,  wide:false },
];

export function seatKey(row, section, colIdx) {
  return `${row}-${section}${colIdx}`;
}

export default function SeatMap({ occupiedSeats, selectedSeats, onToggleSeat }) {
  const [activeZone, setActiveZone] = useState(null);

  // Helper to check seat status
  const getSeatStatus = (key) => {
    if (occupiedSeats.has(key)) return 'occupied';
    if (selectedSeats.includes(key)) return 'selected';
    if (VIP_ROWS.has(key.split('-')[0])) return 'vip';
    return 'available';
  };

  // Helper to build a seat button
  const renderSeat = (row, section, colIdx, rowIndex) => {
    const key = seatKey(row, section, colIdx);
    const status = getSeatStatus(key);
    const isVip = VIP_ROWS.has(row);
    const colNumber = colIdx;
    
    // Animation delay for desktop stagger
    const delay = `${(rowIndex * TOTAL_COLS + colIdx) * 3}ms`;

    return (
      <button
        key={key}
        className={`seat ${status}`}
        disabled={status === 'occupied'}
        style={{ animationDelay: delay }}
        onClick={() => onToggleSeat(key, isVip)}
        title={`Row ${row} · ${section === 'L' ? 'Left' : section === 'C' ? 'Center' : 'Right'} ${colNumber}${isVip ? ' · VIP' : ''}`}
      />
    );
  };

  // Calculate stats for a mobile zone
  const getZoneStats = (zone) => {
    let total = 0, avail = 0, sel = 0;
    zone.rows.forEach(row => {
      zone.sections.forEach(sec => {
        for (let c = 1; c <= zone.cols; c++) {
          const key = seatKey(row, sec, c);
          total++;
          if (!occupiedSeats.has(key)) avail++;
          if (selectedSeats.includes(key)) sel++;
        }
      });
    });
    return { total, avail, sel };
  };

  // Render mini dots for zone card representation
  const renderZoneDots = (zone) => {
    const stats = getZoneStats(zone);
    const dots = [];
    const dotCount = zone.wide ? 16 : 8;
    const ratio = dotCount / stats.total;
    const selDots = Math.round(stats.sel * ratio);
    const occDots = Math.round((stats.total - stats.avail) * ratio);
    const availDots = dotCount - selDots - occDots;

    for (let i = 0; i < selDots && i < dotCount; i++) {
      dots.push(<div key={`sel-${i}`} className="dot sel" />);
    }
    for (let i = 0; i < occDots && (dots.length < dotCount); i++) {
      dots.push(<div key={`occ-${i}`} className="dot occ" />);
    }
    while (dots.length < dotCount) {
      dots.push(<div key={`avail-${dots.length}`} className="dot" />);
    }

    return dots;
  };

  return (
    <div className="map-container">
      {/* ── Screen ── */}
      <div className="screen-wrap">
        <div className="screen"></div>
        <div className="screen-label">Screen</div>
      </div>

      {/* ── Full Seat Map (Desktop / Tablet) ── */}
      <div id="fullMap">
        <div className="cinema-grid">
          {ROWS.map((row, ri) => {
            const isVip = VIP_ROWS.has(row);
            const rowElements = [];

            // Row gap after row groups
            const insertGap = ri > 0 && ri % 5 === 0;

            const rowContent = (
              <div key={row} className="seat-row">
                <div className="row-label">{row}</div>
                
                {/* Left section */}
                <div className="seat-section">
                  {Array.from({ length: LEFT_COLS }, (_, i) => renderSeat(row, 'L', i + 1, ri))}
                </div>

                {/* Left Aisle */}
                <div className="aisle" />

                {/* Center section */}
                <div className="seat-section">
                  {Array.from({ length: CENTER_COLS }, (_, i) => renderSeat(row, 'C', i + 1, ri))}
                </div>

                {/* Right Aisle */}
                <div className="aisle" />

                {/* Right section */}
                <div className="seat-section">
                  {Array.from({ length: RIGHT_COLS }, (_, i) => renderSeat(row, 'R', i + 1, ri))}
                </div>
              </div>
            );

            if (insertGap) {
              rowElements.push(<div key={`gap-${ri}`} className="seat-row-gap" />);
            }
            rowElements.push(rowContent);
            return rowElements;
          })}
        </div>
      </div>

      {/* ── Sector Map Overview (Mobile) ── */}
      <div id="sectorMap" style={{ display: activeZone ? 'none' : '' }}>
        <div className="sector-grid">
          {ZONES.map((zone) => {
            const stats = getZoneStats(zone);
            return (
              <div
                key={zone.id}
                className={`sector-zone ${zone.wide ? 'wide' : ''}`}
                onClick={() => setActiveZone(zone)}
              >
                <div className="zone-dots">
                  {renderZoneDots(zone)}
                </div>
                <div className="zone-label">{zone.label}</div>
                <div className="zone-avail">{stats.avail} free</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Zoomed Sector View (Mobile) ── */}
      {activeZone && (
        <div id="zoomedSector" style={{ display: 'block' }}>
          <div className="zoom-header">
            <button className="back-btn" onClick={() => setActiveZone(null)}>
              ← Back
            </button>
            <span className="zoom-title">{activeZone.label}</span>
          </div>
          <div className="cinema-grid">
            {activeZone.rows.map((row, ri) => (
              <div key={row} className="seat-row">
                <div className="row-label">{row}</div>
                <div className="seat-section">
                  {Array.from({ length: activeZone.cols }, (_, i) => 
                    renderSeat(row, activeZone.sections[0], i + 1, ri)
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Legend ── */}
      <div className="legend">
        <div className="legend-item">
          <div className="legend-dot" style={{ background: 'var(--available)' }} />
          Available
        </div>
        <div className="legend-item">
          <div className="legend-dot" style={{ background: 'var(--vip)' }} />
          VIP Recliner
        </div>
        <div className="legend-item">
          <div className="legend-dot" style={{ background: 'var(--selected)' }} />
          Selected
        </div>
        <div className="legend-item">
          <div className="legend-dot" style={{ background: 'var(--occupied)' }} />
          Occupied
        </div>
      </div>
    </div>
  );
}
