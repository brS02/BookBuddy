import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) throw new Error("MONGO_URI is not defined");

declare global {
    var mongooseCache: {
        conn: typeof mongoose | null
        promise: Promise<typeof mongoose> | null
  }
}

let cached = global.mongooseCache || (global.mongooseCache = {conn: null, promise: null});

export const connectToDatabase = async () => {
    if (cached.conn) {return cached.conn;}

    if (!cached.promise) {
        const opts = {
            bufferCommands: false,
        };

        cached.promise = mongoose.connect(MONGO_URI, opts).then((mongoose) => {
            return mongoose;
        });
    }
    try {
        cached.conn = await cached.promise;
            return cached.conn;
    } catch (error) {
        cached.promise = null;
        console.error(error);
        throw error;
    }

    console.log("Connected to MongoDB");
    return cached.conn;
}
