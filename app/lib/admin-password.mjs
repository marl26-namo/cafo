import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(scryptCallback);
const COST = 32768;
const BLOCK_SIZE = 8;
const PARALLELIZATION = 1;
const KEY_LENGTH = 64;
const MAX_PASSWORD_LENGTH = 128;
const DUMMY_HASH = hashAdminPassword("not-a-real-admin-password");

/**
 * @param {string} password
 * @returns {Promise<string>}
 */
export async function hashAdminPassword(password) {
  const salt = randomBytes(16);
  const derivedKey = await scrypt(password, salt, KEY_LENGTH, {
    N: COST,
    r: BLOCK_SIZE,
    p: PARALLELIZATION,
    maxmem: 64 * 1024 * 1024,
  });
  return [
    "scrypt",
    COST,
    BLOCK_SIZE,
    PARALLELIZATION,
    salt.toString("base64url"),
    Buffer.from(derivedKey).toString("base64url"),
  ].join("$");
}

/**
 * @param {string} password
 * @param {string} encodedHash
 * @returns {Promise<boolean>}
 */
export async function verifyAdminPassword(password, encodedHash) {
  if (password.length > MAX_PASSWORD_LENGTH) return false;
  const parts = encodedHash.split("$");
  if (parts.length !== 6) return false;
  const [algorithm, cost, blockSize, parallelization, encodedSalt, encodedKey] = parts;
  if (
    algorithm !== "scrypt" ||
    cost !== String(COST) ||
    blockSize !== String(BLOCK_SIZE) ||
    parallelization !== String(PARALLELIZATION)
  ) return false;

  const salt = Buffer.from(encodedSalt, "base64url");
  const expectedKey = Buffer.from(encodedKey, "base64url");
  if (salt.length !== 16 || expectedKey.length !== KEY_LENGTH) return false;

  const derivedKey = Buffer.from(await scrypt(password, salt, KEY_LENGTH, {
    N: COST,
    r: BLOCK_SIZE,
    p: PARALLELIZATION,
    maxmem: 64 * 1024 * 1024,
  }));
  return timingSafeEqual(derivedKey, expectedKey);
}

export async function verifyUnknownAdminPassword(password) {
  return verifyAdminPassword(password, await DUMMY_HASH);
}
