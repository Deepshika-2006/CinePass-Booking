import { mysqlTable, serial, varchar, text, int, timestamp, json } from 'drizzle-orm/mysql-core';
import { relations } from 'drizzle-orm';

// Users table mapping Firebase Auth UID to user info
export const users = mysqlTable('users', {
  id: serial('id').primaryKey(),
  uid: varchar('uid', { length: 255 }).notNull().unique(), // Firebase Auth UID
  email: varchar('email', { length: 255 }).notNull(),
  fullName: varchar('full_name', { length: 255 }).notNull(),
  mobileNumber: varchar('mobile_number', { length: 255 }).notNull(),
  createdAt: timestamp('created_at').defaultNow()
});

// Bookings table
export const bookings = mysqlTable('bookings', {
  id: varchar('id', { length: 255 }).primaryKey(), // Custom ID e.g. bk_12345
  userId: varchar('user_id', { length: 255 }).notNull(), // maps to users.uid
  movieId: varchar('movie_id', { length: 255 }).notNull(),
  movieTitle: varchar('movie_title', { length: 255 }).notNull(),
  theaterName: varchar('theater_name', { length: 255 }).notNull(),
  theaterLocation: varchar('theater_location', { length: 255 }).notNull(),
  date: varchar('date', { length: 255 }).notNull(),
  time: varchar('time', { length: 255 }).notNull(),
  seats: json('seats').notNull(), // List of seat strings
  totalPrice: int('total_price').notNull(),
  snacks: json('snacks').notNull(), // List of snack objects {snackId, name, quantity, price}
  qrCode: varchar('qr_code', { length: 255 }).notNull(),
  orderId: varchar('order_id', { length: 255 }).notNull(),
  status: varchar('status', { length: 255 }).notNull(), // 'confirmed', 'pending', etc.
  timestamp: varchar('timestamp', { length: 255 }).notNull(), // ISO timestamp
  couponCode: varchar('coupon_code', { length: 255 }),
  couponDiscount: int('coupon_discount')
});

// Reviews table
export const reviews = mysqlTable('reviews', {
  id: varchar('id', { length: 255 }).primaryKey(),
  movieId: varchar('movie_id', { length: 255 }).notNull(),
  userName: varchar('user_name', { length: 255 }).notNull(),
  userEmail: varchar('user_email', { length: 255 }).notNull(),
  rating: int('rating').notNull(),
  comment: text('comment').notNull(),
  timestamp: varchar('timestamp', { length: 255 }).notNull() // ISO timestamp
});

// System Logs table
export const systemLogs = mysqlTable('system_logs', {
  id: varchar('id', { length: 255 }).primaryKey(),
  timestamp: varchar('timestamp', { length: 255 }).notNull(),
  type: varchar('type', { length: 255 }).notNull(), // 'info', 'warning', 'error', 'sync'
  message: text('message').notNull(),
  details: text('details')
});

// Define relations
export const usersRelations = relations(users, ({ many }) => ({
  bookings: many(bookings)
}));

export const bookingsRelations = relations(bookings, ({ one }) => ({
  user: one(users, {
    fields: [bookings.userId],
    references: [users.uid]
  })
}));
