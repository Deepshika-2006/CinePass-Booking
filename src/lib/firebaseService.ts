import { UserProfile, Booking, Review, SystemLog } from '../types';

// Storage Keys
const LOCAL_USERS_KEY = 'cinepass_users';
const LOCAL_SESSION_KEY = 'cinepass_session';
const LOCAL_BOOKINGS_KEY = 'cinepass_bookings';
const LOCAL_REVIEWS_KEY = 'cinepass_reviews';
const LOCAL_LOGS_KEY = 'cinepass_logs';
const PENDING_SYNC_KEY = 'cinepass_pending_sync';

// LocalStorage helpers
const getLocalStorageItem = <T>(key: string, defaultValue: T): T => {
  const data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  }
  try {
    return JSON.parse(data) as T;
  } catch {
    return defaultValue;
  }
};

const setLocalStorageItem = <T>(key: string, value: T): void => {
  localStorage.setItem(key, JSON.stringify(value));
};

// System Logger (syncs with MySQL and local)
export const addSystemLog = (type: 'info' | 'warning' | 'error' | 'sync', message: string, details?: string): SystemLog => {
  const logs = getLocalStorageItem<SystemLog[]>(LOCAL_LOGS_KEY, []);
  const newLog: SystemLog = {
    id: `log_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    timestamp: new Date().toISOString(),
    type,
    message,
    details
  };
  
  // Add to local storage
  logs.unshift(newLog);
  setLocalStorageItem(LOCAL_LOGS_KEY, logs.slice(0, 500));
  
  // Try to persist to MySQL in background
  fetch('/api/logs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newLog)
  }).catch(err => {
    console.warn('Failed to sync log to database, kept locally:', err);
  });

  window.dispatchEvent(new CustomEvent('cinepass_logs_updated'));
  return newLog;
};

export const getSystemLogs = async (): Promise<SystemLog[]> => {
  try {
    const res = await fetch('/api/logs');
    if (res.ok) {
      const dbLogs = await res.json();
      if (Array.isArray(dbLogs) && dbLogs.length > 0) {
        setLocalStorageItem(LOCAL_LOGS_KEY, dbLogs);
        return dbLogs;
      }
    }
  } catch (error) {
    console.warn('Failed to fetch logs from database, reading local storage:', error);
  }
  return getLocalStorageItem<SystemLog[]>(LOCAL_LOGS_KEY, []);
};

export const clearSystemLogs = async (): Promise<void> => {
  try {
    await fetch('/api/logs', { method: 'DELETE' });
  } catch (error) {
    console.warn('Failed to clear logs on database:', error);
  }
  setLocalStorageItem(LOCAL_LOGS_KEY, []);
  addSystemLog('info', 'System logs cleared');
};

// Authentication Services (saves/reads users in MySQL SQL DB)
export const loginUser = async (email: string, password: string): Promise<UserProfile> => {
  addSystemLog('info', `Login attempt for: ${email}`);
  
  const usersList = getLocalStorageItem<UserProfile[]>(LOCAL_USERS_KEY, []);
  let profile = usersList.find(u => u.email.toLowerCase() === email.toLowerCase());
  
  if (!profile) {
    // Auto-create user for frictionless onboarding and demos
    profile = {
      uid: `u_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      email,
      fullName: email.split('@')[0].toUpperCase(),
      mobileNumber: '9876543210'
    };
    usersList.push(profile);
    setLocalStorageItem(LOCAL_USERS_KEY, usersList);
    addSystemLog('warning', `Account auto-created for new user in SQL system: ${email}`);
  }

  // Push profile to SQL database
  try {
    const res = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile)
    });
    if (res.ok) {
      const dbProfile = await res.json();
      profile = dbProfile;
      addSystemLog('info', `User profile synced with MySQL database: ${email}`);
    }
  } catch (err: any) {
    addSystemLog('error', `Failed to sync user to database, using local fallback: ${err.message}`);
  }

  setLocalStorageItem(LOCAL_SESSION_KEY, profile);
  addSystemLog('info', `User logged in: ${email}`);
  return profile;
};

