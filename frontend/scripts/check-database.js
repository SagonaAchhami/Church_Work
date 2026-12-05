
import { getDb } from "../netlify/functions/_shared/db.js";

try {
  const db = getDb();

  const [rows] = await db.query(
    "SELECT VERSION() AS mysql_version, UTC_TIMESTAMP() AS server_time"
  );

  console.log("MySQL connection successful.");
  console.log("MySQL version:", rows[0].mysql_version);
  console.log("Database server time:", rows[0].server_time);
} catch (error) {
  console.error("MySQL connection failed:");
  console.error(error.message);
  process.exitCode = 1;
}
