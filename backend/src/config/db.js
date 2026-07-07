/**
 * IntellMeet Backend – MongoDB Connection
 * Connects to MongoDB with retry logic and fallback to In-Memory MongoDB.
 */

const mongoose = require('mongoose');
const logger = require('../middleware/logger');

let MongoMemoryServer;
try {
  MongoMemoryServer = require('mongodb-memory-server').MongoMemoryServer;
} catch (e) {
  // Ignored if package not installed
}

const MAX_RETRIES = 2;
const RETRY_DELAY_MS = 3000;
let mongod = null;

/**
 * Connect to MongoDB with exponential retry logic.
 * @param {number} retryCount - Current attempt number
 */
const connectDB = async (retryCount = 0) => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 4000,
      socketTimeoutMS: 45000,
    });

    logger.info(`✅ MongoDB connected: ${conn.connection.host}`);

    // Handle connection events
    mongoose.connection.on('disconnected', () => {
      logger.warn('⚠️  MongoDB disconnected. Attempting to reconnect...');
    });

    mongoose.connection.on('reconnected', () => {
      logger.info('✅ MongoDB reconnected successfully.');
    });

    mongoose.connection.on('error', (err) => {
      logger.error(`MongoDB connection error: ${err.message}`);
    });

    return conn;
  } catch (error) {
    logger.error(`MongoDB connection failed (attempt ${retryCount + 1}/${MAX_RETRIES}): ${error.message}`);

    // If local/localhost URI failed and we have MongoMemoryServer, start fallback
    const uri = process.env.MONGODB_URI || '';
    const isLocalhost = uri.includes('localhost') || uri.includes('127.0.0.1');

    if (isLocalhost && MongoMemoryServer) {
      logger.warn('⚠️  Local MongoDB connection failed. Launching in-memory MongoDB fallback...');
      try {
        mongod = await MongoMemoryServer.create();
        const memUri = mongod.getUri();
        logger.info(`✨ In-memory MongoDB server started: ${memUri}`);
        const conn = await mongoose.connect(memUri, {
          serverSelectionTimeoutMS: 5000,
          socketTimeoutMS: 45000,
        });
        logger.info('✅ Connected to in-memory MongoDB successfully.');
        return conn;
      } catch (memError) {
        logger.error(`❌ In-memory MongoDB failed to start: ${memError.message}`);
      }
    }

    // Detect placeholder/unconfigured URI
    if (uri.includes('YOUR_USERNAME') || uri.includes('username:password') || uri.includes('xxxxx')) {
      logger.error('');
      logger.error('━'.repeat(60));
      logger.error('🔧 ACTION REQUIRED: Update MONGODB_URI in your .env file!');
      logger.error('   Your current URI still has placeholder values.');
      logger.error('━'.repeat(60));
      logger.error('');
      process.exit(1);
    }

    if (retryCount < MAX_RETRIES - 1) {
      logger.info(`Retrying in ${RETRY_DELAY_MS / 1000}s...`);
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
      return connectDB(retryCount + 1);
    }

    logger.error('❌ All MongoDB connection attempts failed.');
    logger.error('   Check your MONGODB_URI in the .env file and make sure MongoDB is accessible.');
    process.exit(1);
  }
};

/**
 * Gracefully close the MongoDB connection.
 */
const disconnectDB = async () => {
  try {
    await mongoose.connection.close();
    logger.info('MongoDB connection closed gracefully.');
    if (mongod) {
      await mongod.stop();
      logger.info('In-memory MongoDB server stopped.');
    }
  } catch (error) {
    logger.error(`Error closing MongoDB connection: ${error.message}`);
  }
};

module.exports = { connectDB, disconnectDB };