export const signUpUser = async (email: string, password: string, fullName: string, mobileNumber: string): Promise<UserProfile> => {
  addSystemLog('info', `Registration attempt for: ${email}`);
  
  const usersList = getLocalStorageItem<UserProfile[]>(LOCAL_USERS_KEY, []);
  if (usersList.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    const errMsg = "An account with this email address already exists.";
    addSystemLog('warning', `Sign up rejected. Email duplicate: ${email}`);
    throw new Error(errMsg);
  }
  
  let profile: UserProfile = {
    uid: `u_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    email,
    fullName,
    mobileNumber
  };

  usersList.push(profile);
  setLocalStorageItem(LOCAL_USERS_KEY, usersList);

  // Push user profile to MySQL SQL database
  try {
    const res = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile)
    });
    if (res.ok) {
      const dbProfile = await res.json();
      profile = dbProfile;
      addSystemLog('info', `Successfully created user in MySQL SQL database: ${email}`);
    }
  } catch (err: any) {
    addSystemLog('error', `Failed to register user to database, using local fallback: ${err.message}`);
  }

  setLocalStorageItem(LOCAL_SESSION_KEY, profile);
  addSystemLog('info', `User profile created for: ${email}`);
  return profile;
};

export const getCurrentUser = (): UserProfile | null => {
  return getLocalStorageItem<UserProfile | null>(LOCAL_SESSION_KEY, null);
};

export const logoutUser = (): void => {
  const currentUser = getCurrentUser();
  if (currentUser) {
    addSystemLog('info', `User logged out: ${currentUser.email}`);
  }
  localStorage.removeItem(LOCAL_SESSION_KEY);
};

// Booking Services
export const fetchBookings = async (userId: string): Promise<Booking[]> => {
  addSystemLog('info', `Fetching bookings for user: ${userId}`);
  
  try {
    const res = await fetch(`/api/bookings?userId=${userId}`);
    if (res.ok) {
      const dbBookings = await res.json();
      if (Array.isArray(dbBookings)) {
        // Sync local bookings with database bookings
        const localBookings = getLocalStorageItem<Booking[]>(LOCAL_BOOKINGS_KEY, []);
        const filteredLocal = localBookings.filter(b => b.userId !== userId);
        const mergedBookings = [...dbBookings, ...filteredLocal];
        setLocalStorageItem(LOCAL_BOOKINGS_KEY, mergedBookings);
        addSystemLog('info', `Retrieved ${dbBookings.length} bookings from MySQL SQL database.`);
        return dbBookings;
      }
    }
  } catch (error: any) {
    addSystemLog('error', `Failed to fetch bookings from SQL database: ${error.message}. Returning local backup.`);
  }

  // Return local bookings
  const localBookings = getLocalStorageItem<Booking[]>(LOCAL_BOOKINGS_KEY, []);
  return localBookings
    .filter(b => b.userId === userId)
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp));
};

export const createBooking = async (bookingData: Omit<Booking, 'id' | 'timestamp' | 'status'>): Promise<Booking> => {
  const isOnline = navigator.onLine;
  const newBooking: Booking = {
    ...bookingData,
    id: `bk_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    timestamp: new Date().toISOString(),
    status: isOnline ? 'confirmed' : 'pending'
  };
  
  // Save locally
  const bookings = getLocalStorageItem<Booking[]>(LOCAL_BOOKINGS_KEY, []);
  bookings.unshift(newBooking);
  setLocalStorageItem(LOCAL_BOOKINGS_KEY, bookings);
  
  addSystemLog(
    isOnline ? 'info' : 'warning',
    `Booking created: Order ${newBooking.orderId}. Connection status: ${isOnline ? 'ONLINE' : 'OFFLINE'}`
  );

  // Save to MySQL SQL database if online
  if (isOnline) {
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBooking)
      });
      if (res.ok) {
        addSystemLog('info', `Order ${newBooking.orderId} successfully persisted in MySQL SQL database.`);
      } else {
        throw new Error('Database server returned an error response');
      }
    } catch (error: any) {
      addSystemLog('error', `Failed to save booking to SQL database, queued for sync: ${error.message}`);
      const pendingQueue = getLocalStorageItem<Booking[]>(PENDING_SYNC_KEY, []);
      pendingQueue.push(newBooking);
      setLocalStorageItem(PENDING_SYNC_KEY, pendingQueue);
    }
  } else {
    const pendingQueue = getLocalStorageItem<Booking[]>(PENDING_SYNC_KEY, []);
    pendingQueue.push(newBooking);
    setLocalStorageItem(PENDING_SYNC_KEY, pendingQueue);
    addSystemLog('warning', `Order ${newBooking.orderId} added to synchronization queue.`);
  }
  
  return newBooking;
};

