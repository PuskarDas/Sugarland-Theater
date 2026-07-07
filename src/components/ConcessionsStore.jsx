import React from 'react';
import popcornImg from '../assets/popcorn.jpg';

export const CONCESSIONS = [
  {
    id: 'popcorn',
    name: 'Popcorn Combo Deluxe',
    description: 'Freshly popped warm buttery popcorn, ice-cold fountain drink, and a box of premium chocolates.',
    price: 8.00,
    image: popcornImg
  },
  {
    id: 'nachos',
    name: 'Nachos Deluxe',
    description: 'Crispy tortilla chips served with hot liquid cheese sauce and pickled sliced jalapeños.',
    price: 6.00,
    // fallback stylized card styling since we only generated one image
    image: 'linear-gradient(135deg, #e65c00, #f9d423)'
  },
  {
    id: 'soda',
    name: 'Soda Fountain Large',
    description: 'A giant cup of refreshing, ice-cold soda of your choice (Cola, Sprite, Fanta, or Dr. Pepper).',
    price: 4.50,
    image: 'linear-gradient(135deg, #00c6ff, #0072ff)'
  },
  {
    id: 'candy',
    name: 'Sweet Cravings Bundle',
    description: 'A sweet tooth special containing Sour Patch Kids, classic Red Twizzlers, and Peanut M&Ms.',
    price: 5.50,
    image: 'linear-gradient(135deg, #f857a6, #ff5858)'
  }
];

export default function ConcessionsStore({ cart, onUpdateQty, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal concessions-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>✕</button>
        <div className="modal-title" style={{ textAlign: 'left', marginBottom: '8px' }}>
          Concession Stand
        </div>
        <div className="modal-body" style={{ textAlign: 'left', marginBottom: '16px' }}>
          Enhance your movie experience with our fresh, delicious theater snacks and beverages!
        </div>

        <div className="concessions-grid">
          {CONCESSIONS.map((item) => {
            const qty = cart[item.id] || 0;
            const isGradient = item.image.startsWith('linear');

            return (
              <div key={item.id} className="concession-item">
                {isGradient ? (
                  <div
                    className="concession-img"
                    style={{ background: item.image }}
                  />
                ) : (
                  <div
                    className="concession-img"
                    style={{ backgroundImage: `url(${item.image})` }}
                  />
                )}
                <div className="concession-info">
                  <div className="concession-name">{item.name}</div>
                  <div className="concession-desc">{item.description}</div>
                  <div className="concession-price">${item.price.toFixed(2)}</div>
                </div>
                <div className="qty-ctrl">
                  <button
                    className="qty-btn"
                    disabled={qty === 0}
                    onClick={() => onUpdateQty(item.id, -1)}
                  >
                    −
                  </button>
                  <span className="qty-num">{qty}</span>
                  <button
                    className="qty-btn"
                    onClick={() => onUpdateQty(item.id, 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
          <button className="confirm-btn" style={{ width: 'auto', padding: '10px 24px' }} onClick={onClose}>
            Add to Order
          </button>
        </div>
      </div>
    </div>
  );
}
