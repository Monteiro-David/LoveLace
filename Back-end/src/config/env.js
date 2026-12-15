import {Pool} from 'pg';
import 'dotenv/config';

const dataUrl = Boolean(process.env.DATABASE_URL?.trim());

const requises = dataUrl
    ? ["DATABASE_URL", "JWT_SECRET"]
    : ["DB_HOST", "DB_PORT", "DB_USER", "DB_PASSWORD", "DB_NAME", "JWT_SECRET"];

for (const nom of requises) {
    if (!process.env[nom]) {
        throw new Error(`La variable d'environnement ${nom} est requise.`);
    }
}

const production = process.env.NODE_ENV === "production";
const ssl = 
dataUrl || process.env.DB_SSL === "true" || production ? { rejectUnauthorized: false } : false;

export const config = {
    port: Number(process.env.PORT ?? 3000),
    dataUrl: process.env.DATABASE_URL,
    database: {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT ?? 5432),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
    },
    jwtSecret: process.env.JWT_SECRET,
    corsOrigin: process.env.CORS_ORIGIN ?? "http://localhost:5173",
    production,
    ssl: ssl,
};

export const pool = new Pool(
    dataUrl
        ? { 
            connectionString: config.dataUrl, 
            ssl: config.ssl ? { rejectUnauthorized: false } : false,
        }
        : {
            ...config.database,
            ssl: config.ssl ? { rejectUnauthorized: false } : false,
        }
);