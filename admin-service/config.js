'use strict';

const crypto = require('crypto');

const PORT = Number(process.env.ADMIN_PORT) || 4100;
const HOST = process.env.ADMIN_HOST || '127.0.0.1';

// Ephemeral per-boot signing secret (override with ADMIN_TOKEN_SECRET in production)
const TOKEN_SECRET =
  process.env.ADMIN_TOKEN_SECRET || crypto.randomBytes(32).toString('hex');

const COOKIE_NAME = 'sk_admin_sid';
const SESSION_TTL_MS = (Number(process.env.ADMIN_SESSION_TTL_MIN) || 120) * 60 * 1000;
const RATE_LIMIT_MAX_ATTEMPTS = 5;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;

// Default admin account aligned with draft.txt (users table, role = 'ADMIN').
// Password is never stored in plain text — hashed with scrypt + unique salt on boot.
function hashPassword(plainPassword, saltHex) {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(plainPassword, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

const DEFAULT_ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'admin@sketchify.local').toLowerCase();
const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Sketchify#Admin26';
const DEFAULT_ADMIN_NAME = process.env.ADMIN_NAME || 'Sketchify Admin';

const ADMIN_DIRECTORY = [
  {
    id: 'adm_01',
    fullName: DEFAULT_ADMIN_NAME,
    email: DEFAULT_ADMIN_EMAIL,
    role: 'ADMIN',
    passwordHash: hashPassword(DEFAULT_ADMIN_PASSWORD),
  },
];

module.exports = {
  PORT,
  HOST,
  TOKEN_SECRET,
  COOKIE_NAME,
  SESSION_TTL_MS,
  RATE_LIMIT_MAX_ATTEMPTS,
  RATE_LIMIT_WINDOW_MS,
  ADMIN_DIRECTORY,
  hashPassword,
};
