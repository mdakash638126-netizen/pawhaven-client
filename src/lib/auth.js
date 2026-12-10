
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

// ========================================
// 1. ENVIRONMENT VARIABLES
// ========================================

const MONGODB_URI = process.env.MONGODB_URI;
const BETTER_AUTH_SECRET = process.env.BETTER_AUTH_SECRET;
const BETTER_AUTH_URL = process.env.BETTER_AUTH_URL;

if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is missing");
}

if (!BETTER_AUTH_SECRET) {
    throw new Error("BETTER_AUTH_SECRET is missing");
}

if (BETTER_AUTH_SECRET.length < 32) {
    throw new Error("BETTER_AUTH_SECRET must be at least 32 characters");
}

if (!BETTER_AUTH_URL) {
    throw new Error("BETTER_AUTH_URL is missing");
}

// ========================================
// 2. MONGODB SINGLETON CONNECTION
// ========================================

const globalForMongo = globalThis;

const mongoClient =
    globalForMongo.mongoClient ||
    new MongoClient(MONGODB_URI, {
        maxPoolSize: 10,
        minPoolSize: 0,
        serverSelectionTimeoutMS: 10000,
    });

// Save client globally in ALL environments
globalForMongo.mongoClient = mongoClient;

// Reuse the same connection promise
if (!globalForMongo.mongoClientPromise) {
    globalForMongo.mongoClientPromise = mongoClient.connect();
}

await globalForMongo.mongoClientPromise;

const db = mongoClient.db();

// ========================================
// 3. TRUSTED ORIGINS
// ========================================

const trustedOrigins = [
    ...new Set([
        BETTER_AUTH_URL,
        "http://localhost:3000",
        ...(process.env.BETTER_AUTH_TRUSTED_ORIGINS || "")
            .split(",")
            .map((origin) => origin.trim())
            .filter(Boolean),
    ]),
];

// ========================================
// 4. BETTER AUTH CONFIGURATION
// ========================================

export const auth = betterAuth({
    database: mongodbAdapter(db),

    secret: BETTER_AUTH_SECRET,

    baseURL: BETTER_AUTH_URL,

    trustedOrigins,

    emailAndPassword: {
        enabled: true,
        minPasswordLength: 8,
        maxPasswordLength: 128,
    },
});
