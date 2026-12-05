
import mysql from "mysql2/promise";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

let pool;

const currentDirectory = dirname(fileURLToPath(import.meta.url));

function getSslConfig() {
  if (process.env.DB_SSL !== "true") {
    return undefined;
  }

  let ca;

  if (process.env.DB_SSL_CA) {
    ca = process.env.DB_SSL_CA.replace(/\\n/g, "\n");
  } else {
    const certificatePath = resolve(
      currentDirectory,
      "../../../certificates/tidb-ca.pem"
    );

    try {
      ca = readFileSync(certificatePath, "utf8");
    } catch {
      throw new Error(
        "TiDB CA certificate not found. Check frontend/certificates/tidb-ca.pem."
      );
    }
  }

  return {
    ca,
    rejectUnauthorized: true
  };
}

export function getDb() {
  if (!pool) {
    const required = [
      "DB_HOST",
      "DB_USER",
      "DB_PASSWORD",
      "DB_NAME"
    ];

    for (const key of required) {
      if (!process.env[key]) {
        throw new Error(`Missing environment variable: ${key}`);
      }
    }

    pool = mysql.createPool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 4000),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 5,
      queueLimit: 0,
      enableKeepAlive: true,
      ssl: getSslConfig()
    });
  }

  return pool;
}
