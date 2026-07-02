import React, { useState, useEffect } from 'react';
import { UserProfile, Movie, Theater, Showtime, Booking, CartItem } from './types';
import {
  getCurrentUser,
  logoutUser,
  createBooking,
  syncOfflineData,
  addSystemLog
} from './lib/firebaseService';

// Screens
import WelcomeScreen from './components/WelcomeScreen';
import MoviesScreen from './components/MoviesScreen';
import ShowtimesScreen from './components/ShowtimesScreen';
import SeatSelectionScreen from './components/SeatSelectionScreen';
import SnacksScreen from './components/SnacksScreen';
import TicketScreen from './components/TicketScreen';
import ProfilePanel from './components/ProfilePanel';

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [currentView, setCurrentView] = useState<string>('movies'); // 'movies' | 'tickets' | 'snacks' | 'profile' | 'showtimes' | 'seats' | 'confirmation'

  // Booking Progression State
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [selectedTheater, setSelectedTheater] = useState<Theater | null>(null);
  const [selectedShowtime, setSelectedShowtime] = useState<Showtime | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [totalSeatPrice, setTotalSeatPrice] = useState<number>(0);
  
  // Confirmed booking for receipt display
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  // Network Connectivity
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Check login on load
  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setCurrentUser(user);
      addSystemLog('info', `Automated session login restored for ${user.email}`);
    } else {
      addSystemLog('info', 'No persistent user session found. Showing Welcome Screen.');
    }

    // Register connectivity listeners
    const handleOnline = () => {
      setIsOnline(true);
      addSystemLog('sync', 'Network connection restored. Starting automated background sync process.');
      // Fully automated sync operation in background
      triggerAutoSync();
    };

    const handleOffline = () => {
      setIsOnline(false);
      addSystemLog('warning', 'Device network disconnected. Switched to offline-first local mode.');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const triggerAutoSync = async () => {
    try {
      const { syncedCount, errors } = await syncOfflineData();
      if (syncedCount > 0) {
        addSystemLog('sync', `Automated sync completed successfully. Synced ${syncedCount} records.`);
        alert(`Background network sync complete! Synced ${syncedCount} local bookings to cloud Firestore database.`);
      }
    } catch (err: any) {
      addSystemLog('error', `Automated background synchronization failed: ${err.message}`);
    }
  };

  const handleAuthSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    setCurrentView('movies');
  };

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
    setCurrentView('movies');
  };

  const handleSelectMovie = (movie: Movie) => {
    setSelectedMovie(movie);
    setCurrentView('showtimes');
    addSystemLog('info', `Selected movie: ${movie.title}. Showtimes loaded.`);
  };

  const handleSelectShowtime = (theater: Theater, showtime: Showtime, date: string) => {
    setSelectedTheater(theater);
    setSelectedShowtime(showtime);
    setSelectedDate(date);
    setCurrentView('seats');
    addSystemLog('info', `Selected theater: ${theater.name}, slot: ${showtime.time} on ${date}. Seat selection active.`);
  };

  const handleConfirmSeats = (seats: string[], price: number) => {
    setSelectedSeats(seats);
    setTotalSeatPrice(price);
    setCurrentView('snacks');
    addSystemLog('info', `Seats confirmed: ${seats.join(', ')}. Base cost: ₹${price}. Opening snack bar menu.`);
  };

  const handleConfirmOrder = async (cartItems: CartItem[], totalSnackPrice: number, couponDiscount = 0, couponCode = '') => {
    if (!currentUser || !selectedMovie || !selectedTheater || !selectedShowtime) return;

    try {
      addSystemLog('info', `Completing checkout. Applied Coupon: ${couponCode || 'None'} (Discount: ₹${couponDiscount}). Creating ticket receipt.`);
      
      const orderId = `BK${Math.floor(1000 + Math.random() * 9000)}`;
      const baseTotal = totalSeatPrice + totalSnackPrice;
      const finalPrice = Math.max(0, baseTotal - couponDiscount);

      const bookingRecord = await createBooking({
        userId: currentUser.uid,
        movieId: selectedMovie.id,
        movieTitle: selectedMovie.title,
        theaterName: selectedTheater.name,
        theaterLocation: selectedTheater.location,
        date: selectedDate,
        time: selectedShowtime.time,
        seats: selectedSeats,
        totalPrice: finalPrice,
        snacks: cartItems.map((c) => ({
          snackId: c.snack.id,
          name: c.snack.name,
          quantity: c.quantity,
          price: c.snack.price
        })),
        qrCode: orderId,
        orderId,
        couponCode: couponCode || undefined,
        couponDiscount: couponDiscount || undefined
      });

      setConfirmedBooking(bookingRecord);
      setCurrentView('confirmation');
    } catch (err: any) {
      addSystemLog('error', `Failed to create booking: ${err.message}`);
      alert(`Booking creation failed: ${err.message}`);
    }
  };

  const handleNavigateHome = () => {
    // Reset booking progression
    setSelectedMovie(null);
    setSelectedTheater(null);
    setSelectedShowtime(null);
    setSelectedDate('');
    setSelectedSeats([]);
    setTotalSeatPrice(0);
    setConfirmedBooking(null);
    setCurrentView('movies');
  };

  // If not logged in, force welcome login view
  if (!currentUser) {
    return <WelcomeScreen onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans selection:bg-secondary/30 relative flex flex-col justify-between">
      {/* Network offline status banner */}
      {!isOnline && (
        <div className="bg-error-container/40 border-b border-error/20 py-1.5 px-4 text-center text-xs text-error font-bold flex items-center justify-center gap-1.5 z-50">
          <span className="material-symbols-outlined text-sm">wifi_off</span>
          <span>Offline local mode. CINEPASS will auto-sync when network is restored.</span>
        </div>
      )}

      {/* Main Container Dynamic View Router */}
      <main className="flex-grow">
        {currentView === 'movies' && (
          <MoviesScreen
            onSelectMovie={handleSelectMovie}
            onNavigateToView={setCurrentView}
          />
        )}
        
        {currentView === 'showtimes' && selectedMovie && (
          <ShowtimesScreen
            movie={selectedMovie}
            onBack={() => setCurrentView('movies')}
            onSelectShowtime={handleSelectShowtime}
          />
        )}

        {currentView === 'seats' && selectedMovie && selectedTheater && selectedShowtime && (
          <SeatSelectionScreen
            movie={selectedMovie}
            theater={selectedTheater}
            showtime={selectedShowtime}
            date={selectedDate}
            onBack={() => setCurrentView('showtimes')}
            onConfirmSeats={handleConfirmSeats}
          />
        )}

        {currentView === 'snacks' && (
          <SnacksScreen
            totalSeatPrice={totalSeatPrice}
            onBack={() => setCurrentView('seats')}
            onConfirmOrder={handleConfirmOrder}
          />
        )}

        {currentView === 'confirmation' && confirmedBooking && (
          <TicketScreen
            booking={confirmedBooking}
            onNavigateHome={handleNavigateHome}
          />
        )}

        {currentView === 'profile' && (
          <ProfilePanel
            currentUser={currentUser}
            onLogout={handleLogout}
          />
        )}

        {/* Tickets Tab Summary */}
        {currentView === 'tickets' && (
          <div className="w-full max-w-xl mx-auto px-5 pt-8 pb-28 text-center space-y-6">
            <h2 className="font-display font-extrabold text-xl">Active Bookings</h2>
            <p className="text-xs text-on-surface-variant">Here are your active show tickets. Show QR code at screen entrance gate.</p>
            {confirmedBooking ? (
              <div
                onClick={() => setCurrentView('confirmation')}
                className="p-4 bg-surface-container rounded-xl border border-secondary/20 flex justify-between items-center cursor-pointer hover:bg-surface-container-high transition-colors text-left"
              >
                <div>
                  <h4 className="font-display font-bold text-sm text-on-surface">{confirmedBooking.movieTitle}</h4>
                  <p className="text-[11px] text-on-surface-variant mt-0.5">{confirmedBooking.theaterName} • {confirmedBooking.time}</p>
                </div>
                <span className="text-secondary font-bold text-xs">View Ticket →</span>
              </div>
            ) : (
              <div className="py-12 glass-card rounded-2xl border border-white/5 text-center">
                <span className="material-symbols-outlined text-4xl text-on-surface-variant/40 mb-2">confirmation_number</span>
                <p className="text-sm text-on-surface-variant">No active movie bookings found.</p>
                <button
                  onClick={() => setCurrentView('movies')}
                  className="mt-4 px-4 py-2 bg-secondary text-on-primary font-bold text-xs rounded-lg cursor-pointer"
                >
                  Browse Now Showing
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Persistent Glassy Bottom Navigation Bar */}
      {currentView !== 'showtimes' && currentView !== 'seats' && currentView !== 'snacks' && currentView !== 'confirmation' && (
        <nav className="fixed bottom-0 left-0 right-0 z-40 bg-surface-container/80 backdrop-blur-3xl rounded-t-2xl border-t border-white/5 shadow-[0_-10px_25px_rgba(0,0,0,0.5)]">
          <div className="flex justify-around items-center h-20 px-4 max-w-md mx-auto">
            {/* View: Movies */}
            <button
              onClick={() => setCurrentView('movies')}
              className={`flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                currentView === 'movies'
                  ? "text-secondary font-bold after:content-[''] after:w-1.5 after:h-1.5 after:bg-secondary after:rounded-full"
                  : 'text-outline hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === 'movies' ? "'FILL' 1" : "'FILL' 0" }}>movie</span>
              <span className="text-[10px] tracking-wide uppercase font-semibold">Movies</span>
            </button>

            {/* View: Tickets */}
            <button
              onClick={() => setCurrentView('tickets')}
              className={`flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                currentView === 'tickets'
                  ? "text-secondary font-bold after:content-[''] after:w-1.5 after:h-1.5 after:bg-secondary after:rounded-full"
                  : 'text-outline hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === 'tickets' ? "'FILL' 1" : "'FILL' 0" }}>confirmation_number</span>
              <span className="text-[10px] tracking-wide uppercase font-semibold">Tickets</span>
            </button>

            {/* View: Snacks tab direct option */}
            <button
              onClick={() => setCurrentView('snacks')}
              className={`flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                currentView === 'snacks'
                  ? "text-secondary font-bold after:content-[''] after:w-1.5 after:h-1.5 after:bg-secondary after:rounded-full"
                  : 'text-outline hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === 'snacks' ? "'FILL' 1" : "'FILL' 0" }}>fastfood</span>
              <span className="text-[10px] tracking-wide uppercase font-semibold">Snacks</span>
            </button>

            {/* View: Settings/Profile */}
            <button
              onClick={() => setCurrentView('profile')}
              className={`flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                currentView === 'profile'
                  ? "text-secondary font-bold after:content-[''] after:w-1.5 after:h-1.5 after:bg-secondary after:rounded-full"
                  : 'text-outline hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === 'profile' ? "'FILL' 1" : "'FILL' 0" }}>settings</span>
              <span className="text-[10px] tracking-wide uppercase font-semibold">System</span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
