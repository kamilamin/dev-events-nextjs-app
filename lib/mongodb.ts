import mongoose, { Connection } from 'mongoose';

/**
 * Global type for cached MongoDB connection
 * Prevents TypeScript errors when accessing global.mongooseCache
 */
declare global {
  var mongooseCache: {
    conn: Connection | null;
    promise: Promise<typeof mongoose> | null;
  };
}

/**
 * MongoDB URI from environment variables
 * Must be set in .env.local or deployment environment
 */
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable');
}

// Type guard: MONGODB_URI is now guaranteed to be a string
const mongoUri: string = MONGODB_URI;

/**
 * Initialize or retrieve cached connection
 * This prevents multiple connections during development hot reloads
 */
let cached = global.mongooseCache;

if (!cached) {
  cached = global.mongooseCache = {
    conn: null,
    promise: null,
  };
}

/**
 * Connects to MongoDB using Mongoose
 * Returns cached connection if already established
 *
 * @returns Promise resolving to the Mongoose instance
 */
export async function connectDB(): Promise<typeof mongoose> {
  // Return existing connection if available
  if (cached.conn) {
    return mongoose;
  }

  // Create new connection if not already in progress
  if (!cached.promise) {
    cached.promise = mongoose.connect(mongoUri, {
      bufferCommands: false,
    });
  }

  try {
    await cached.promise;
    cached.conn = mongoose.connection;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return mongoose;
}

export default connectDB;
