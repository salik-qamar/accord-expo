import "server-only";
import { MongoClient, type Db } from "mongodb";

const globalMongo = globalThis as typeof globalThis & { __accordMongo?: Promise<MongoClient> };

export async function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  const dbName = process.env.MONGODB_DB || "accord_expo";
  if (!uri) throw new Error("DATABASE_UNAVAILABLE");
  if (!globalMongo.__accordMongo) {
    const client = new MongoClient(uri, { maxPoolSize: 10, serverSelectionTimeoutMS: 2500 });
    globalMongo.__accordMongo = client.connect().catch((error) => { globalMongo.__accordMongo = undefined; throw error; });
  }
  const client = await globalMongo.__accordMongo;
  const db = client.db(dbName);
  await Promise.all([
    db.collection("enquiries").createIndex({ idempotencyKey: 1 }, { unique: true }),
    db.collection("enquiries").createIndex({ createdAt: 1 }, { expireAfterSeconds: 60 * 60 * 24 * 730 }),
    db.collection("rate_limits").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
  ]);
  return db;
}
