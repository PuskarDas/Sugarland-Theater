import React from 'react';
import interstellarPoster from '../assets/interstellar.jpg';
import dunePoster from '../assets/dune.jpg';
import oppenheimerPoster from '../assets/oppenheimer.jpg';

export const MOVIES = [
  {
    id: 'interstellar',
    title: "Interstellar: Director's Cut",
    poster: interstellarPoster,
    genre: 'Sci-Fi · Drama',
    rating: 'PG-13',
    duration: '2h 49m',
    screen: 'Screen 3',
    showtimes: [
      { id: '1', time: '6:30 PM', label: 'Today · May 2' },
      { id: '2', time: '9:15 PM', label: 'Today · May 2' },
      { id: '3', time: '11:00 AM', label: 'Sat · May 3' },
      { id: '4', time: '2:45 PM', label: 'Sat · May 3' }
    ],
    // Default occupied seats for Interstellar
    occupiedSeats: [
      'A-L2','A-L3','A-C5','A-C6','A-C7','A-R1',
      'B-L1','B-L4','B-C3','B-C4','B-C9','B-R2','B-R3',
      'C-C2','C-C5','C-C6','C-C7','C-C8','C-R4',
      'D-L2','D-L3','D-C1','D-C4','D-C5','D-C6','D-R1','D-R2',
      'E-C3','E-C4','E-C5','E-C6','E-C7','E-C8','E-R3',
      'F-L1','F-L2','F-C2','F-C3','F-C6','F-C7','F-R2',
      'G-C1','G-C2','G-C3','G-C4','G-C5','G-C6','G-C7','G-C8','G-L3','G-R3',
      'H-L1','H-L2','H-L3','H-L4','H-C2','H-C3','H-C6','H-R1','H-R4',
      'I-C1','I-C2','I-C3','I-C4','I-C5','I-C6','I-C7','I-C8',
      'J-L2','J-C3','J-C4','J-C5','J-R2',
      'K-L1','K-L3','K-C2','K-C7','K-R1','K-R3',
      'L-C3','L-C4','L-C5','L-C6',
      'M-L2','M-C2','M-C7','M-R2',
      'N-C4','N-C5',
    ]
  },
  {
    id: 'dune',
    title: "Dune: Part Two",
    poster: dunePoster,
    genre: 'Sci-Fi · Adventure',
    rating: 'PG-13',
    duration: '2h 46m',
    screen: 'IMAX Laser',
    showtimes: [
      { id: '1', time: '1:00 PM', label: 'Today · May 2' },
      { id: '2', time: '4:30 PM', label: 'Today · May 2' },
      { id: '3', time: '8:00 PM', label: 'Today · May 2' },
      { id: '4', time: '11:15 PM', label: 'Sat · May 3' }
    ],
    // Default occupied seats for Dune
    occupiedSeats: [
      'A-C1','A-C2','A-C7','A-C8',
      'B-L2','B-R2','B-C5','B-C6',
      'C-L1','C-L2','C-R3','C-R4','C-C1','C-C2','C-C3',
      'D-L3','D-R3','D-C4','D-C5','D-C6',
      'E-L1','E-R1','E-C7','E-C8','E-C9','E-R2',
      'F-C4','F-C5','F-C6',
      'G-L2','G-R2','G-C3','G-C4','G-C5','G-C6',
      'H-L3','H-C4','H-C5','H-R3',
      'I-L1','I-L2','I-R1','I-R2','I-C5','I-C6',
      'J-C1','J-C2','J-C7','J-C8','J-L1','J-R1',
      'K-C3','K-C4','K-C5','K-C6',
      'L-L2','L-R2','L-C4','L-C5',
      'M-C3','M-C6',
      'N-C4','N-C5',
    ]
  },
  {
    id: 'oppenheimer',
    title: "Oppenheimer",
    poster: oppenheimerPoster,
    genre: 'Biography · Drama',
    rating: 'R',
    duration: '3h 00m',
    screen: 'Screen 1',
    showtimes: [
      { id: '1', time: '12:00 PM', label: 'Today · May 2' },
      { id: '2', time: '3:45 PM', label: 'Today · May 2' },
      { id: '3', time: '7:30 PM', label: 'Today · May 2' },
      { id: '4', time: '11:00 PM', label: 'Sat · May 3' }
    ],
    // Default occupied seats for Oppenheimer
    occupiedSeats: [
      'A-L1','A-R4','A-C3','A-C4','A-C5',
      'B-L2','B-L3','B-R2','B-R3','B-C4','B-C5',
      'C-L1','C-R1','C-C5','C-C6',
      'D-C3','D-C4','D-C5','D-C6','D-L2','D-R2',
      'E-C1','E-C2','E-C7','E-C8','E-L4','E-R4',
      'F-L1','F-L2','F-C4','F-C5','F-R1','F-R2',
      'G-C2','G-C3','G-C4','G-C5','G-C6','G-C7',
      'H-L2','H-L3','H-R2','H-R3','H-C3','H-C4','H-C5','H-C6',
      'I-C1','I-C8','I-L1','I-R4',
      'J-L3','J-R3','J-C4','J-C5',
      'K-C2','K-C7','K-L2','K-R2',
      'L-C4','L-C5',
      'M-L1','M-R1','M-C4','M-C5',
      'N-C3','N-C4','N-C5','N-C6',
    ]
  }
];

export default function MovieCarousel({ activeMovie, onSelectMovie }) {
  return (
    <div className="carousel-container">
      <span className="carousel-label">Now Showing</span>
      <div className="carousel-wrapper">
        {MOVIES.map((movie) => {
          const isActive = activeMovie.id === movie.id;
          return (
            <div
              key={movie.id}
              className={`movie-card ${isActive ? 'active' : ''}`}
              onClick={() => onSelectMovie(movie)}
            >
              <div
                className="movie-card-poster"
                style={{ backgroundImage: `url(${movie.poster})` }}
              />
              <div className="movie-card-details">
                <div className="movie-card-title">{movie.title}</div>
                <div className="movie-card-genre">{movie.genre}</div>
                <div className="movie-card-rating">
                  <span style={{
                    background: 'rgba(255,255,255,0.08)',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    fontSize: '0.62rem',
                    fontWeight: 600,
                    border: '1px solid rgba(255,255,255,0.1)'
                  }}>
                    {movie.rating}
                  </span>
                  <span>{movie.duration}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
