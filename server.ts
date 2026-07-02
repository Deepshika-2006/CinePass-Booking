import dotenv from 'dotenv';
dotenv.config();


import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db } from './src/db/index.ts';
import { users, bookings, reviews, systemLogs } from './src/db/schema.ts';
import { eq, desc } from 'drizzle-orm';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  
  // 1. Users endpoints
  app.post('/api/users', async (req, res) => {
    try {
      const { uid, email, fullName, mobileNumber } = req.body;
      if (!uid || !email) {
        return res.status(400).json({ error: 'Missing required fields: uid and email' });
      }

      // Upsert user
      await db.insert(users)
        .values({
          uid,
          email,
          fullName: fullName || email.split('@')[0],
          mobileNumber: mobileNumber || '',
        })
        .onDuplicateKeyUpdate({
          set: {
            email,
            fullName: fullName || email.split('@')[0],
            mobileNumber: mobileNumber || '',
          },
        });

      const result = await db.select().from(users).where(eq(users.uid, uid));
      res.json(result[0]);
    } catch (error: any) {
      console.error('Error in POST /api/users:', error);
      res.status(500).json({ error: 'Failed to create/update user in SQL database' });
    }
  });

  app.get('/api/users/:uid', async (req, res) => {
    try {
      const { uid } = req.params;
      const result = await db.select().from(users).where(eq(users.uid, uid));
      if (result.length === 0) {
        return res.status(404).json({ error: 'User not found in SQL database' });
      }
      res.json(result[0]);
    } catch (error: any) {
      console.error('Error in GET /api/users:', error);
      res.status(500).json({ error: 'Failed to fetch user from SQL database' });
    }
  });

  // 2. Bookings endpoints
  app.get('/api/bookings', async (req, res) => {
    try {
      const { userId } = req.query;
      if (!userId) {
        return res.status(400).json({ error: 'Missing required query parameter: userId' });
      }

      const results = await db.select()
        .from(bookings)
        .where(eq(bookings.userId, userId as string))
        .orderBy(desc(bookings.timestamp));

      res.json(results);
    } catch (error: any) {
      console.error('Error in GET /api/bookings:', error);
      res.status(500).json({ error: 'Failed to fetch bookings from SQL database' });
    }
  });

  app.post('/api/bookings', async (req, res) => {
    try {
      const bookingData = req.body;
      if (!bookingData.id || !bookingData.userId || !bookingData.orderId) {
        return res.status(400).json({ error: 'Missing required fields in booking data' });
      }

      await db.insert(bookings)
        .values({
          id: bookingData.id,
          userId: bookingData.userId,
          movieId: bookingData.movieId,
          movieTitle: bookingData.movieTitle,
          theaterName: bookingData.theaterName,
          theaterLocation: bookingData.theaterLocation,
          date: bookingData.date,
          time: bookingData.time,
          seats: bookingData.seats,
          totalPrice: Math.round(bookingData.totalPrice),
          snacks: bookingData.snacks,
          qrCode: bookingData.qrCode,
          orderId: bookingData.orderId,
          status: bookingData.status,
          timestamp: bookingData.timestamp,
          couponCode: bookingData.couponCode || null,
          couponDiscount: bookingData.couponDiscount ? Math.round(bookingData.couponDiscount) : null,
        })
        .onDuplicateKeyUpdate({
          set: {
            status: bookingData.status,
          }
        });

      const result = await db.select().from(bookings).where(eq(bookings.id, bookingData.id));
      res.json(result[0]);
    } catch (error: any) {
      console.error('Error in POST /api/bookings:', error);
      res.status(500).json({ error: 'Failed to save booking in SQL database' });
    }
  });

  // 3. Reviews endpoints
  app.get('/api/reviews', async (req, res) => {
    try {
      const { movieId } = req.query;
      if (!movieId) {
        return res.status(400).json({ error: 'Missing required query parameter: movieId' });
      }

      const results = await db.select()
        .from(reviews)
        .where(eq(reviews.movieId, movieId as string))
        .orderBy(desc(reviews.timestamp));

      res.json(results);
    } catch (error: any) {
      console.error('Error in GET /api/reviews:', error);
      res.status(500).json({ error: 'Failed to fetch reviews from SQL database' });
    }
  });

  app.post('/api/reviews', async (req, res) => {
    try {
      const reviewData = req.body;
      if (!reviewData.id || !reviewData.movieId || !reviewData.comment) {
        return res.status(400).json({ error: 'Missing required fields in review data' });
      }

      await db.insert(reviews)
        .values({
          id: reviewData.id,
          movieId: reviewData.movieId,
          userName: reviewData.userName,
          userEmail: reviewData.userEmail,
          rating: parseInt(reviewData.rating),
          comment: reviewData.comment,
          timestamp: reviewData.timestamp,
        });

      res.json({
        id: reviewData.id,
        movieId: reviewData.movieId,
        userName: reviewData.userName,
        userEmail: reviewData.userEmail,
        rating: parseInt(reviewData.rating),
        comment: reviewData.comment,
        timestamp: reviewData.timestamp,
      });
    } catch (error: any) {
      console.error('Error in POST /api/reviews:', error);
      res.status(500).json({ error: 'Failed to save review in SQL database' });
    }
  });

  // 4. System Logs endpoints
  app.get('/api/logs', async (req, res) => {
    try {
      const results = await db.select()
        .from(systemLogs)
        .orderBy(desc(systemLogs.timestamp));
      res.json(results);
    } catch (error: any) {
      console.error('Error in GET /api/logs:', error);
      res.status(500).json({ error: 'Failed to fetch logs from SQL database' });
    }
  });

  app.post('/api/logs', async (req, res) => {
    try {
      const { id, timestamp, type, message, details } = req.body;
      if (!id || !type || !message) {
        return res.status(400).json({ error: 'Missing required log fields' });
      }

      const logRecord = {
        id,
        timestamp,
        type,
        message,
        details: details || '',
      };

      await db.insert(systemLogs)
        .values(logRecord);

      res.json(logRecord);
    } catch (error: any) {
      console.error('Error in POST /api/logs:', error);
      res.status(500).json({ error: 'Failed to save system log in SQL database' });
    }
  });

  app.delete('/api/logs', async (req, res) => {
    try {
      // Clear logs
      await db.delete(systemLogs);
      res.json({ success: true, message: 'All logs cleared from SQL database' });
    } catch (error: any) {
      console.error('Error in DELETE /api/logs:', error);
      res.status(500).json({ error: 'Failed to clear system logs' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

app.listen(3000, "localhost", () => {
  console.log("Server running on http://localhost:3000");
});
}

startServer();
