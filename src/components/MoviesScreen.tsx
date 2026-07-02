import React, { useState, useMemo } from 'react';
import { INITIAL_MOVIES } from '../data';
import { Movie } from '../types';

interface MoviesScreenProps {
  onSelectMovie: (movie: Movie) => void;
  onNavigateToView: (view: string) => void;
}

export default function MoviesScreen({ onSelectMovie, onNavigateToView }: MoviesScreenProps) {
  const [selectedLocation, setSelectedLocation] = useState('Hyderabad');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Hero slider active item index state
  const [heroIndex, setHeroIndex] = useState(0);

  const locations = ['Hyderabad', 'Mumbai', 'Bengaluru', 'Delhi', 'Chennai'];
  const categories = ['All', 'Action', 'Comedy', 'Thriller', 'Drama', 'Sci-Fi'];

  // Hero carousel items (trending/blockbusters)
  const heroMovies = useMemo(() => {
    return INITIAL_MOVIES.filter(m => !m.comingSoon && (m.id === 'pushpa-2' || m.id === 'salaar'));
  }, []);

  // Filter movies
  const filteredNowShowing = useMemo(() => {
    return INITIAL_MOVIES.filter(movie => {
      if (movie.comingSoon) return false;
      
      const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            movie.genre.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || 
                              movie.genre.toLowerCase().includes(selectedCategory.toLowerCase());
                              
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const comingSoonMovies = useMemo(() => {
    return INITIAL_MOVIES.filter(m => m.comingSoon);
  }, []);

  return (
    <div className="w-full max-w-5xl mx-auto px-5 pt-4 pb-28">
      {/* Search and Navigation Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pt-2">
        {/* Location Selector */}
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary">location_on</span>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="bg-transparent border-none text-sm font-semibold font-display text-on-surface focus:ring-0 cursor-pointer pr-8"
          >
            {locations.map((loc) => (
              <option key={loc} value={loc} className="bg-surface-container text-on-surface">
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* Real-time search */}
        <div className="relative flex-grow max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/70">
            search
          </span>
          <input
            type="text"
            placeholder="Search movies, genres, formats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface-container-low border border-outline-variant/30 rounded-full py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary text-on-surface placeholder:text-on-surface-variant/50 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          )}
        </div>
      </div>

      {/* Hero Carousel */}
      <section className="relative mb-8">
        <div className="relative w-full h-[320px] md:h-[380px] rounded-2xl overflow-hidden glass-card group">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-10 pointer-events-none"></div>
          
          {/* Slide item */}
          {heroMovies.length > 0 && (
            <div className="w-full h-full relative">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src={heroMovies[heroIndex].image}
                alt={heroMovies[heroIndex].title}
              />
              <div className="absolute bottom-0 left-0 p-6 z-20 w-full md:max-w-2xl">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-secondary text-on-secondary-container px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                    {heroMovies[heroIndex].tag || 'Mega Blockbuster'}
                  </span>
                  <span className="text-white/80 text-xs">• {heroMovies[heroIndex].duration}</span>
                </div>
                <h2 className="font-display font-extrabold text-2xl md:text-3xl leading-tight mb-2 text-white">
                  {heroMovies[heroIndex].title}
                </h2>
                <p className="text-xs text-on-surface-variant line-clamp-2 mb-4 max-w-md">
                  {heroMovies[heroIndex].synopsis}
                </p>
                <button
                  onClick={() => onSelectMovie(heroMovies[heroIndex])}
                  className="bg-secondary hover:bg-secondary-container text-on-primary font-bold px-6 py-2.5 rounded-full cinema-glow active:scale-95 transition-all text-xs font-display cursor-pointer"
                >
                  Book Now
                </button>
              </div>
            </div>
          )}

          {/* Nav arrows */}
          <button
            onClick={() => setHeroIndex((prev) => (prev === 0 ? heroMovies.length - 1 : prev - 1))}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center text-white z-20 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">arrow_back</span>
          </button>
          <button
            onClick={() => setHeroIndex((prev) => (prev === heroMovies.length - 1 ? 0 : prev + 1))}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center text-white z-20 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center gap-1.5 mt-3">
          {heroMovies.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === heroIndex ? 'w-6 bg-secondary' : 'w-2 bg-outline-variant'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Categories / Genres Chips */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-bold text-lg">Categories</h3>
          <span className="text-secondary text-xs font-semibold hover:underline cursor-pointer">
            View All
          </span>
        </div>
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all duration-150 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-secondary border-secondary text-on-secondary-container font-bold shadow-[0_0_10px_rgba(245,158,11,0.25)]'
                  : 'glass-card border-white/5 text-on-surface-variant hover:bg-white/5'
              }`}
            >
              {cat === 'All' ? '🍿 All Genres' : cat}
            </button>
          ))}
        </div>
      </section>

      {/* Now Showing Grid */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-bold text-lg">Now Showing</h3>
          <span className="text-xs text-on-surface-variant">
            In <span className="text-secondary font-semibold">{selectedLocation}</span>
          </span>
        </div>

        {filteredNowShowing.length === 0 ? (
          <div className="text-center py-10 glass-card rounded-2xl border border-white/5">
            <span className="material-symbols-outlined text-4xl text-on-surface-variant/40 mb-2">search_off</span>
            <p className="text-sm text-on-surface-variant">No movies matches your search or category selection.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
            {filteredNowShowing.map((movie) => (
              <div
                key={movie.id}
                onClick={() => onSelectMovie(movie)}
                className="group cursor-pointer flex flex-col"
              >
                <div className="aspect-[2/3] rounded-xl overflow-hidden glass-card relative mb-3 border border-white/5 shadow-lg">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src={movie.image}
                    alt={movie.title}
                    referrerPolicy="no-referrer"
                  />
                  {/* Rating Badge */}
                  <div className="absolute top-2.5 right-2.5 bg-black/75 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 border border-white/10 shadow-sm">
                    <span className="material-symbols-outlined text-secondary text-[12px] fill-current">star</span>
                    <span className="text-[10px] font-bold text-white">{movie.rating.toFixed(1)}</span>
                  </div>
                  {/* Format Badge */}
                  <div className="absolute bottom-2.5 left-2.5 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[9px] font-extrabold text-white/90 border border-white/5">
                    {movie.format}
                  </div>
                </div>
                <h4 className="font-display font-bold text-sm text-on-surface truncate group-hover:text-secondary transition-colors">
                  {movie.title}
                </h4>
                <p className="text-[11px] text-on-surface-variant/80 truncate">
                  {movie.genre} • {movie.duration}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Coming Soon - Bento Layout */}
      <section className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-bold text-lg">Coming Soon</h3>
          <span className="text-xs text-on-surface-variant">Expected Next Month</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Main big bento tile */}
          {comingSoonMovies.length > 0 && (
            <div className="md:col-span-1 relative rounded-2xl overflow-hidden h-[180px] md:h-auto md:aspect-square glass-card border border-white/5 group">
              <img
                className="w-full h-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105"
                src={comingSoonMovies[0].image}
                alt={comingSoonMovies[0].title}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent z-10"></div>
              <div className="absolute inset-0 flex flex-col justify-end p-5 z-20">
                <span className="text-[10px] text-secondary font-bold uppercase mb-1 tracking-wider">
                  Releasing {comingSoonMovies[0].releaseDate}
                </span>
                <h5 className="font-display font-bold text-base text-white mb-1">
                  {comingSoonMovies[0].title}
                </h5>
                <p className="text-[10px] text-on-surface-variant line-clamp-2 max-w-xs">
                  {comingSoonMovies[0].synopsis}
                </p>
              </div>
            </div>
          )}

          {/* Secondary bento rows */}
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {comingSoonMovies.slice(1, 3).map((movie) => (
              <div
                key={movie.id}
                className="relative rounded-2xl overflow-hidden h-[130px] sm:h-auto sm:aspect-[4/3] glass-card border border-white/5 group"
              >
                <img
                  className="w-full h-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105"
                  src={movie.image}
                  alt={movie.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent z-10"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-4 z-20">
                  <span className="text-[9px] text-secondary font-bold uppercase mb-0.5 tracking-wider">
                    Expected {movie.releaseDate}
                  </span>
                  <h5 className="font-display font-bold text-sm text-white mb-0.5 truncate">
                    {movie.title}
                  </h5>
                  <p className="text-[10px] text-on-surface-variant line-clamp-1">
                    {movie.genre}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
