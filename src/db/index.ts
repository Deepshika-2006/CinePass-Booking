import dotenv from 'dotenv';
import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as schema from './schema.ts';

dotenv.config();

// console.log("MYSQL_HOST:", process.env.MYSQL_HOST);
// console.log("MYSQL_USER:", process.env.MYSQL_USER);
// console.log("MYSQL_DATABASE:", process.env.MYSQL_DATABASE);

// Function to create a new connection pool
export const createPool = () => {
  return mysql.createPool({
    host: process.env.MYSQL_HOST || process.env.SQL_HOST,
    user: process.env.MYSQL_USER || process.env.SQL_USER,
    password: process.env.MYSQL_PASSWORD || process.env.SQL_PASSWORD,
    database: process.env.MYSQL_DATABASE || process.env.SQL_DB_NAME,
    port: process.env.MYSQL_PORT ? parseInt(process.env.MYSQL_PORT) : (process.env.SQL_PORT ? parseInt(process.env.SQL_PORT) : 3306),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });
};

// Create a pool instance
const pool = createPool();

// Initialize Drizzle with the pool and schema
export const db = drizzle(pool, { schema, mode: 'default' });
