export interface UserProfile {
  uid: string;
  email: string;
  fullName: string;
  mobileNumber: string;
  isOfflineOnly?: boolean;
}

export interface Movie {
  id: string;
  title: string;
  rating: number;
  genre: string;
  format: string; // e.g. "IMAX 2D", "IMAX 4K", "2D"
  duration: string; // e.g. "3h 05m"
  tag?: string; // e.g. "Trending", "Mega Blockbuster"
  image: string; // image path / url
  comingSoon?: boolean;
  releaseDate?: string; // e.g. "Nov 15"
  synopsis?: string;
}

export interface Showtime {
  id: string;
  time: string;
  status: 'available' | 'filling_fast' | 'sold_out';
  price: number;
}

export interface Theater {
  id: string;
  name: string;
  location: string;
  distance: string;
  isPopular?: boolean;
  tags?: string[];
  showtimes: Showtime[];
}

export interface SnackItem {
  id: string;
  name: string;
  category: 'Popcorn' | 'Beverages' | 'Nachos' | 'Combos' | 'Sides';
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  isSpecial?: boolean;
}

export interface CartItem {
  snack: SnackItem;
  quantity: number;
}

export interface Review {
  id: string;
  movieId: string;
  userName: string;
  userEmail: string;
  rating: number;
  comment: string;
  timestamp: string;
}

export interface Booking {
  id: string;
  userId: string;
  movieId: string;
  movieTitle: string;
  theaterName: string;
  theaterLocation: string;
  date: string;
  time: string;
  seats: string[];
  totalPrice: number;
  snacks: { snackId: string; name: string; quantity: number; price: number }[];
  qrCode: string;
  orderId: string;
  status: 'confirmed' | 'pending' | 'failed';
  timestamp: string;
  couponCode?: string;
  couponDiscount?: number;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  type: 'info' | 'warning' | 'error' | 'sync';
  message: string;
  details?: string;
}
