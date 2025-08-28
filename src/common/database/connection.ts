// src/common/database/connection.ts
import dotenv from "dotenv";
dotenv.config();
import { Sequelize } from "@sequelize/core";
import { PostgresDialect } from "@sequelize/postgres";

const SEQ_LOG = process.env.SEQ_LOG === "1";
// For Debugging connection issues
// const raw = process.env.DATABASE_URL;
// console.log("[ENV] DIRECT_DATABASE_URL present?", !!raw);
// if (raw) {
//   const u = new URL(raw);
//   console.log("[ENV] user:", u.username);
//   console.log("[ENV] host:", u.host);
//   console.log("[ENV] db:", u.pathname);
// }

function sslFor(host: string | undefined) {
  if (!host) return false;
  // Supabase requires SSL; allow self-signed chain
  if (/\.supabase\.co$/i.test(host)) {
    return { require: true, rejectUnauthorized: false };
  }
  // Fallback: require SSL in production; off in dev
  return process.env.NODE_ENV === "production"
    ? { require: true, rejectUnauthorized: false }
    : false;
}

function buildFromUrl(urlStr: string) {
  const u = new URL(urlStr);
  const user = decodeURIComponent(u.username);
  const password = decodeURIComponent(u.password);
  const database = u.pathname.replace(/^\//, "");
  const host = u.hostname.trim();
  const port = Number(u.port || 5432);

  // Temporary debug (helpful if you hit ENOTFOUND again)
  console.log("Connecting to PG:", { host, port, database });

  return new Sequelize({
    dialect: PostgresDialect,
    host,
    port,
    database,
    user,
    password,
    ssl: sslFor(host),
    clientMinMessages: "notice",
    pool: {
      max: Number(process.env.DB_POOL_MAX || 10),
      min: Number(process.env.DB_POOL_MIN || 0),
      idle: Number(process.env.DB_POOL_IDLE || 10000),
      acquire: Number(process.env.DB_POOL_ACQUIRE || 30000),
    },
    logging: SEQ_LOG ? console.log : false,
  });
}

function buildFromPieces() {
  const host = (process.env.DB_HOST || "localhost").trim();
  return new Sequelize({
    dialect: PostgresDialect,
    host,
    port: Number(process.env.DB_PORT || 5432),
    database: process.env.DB_NAME || "mydb",
    user: process.env.DB_USER || "myuser",
    password: process.env.DB_PASS || "mypass",
    ssl: sslFor(host),
    clientMinMessages: "notice",
    pool: {
      max: Number(process.env.DB_POOL_MAX || 10),
      min: Number(process.env.DB_POOL_MIN || 0),
      idle: Number(process.env.DB_POOL_IDLE || 10000),
      acquire: Number(process.env.DB_POOL_ACQUIRE || 30000),
    },
    logging: SEQ_LOG ? console.log : false,
  });
}

export const sequelize =
  process.env.DATABASE_URL && process.env.DATABASE_URL.trim() !== ""
    ? buildFromUrl(process.env.DATABASE_URL)
    : buildFromPieces();

export async function initDB(opts?: { sync?: boolean }) {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected.");
    if (opts?.sync) {
      await sequelize.sync();
      console.log("🧩 Models synchronized.");
    }
  } catch (error) {
    console.error("❌ Unable to connect to the database:", error);
    process.exit(1);
  }
}