// Reviews Services
export const fetchReviews = async (movieId: string): Promise<Review[]> => {
  try {
    const res = await fetch(`/api/reviews?movieId=${movieId}`);
    if (res.ok) {
      const dbReviews = await res.json();
      if (Array.isArray(dbReviews)) {
        // Sync local reviews
        const localReviews = getLocalStorageItem<Review[]>(LOCAL_REVIEWS_KEY, []);
        const filteredLocal = localReviews.filter(r => r.movieId !== movieId);
        const mergedReviews = [...dbReviews, ...filteredLocal];
        setLocalStorageItem(LOCAL_REVIEWS_KEY, mergedReviews);
        return dbReviews;
      }
    }
  } catch (error: any) {
    addSystemLog('warning', `Failed to fetch reviews from SQL database: ${error.message}`);
  }
  
  const localReviews = getLocalStorageItem<Review[]>(LOCAL_REVIEWS_KEY, []);
  return localReviews
    .filter(r => r.movieId === movieId)
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp));
};

export const addReview = async (reviewData: Omit<Review, 'id' | 'timestamp'>): Promise<Review> => {
  const newReview: Review = {
    ...reviewData,
    id: `rev_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    timestamp: new Date().toISOString()
  };
  
  const localReviews = getLocalStorageItem<Review[]>(LOCAL_REVIEWS_KEY, []);
  localReviews.unshift(newReview);
  setLocalStorageItem(LOCAL_REVIEWS_KEY, localReviews);
  
  addSystemLog('info', `Review added for movie ${reviewData.movieId} by ${reviewData.userName}`);
  
  try {
    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newReview)
    });
    if (res.ok) {
      addSystemLog('info', `Review synchronized with MySQL SQL database.`);
    }
  } catch (error: any) {
    addSystemLog('error', `Failed to sync review with SQL database: ${error.message}`);
  }
  
  return newReview;
};

// Synchronization Process
export const syncOfflineData = async (): Promise<{ syncedCount: number; errors: string[] }> => {
  const pending = getLocalStorageItem<Booking[]>(PENDING_SYNC_KEY, []);
  if (pending.length === 0) {
    return { syncedCount: 0, errors: [] };
  }
  
  addSystemLog('sync', `Initializing automated synchronization. ${pending.length} pending records detected.`);
  
  let syncedCount = 0;
  const errors: string[] = [];
  const remainingQueue: Booking[] = [];
  
  for (const booking of pending) {
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...booking,
          status: 'confirmed'
        })
      });
      
      if (res.ok) {
        // Update local storage item status to confirmed
        const allBookings = getLocalStorageItem<Booking[]>(LOCAL_BOOKINGS_KEY, []);
        const idx = allBookings.findIndex(b => b.id === booking.id);
        if (idx !== -1) {
          allBookings[idx].status = 'confirmed';
          setLocalStorageItem(LOCAL_BOOKINGS_KEY, allBookings);
        }
        syncedCount++;
        addSystemLog('sync', `Synchronized Order ${booking.orderId} successfully to MySQL.`);
      } else {
        throw new Error('Server returned failed response');
      }
    } catch (err: any) {
      errors.push(err.message);
      remainingQueue.push(booking);
      addSystemLog('error', `Failed syncing Order ${booking.orderId}: ${err.message}`);
    }
  }
  
  setLocalStorageItem(PENDING_SYNC_KEY, remainingQueue);
  addSystemLog('sync', `Sync complete. ${syncedCount} synchronized successfully, ${remainingQueue.length} remaining.`);
  
  return { syncedCount, errors };
};

// Backup System
export const generateAutomatedBackup = (): string => {
  const backup = {
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    users: getLocalStorageItem(LOCAL_USERS_KEY, []),
    bookings: getLocalStorageItem(LOCAL_BOOKINGS_KEY, []),
    reviews: getLocalStorageItem(LOCAL_REVIEWS_KEY, []),
    logs: getLocalStorageItem(LOCAL_LOGS_KEY, [])
  };
  
  const backupString = JSON.stringify(backup, null, 2);
  addSystemLog('info', 'Automated system backup created successfully.');
  return backupString;
};

export const restoreFromBackup = (backupJSON: string): boolean => {
  try {
    const backup = JSON.parse(backupJSON);
    if (!backup.timestamp || !Array.isArray(backup.bookings)) {
      throw new Error("Invalid backup format");
    }
    
    if (backup.users) setLocalStorageItem(LOCAL_USERS_KEY, backup.users);
    if (backup.bookings) setLocalStorageItem(LOCAL_BOOKINGS_KEY, backup.bookings);
    if (backup.reviews) setLocalStorageItem(LOCAL_REVIEWS_KEY, backup.reviews);
    if (backup.logs) setLocalStorageItem(LOCAL_LOGS_KEY, backup.logs);
    
    addSystemLog('info', `System restored successfully from backup created at ${backup.timestamp}`);
    return true;
  } catch (error: any) {
    addSystemLog('error', `Failed to restore from backup: ${error.message}`);
    return false;
  }
};
