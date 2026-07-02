import React, { useState } from 'react';
import { INITIAL_THEATERS } from '../data';
import { Movie, Theater, Showtime } from '../types';

interface ShowtimesScreenProps {
  movie: Movie;
  onBack: () => void;
  onSelectShowtime: (theater: Theater, showtime: Showtime, date: string) => void;
}

export default function ShowtimesScreen({ movie, onBack, onSelectShowtime }: ShowtimesScreenProps) {
  const dates = [
    { day: 'MON', date: '15', full: '15 Oct, 2026' },
    { day: 'TUE', date: '16', full: '16 Oct, 2026' },
    { day: 'WED', date: '17', full: '17 Oct, 2026' },
    { day: 'THU', date: '18', full: '18 Oct, 2026' },
    { day: 'FRI', date: '19', full: '19 Oct, 2026' },
    { day: 'SAT', date: '20', full: '20 Oct, 2026' },
    { day: 'SUN', date: '21', full: '21 Oct, 2026' },
  ];

  const [activeDateIndex, setActiveDateIndex] = useState(0);

  return (
    <div className="w-full max-w-4xl mx-auto px-5 pt-4 pb-28">
      {/* Top Header Navigation */}
      <header className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/5 transition-colors cursor-pointer text-on-surface"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div>
            <h1 className="font-display font-bold text-lg md:text-xl text-on-surface leading-tight">
              {movie.title}
            </h1>
            <p className="text-xs text-on-surface-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-[12px] text-secondary">location_on</span>
              Hyderabad • {movie.genre}
            </p>
          </div>
        </div>
      </header>

      {/* Date Chip Selector (Sticky-style) */}
      <section className="mb-6 overflow-x-auto no-scrollbar py-2 border-b border-white/5">
        <div className="flex gap-3">
          {dates.map((d, index) => {
            const isActive = index === activeDateIndex;
            return (
              <button
                key={d.date}
                onClick={() => setActiveDateIndex(index)}
                className={`flex-shrink-0 w-16 h-20 rounded-2xl flex flex-col items-center justify-center transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-br from-secondary-container to-secondary text-on-secondary-container shadow-[0_4px_15px_rgba(225,29,72,0.3)]'
                    : 'bg-white/5 border border-white/10 text-on-surface-variant hover:bg-white/10'
                }`}
              >
                <span className={`text-[10px] font-semibold tracking-wide ${isActive ? 'opacity-90' : 'text-on-surface-variant'}`}>
                  {d.day}
                </span>
                <span className={`font-display font-bold text-lg ${isActive ? 'text-on-secondary-fixed' : 'text-on-surface'}`}>
                  {d.date}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Theater listings */}
      <section className="space-y-4">
        {INITIAL_THEATERS.map((theater) => (
          <div key={theater.id} className="glass-card rounded-2xl p-4 flex flex-col gap-4 border border-white/5">
            {/* Theater Info */}
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-bold text-sm md:text-base text-on-surface">
                    {theater.name}
                  </h3>
                  {theater.isPopular && (
                    <span className="material-symbols-outlined text-secondary text-[16px] fill-current">stars</span>
                  )}
                  {theater.tags?.map((t) => (
                    <span key={t} className="bg-secondary/15 text-secondary text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-on-surface-variant/80 flex items-center gap-1 mt-1">
                  {theater.location} • {theater.distance}
                </p>
              </div>
              <button
                onClick={() => alert(`Details for ${theater.name}: Located at ${theater.location}. Distance ${theater.distance}. Equipped with premium laser projection.`)}
                className="p-1.5 bg-white/5 rounded-full hover:bg-white/10 text-on-surface-variant transition-colors"
              >
                <span className="material-symbols-outlined text-sm">info</span>
              </button>
            </div>

            {/* Showtimes slots */}
            <div className="flex flex-wrap gap-2.5">
              {theater.showtimes.map((st) => {
                const isSoldOut = st.status === 'sold_out';
                return (
                  <button
                    key={st.id}
                    disabled={isSoldOut}
                    onClick={() => onSelectShowtime(theater, st, dates[activeDateIndex].full)}
                    className={`px-4 py-2.5 border rounded-xl flex flex-col items-center min-w-[100px] transition-all cursor-pointer ${
                      isSoldOut
                        ? 'border-white/5 bg-transparent opacity-30 cursor-not-allowed'
                        : 'border-white/10 hover:border-secondary hover:bg-secondary/10'
                    }`}
                  >
                    <span className="text-xs font-bold text-on-surface">{st.time}</span>
                    <span
                      className={`text-[9px] uppercase font-bold mt-1 tracking-wider ${
                        isSoldOut
                          ? 'text-red-400'
                          : st.status === 'filling_fast'
                          ? 'text-secondary'
                          : 'text-green-400'
                      }`}
                    >
                      {st.status === 'sold_out'
                        ? 'Sold Out'
                        : st.status === 'filling_fast'
                        ? 'Filling Fast'
                        : 'Available'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Showing indicators */}
        <div className="py-6 flex flex-col items-center gap-2 text-on-surface-variant/70">
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center animate-bounce">
            <span className="material-symbols-outlined text-sm">expand_more</span>
          </div>
          <p className="text-xs">Showing 5 of 5 theaters</p>
        </div>
      </section>

      {/* Booking Floating Layer ("Friends are booking") */}
      <div className="fixed bottom-24 left-5 right-5 z-40 pointer-events-none flex justify-center">
        <div className="glass-card rounded-full px-5 py-2.5 flex items-center gap-3 border border-secondary/20 shadow-xl pointer-events-auto">
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full border-2 border-surface bg-red-400 flex items-center justify-center text-[8px] font-bold text-white">JD</div>
            <div className="w-6 h-6 rounded-full border-2 border-surface bg-secondary flex items-center justify-center text-[8px] font-bold text-on-primary">KS</div>
            <div className="w-6 h-6 rounded-full border-2 border-surface bg-primary flex items-center justify-center text-[8px] font-bold text-on-primary">+12</div>
          </div>
          <p className="text-[10px] text-on-surface whitespace-nowrap">Your friends are actively booking tickets!</p>
        </div>
      </div>
    </div>
  );
}
