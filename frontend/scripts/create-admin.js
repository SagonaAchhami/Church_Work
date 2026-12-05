
import crypto from "node:crypto";
import { promisify } from "node:util";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { getDb } from "../netlify/functions/_shared/db.js";

const scrypt = promisify(crypto.scrypt);

async function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const derivedKey = await scrypt(password, salt, 64);

  return [
    "scrypt",
    salt.toString("base64"),
    derivedKey.toString("base64")
  ].join("$");
}

const rl = createInterface({ input: stdin, output: stdout });

try {
  const email = (
    await rl.question("Administrator email: ")
  ).trim().toLowerCase();

  const password = await rl.question(
    "Administrator password (minimum 12 characters): "
  );

  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254
  ) {
    throw new Error("Please enter a valid email address.");
  }

  if (password.length < 12 || password.length > 200) {
    throw new Error(
      "Password must contain at least 12 characters and no more than 200."
    );
  }

  const db = getDb();

  const [existing] = await db.execute(
    "SELECT id FROM admin_users WHERE email = ? LIMIT 1",
    [email]
  );

  if (existing.length > 0) {
    throw new Error(
      "An administrator with this email already exists."
    );
  }

  const passwordHash = await hashPassword(password);

  await db.execute(
    `INSERT INTO admin_users (email, password_hash)
     VALUES (?, ?)`,
    [email, passwordHash]
  );

  console.log("Administrator account created successfully.");
} catch (error) {
  console.error("Could not create administrator:", error.message);
  process.exitCode = 1;
} finally {
  rl.close();
}
