import React, { useState } from 'react';
import { Movie, Theater, Showtime } from '../types';

interface SeatSelectionScreenProps {
  movie: Movie;
  theater: Theater;
  showtime: Showtime;
  date: string;
  onBack: () => void;
  onConfirmSeats: (seats: string[], totalSeatPrice: number) => void;
}

interface SeatState {
  id: string; // e.g. "A5"
  row: string;
  num: number;
  tier: 'Platinum' | 'Gold' | 'Silver';
  price: number;
  status: 'available' | 'selected' | 'occupied';
}

export default function SeatSelectionScreen({
  movie,
  theater,
  showtime,
  date,
  onBack,
  onConfirmSeats,
}: SeatSelectionScreenProps) {
  // Generate initial seat map structure
  const initializeSeats = (): SeatState[] => {
    const list: SeatState[] = [];
    
    // Platinum Rows: A, B (price: 350)
    ['A', 'B'].forEach((row) => {
      for (let i = 1; i <= 11; i++) {
        const isOccupied = row === 'A' && (i === 6 || i === 7);
        list.push({
          id: `${row}${i}`,
          row,
          num: i,
          tier: 'Platinum',
          price: 350,
          status: isOccupied ? 'occupied' : 'available'
        });
      }
    });

    // Gold Rows: C, D, E (price: 200)
    ['C', 'D', 'E'].forEach((row) => {
      for (let i = 1; i <= 11; i++) {
        const isOccupied = (row === 'C' && i === 5) || (row === 'D' && (i === 4 || i === 7 || i === 10)) || (row === 'E' && (i === 1 || i === 2 || i === 11));
        list.push({
          id: `${row}${i}`,
          row,
          num: i,
          tier: 'Gold',
          price: 200,
          status: isOccupied ? 'occupied' : 'available'
        });
      }
    });

    // Silver Rows: F, G (price: 150)
    ['F', 'G'].forEach((row) => {
      for (let i = 1; i <= 11; i++) {
        const isOccupied = (row === 'F' && (i === 5 || i === 8)) || (row === 'G' && (i === 1 || i === 3 || i === 4));
        list.push({
          id: `${row}${i}`,
          row,
          num: i,
          tier: 'Silver',
          price: 150,
          status: isOccupied ? 'occupied' : 'available'
        });
      }
    });

    return list;
  };

  const [seats, setSeats] = useState<SeatState[]>(initializeSeats);

  const handleSeatClick = (seatId: string) => {
    setSeats((prev) =>
      prev.map((s) => {
        if (s.id === seatId) {
          if (s.status === 'occupied') return s;
          return {
            ...s,
            status: s.status === 'selected' ? 'available' : 'selected'
          };
        }
        return s;
      })
    );
  };

  // Derived Values
  const selectedSeats = seats.filter((s) => s.status === 'selected');
  const selectedSeatCodes = selectedSeats.map((s) => s.id);
  const totalCost = selectedSeats.reduce((sum, s) => sum + s.price, 0);

  const handleProceed = () => {
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat to continue.");
      return;
    }
    onConfirmSeats(selectedSeatCodes, totalCost);
  };

  const renderSeatRow = (rowChar: string, tier: 'Platinum' | 'Gold' | 'Silver') => {
    const rowSeats = seats.filter((s) => s.row === rowChar);
    return (
      <div className="flex items-center gap-2.5 justify-center">
        {/* Row Letter */}
        <div className="w-5 text-right text-[10px] font-bold text-on-surface-variant font-display">{rowChar}</div>
        
        {/* Seats Grid */}
        <div className="flex gap-2">
          {rowSeats.map((seat) => {
            const isSelected = seat.status === 'selected';
            const isOccupied = seat.status === 'occupied';
            return (
              <button
                key={seat.id}
                disabled={isOccupied}
                onClick={() => handleSeatClick(seat.id)}
                className={`w-7 h-7 rounded-md text-[9px] font-semibold flex items-center justify-center transition-all ${
                  isOccupied
                    ? 'bg-error-container/30 border border-error/20 text-error/40 cursor-not-allowed'
                    : isSelected
                    ? 'bg-secondary text-on-secondary-container border border-secondary shadow-[0_0_10px_rgba(225,29,72,0.5)] scale-105 font-bold'
                    : 'bg-surface-container-highest border border-white/5 text-on-surface-variant hover:border-secondary-container'
                }`}
                title={`${seat.id} (${seat.tier} - ₹${seat.price})`}
              >
                {seat.num}
              </button>
            );
          })}
        </div>

        {/* Row Letter right */}
        <div className="w-5 text-left text-[10px] font-bold text-on-surface-variant font-display">{rowChar}</div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-5 pt-4 pb-28">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/5 transition-colors cursor-pointer text-on-surface"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div>
            <h1 className="font-display font-bold text-base md:text-lg text-on-surface">
              {theater.name}
            </h1>
            <p className="text-xs text-on-surface-variant">
              {movie.title} • {date} • {showtime.time}
            </p>
          </div>
        </div>
      </header>

      {/* Screen Curved Line */}
      <section className="mb-14 flex flex-col items-center">
        {/* Curved gold line mimicking cinema screen projection */}
        <div className="relative w-4/5 h-[8px] bg-gradient-to-b from-secondary to-transparent rounded-full shadow-[0_0_18px_rgba(225,29,72,0.7)] mb-3"></div>
        <span className="font-display text-[10px] text-outline uppercase tracking-[0.3em] font-semibold">
          Cinema Screen This Way
        </span>
      </section>

      {/* Interactive Seat map */}
      <div className="space-y-6 overflow-x-auto no-scrollbar pb-8">
        <div className="min-w-[420px] space-y-8 px-2">
          {/* Platinum Tier (A, B) */}
          <div className="space-y-2">
            <div className="flex justify-between items-center px-4 border-b border-white/5 pb-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-secondary">
                Platinum • ₹350
              </span>
            </div>
            <div className="space-y-2">
              {renderSeatRow('A', 'Platinum')}
              {renderSeatRow('B', 'Platinum')}
            </div>
          </div>

          {/* Gold Tier (C, D, E) */}
          <div className="space-y-2">
            <div className="flex justify-between items-center px-4 border-b border-white/5 pb-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-secondary-container">
                Gold • ₹200
              </span>
            </div>
            <div className="space-y-2">
              {renderSeatRow('C', 'Gold')}
              {renderSeatRow('D', 'Gold')}
              {renderSeatRow('E', 'Gold')}
            </div>
          </div>

          {/* Silver Tier (F, G) */}
          <div className="space-y-2">
            <div className="flex justify-between items-center px-4 border-b border-white/5 pb-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-outline">
                Silver • ₹150
              </span>
            </div>
            <div className="space-y-2">
              {renderSeatRow('F', 'Silver')}
              {renderSeatRow('G', 'Silver')}
            </div>
          </div>
        </div>
      </div>

      {/* Legend indicator bar */}
      <div className="flex justify-center gap-6 py-4 glass-panel rounded-xl border border-white/5 mt-4 mb-8">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-surface-container-highest border border-white/5"></div>
          <span className="text-xs text-on-surface-variant font-medium">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-secondary shadow-[0_0_8px_rgba(225,29,72,0.4)]"></div>
          <span className="text-xs text-on-surface-variant font-medium">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-error-container/30 border border-error/20"></div>
          <span className="text-xs text-on-surface-variant font-medium">Occupied</span>
        </div>
      </div>

      {/* Pricing summary footer */}
      <footer className="fixed bottom-0 left-0 right-0 z-50 bg-surface-container/85 backdrop-blur-md border-t border-white/5 shadow-[0_-10px_25px_rgba(0,0,0,0.5)] h-24 flex items-center px-6 max-w-5xl mx-auto rounded-t-xl">
        <div className="flex-1">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display font-extrabold text-2xl text-on-surface">₹{totalCost}</span>
            <span className="text-xs text-on-surface-variant">for {selectedSeats.length} seats</span>
          </div>
          <p className="text-[11px] text-secondary font-bold truncate max-w-[200px]">
            {selectedSeats.length > 0 ? `${selectedSeatCodes.join(', ')} selected` : 'Select your seats'}
          </p>
        </div>
        <button
          onClick={handleProceed}
          className="bg-secondary hover:bg-secondary-container text-on-primary-container font-display text-sm font-bold px-6 py-3 rounded-xl shadow-[0_0_20px_rgba(225,29,72,0.3)] hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg">fastfood</span>
          <span>Book Snacks</span>
        </button>
      </footer>
    </div>
  );
}
