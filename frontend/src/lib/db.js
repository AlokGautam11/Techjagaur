import mongoose from 'mongoose';
const cached = globalThis.__academyMongo || (globalThis.__academyMongo = {
  conn: null,
  promise: null
});
export default async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error('MONGO_URI is not configured.');
  if (cached.conn && mongoose.connection.readyState === 1) return cached.conn;
  if (!cached.promise || mongoose.connection.readyState === 0) {
    cached.promise = mongoose.connect(uri, {
      bufferCommands: false,
      serverSelectionTimeoutMS: 8000,
      connectTimeoutMS: 8000,
      socketTimeoutMS: 20000
    }).then(connection => connection);
  }
  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (error) {
    cached.promise = null;
    cached.conn = null;
    throw error;
  }
}
