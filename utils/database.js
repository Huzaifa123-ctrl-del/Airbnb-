import mongoose from 'mongoose';

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export const mongoConnect = async () => {
  if (cached.conn) {
    return cached.conn;
  }

  const uri = process.env.MONGO_URL;

  if (!uri) {
    throw new Error("MONGO_URL environment variable missing");
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri, {
      serverSelectionTimeoutMS: 30000, // 10s se badha ke 30s kiya hai
      bufferCommands: false,
    }).then((mongoose) => mongoose);
  }

  cached.conn = await cached.promise;
  console.log("MongoDB Atlas connected successfully");
  return cached.conn;
};
