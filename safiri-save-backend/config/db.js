import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.error(
        'MONGO_URI is not set. Create a .env file or set the environment variable with your MongoDB connection string.'
      );
      process.exit(1);
    }

    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    if (error.message && error.message.includes('whitelist')) {
      console.error(
        'Common cause: your current IP is not allowed by your Atlas cluster IP Access List. Add your IP or allow 0.0.0.0/0 for development: https://www.mongodb.com/docs/atlas/security-whitelist/'
      );
    }
    process.exit(1);
  }
};

export default connectDB;