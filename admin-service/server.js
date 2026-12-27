'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const { PORT, HOST, SESSION_TTL_MS } = require('./config');
const db = require('./db');
const { handlePublicApi } = require('./routes-public');
const { handleCustomerApi } = require('./routes-customer');
const { handleAdminApi } = require('./routes-admin');
const {
  verifyPassword,
  findAdminByEmail,
  checkRateLimit,
  recordFailedAttempt,
  clearFailedAttempts,
  createSession,
  getAuthenticatedSession,
  revokeSession,
  buildSessionCookie,
  buildClearCookie,
} = require('./auth');

const VIEWS_DIR = path.join(__dirname, 'views');
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME_TYPES = {
  '.jsp': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy':
    "default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https://res.cloudinary.com https:; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
};

function sendJson(res, statusCode, data, extraHeaders = {}) {
  const payload = JSON.stringify(data);
  res.writeHead(statusCode, {
    ...SECURITY_HEADERS,
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, no-cache, must-revalidate, private',
    Pragma: 'no-cache',
    'Content-Length': Buffer.byteLength(payload),
    ...extraHeaders,
  });
  res.end(payload);
}

function sendRedirect(res, location, extraHeaders = {}) {
  res.writeHead(302, {
    ...SECURITY_HEADERS,
    Location: location,
    'Cache-Control': 'no-store, no-cache, must-revalidate, private',
    Pragma: 'no-cache',
    ...extraHeaders,
  });
  res.end();
}

function sendView(res, fileName, extraHeaders = {}) {
  const filePath = path.join(VIEWS_DIR, fileName);
  fs.readFile(filePath, 'utf8', (err, raw) => {
    if (err) {
      sendJson(res, 500, { error: 'View unavailable' });
      return;
    }
    const cleaned = raw.replace(/^\uFEFF?(?:<%@[\s\S]*?%>\r?\n?)*/, '');
    const content = Buffer.from(cleaned, 'utf8');
    res.writeHead(200, {
      ...SECURITY_HEADERS,
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate, private',
      Pragma: 'no-cache',
      'Content-Length': content.length,
      ...extraHeaders,
    });
    res.end(content);
  });
}

function servePublicAsset(res, reqPathname) {
  const relPath = reqPathname.replace(/^\/assets\//, '');
  const safePath = path.normalize(relPath).replace(/^(\.\.(\/|\\|$))+/, '');
  const fullPath = path.resolve(PUBLIC_DIR, safePath);

  // Guard against directory traversal outside public/
  if (!fullPath.startsWith(PUBLIC_DIR + path.sep)) {
    sendJson(res, 403, { error: 'Forbidden' });
    return;
  }

  fs.readFile(fullPath, (err, content) => {
    if (err) {
      sendJson(res, 404, { error: 'Asset not found' });
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      ...SECURITY_HEADERS,
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
      'Content-Length': content.length,
    });
    res.end(content);
  });
}

function readJsonBody(req, maxBytes = 8192) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8').trim();
        resolve(raw ? JSON.parse(raw) : {});
      } catch (_) {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

function getClientKey(req) {
  return req.socket.remoteAddress || 'local';
}

const PROTECTED_ALIASES = new Set([
  '/portal',
  '/portal/',
  '/portal.jsp',
  '/dashboard',
  '/dashboard/',
  '/admin',
  '/admin/',
  '/studio',
  '/studio/',
]);

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || `${HOST}:${PORT}`}`);
  const pathname = parsedUrl.pathname;
  const method = req.method.toUpperCase();

  // 1. Health endpoint for microservice discovery / UI indicator
  if (method === 'GET' && pathname === '/health') {
    const dbOk = await db.ping();
    sendJson(res, 200, {
      service: 'sketchify-admin-auth',
      status: 'ok',
      database: dbOk ? 'connected' : 'disconnected',
      timestamp: new Date().toISOString(),
    });
    return;
  }

  // CORS preflight for storefront API calls
  const reqOrigin = req.headers.origin;
  const corsHeaders = reqOrigin
    ? { 'Access-Control-Allow-Origin': reqOrigin, 'Access-Control-Allow-Credentials': 'true', Vary: 'Origin' }
    : { 'Access-Control-Allow-Origin': '*' };

  if (method === 'OPTIONS' && pathname.startsWith('/api/')) {
    res.writeHead(204, {
      ...corsHeaders,
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  // 2. Public static assets (CSS & JS only — views are NEVER served statically)
  if (method === 'GET' && pathname.startsWith('/assets/')) {
    servePublicAsset(res, pathname);
    return;
  }

  // 3. Root entry: redirect to /portal if authenticated, else /login
  if (method === 'GET' && pathname === '/') {
    const { session } = getAuthenticatedSession(req);
    sendRedirect(res, session ? '/portal' : '/login');
    return;
  }

  // 4. Admin login view
  if (method === 'GET' && (pathname === '/login' || pathname === '/login/' || pathname === '/login.jsp')) {
    const { session } = getAuthenticatedSession(req);
    if (session) {
      sendRedirect(res, '/portal');
      return;
    }
    if (pathname !== '/login') {
      sendRedirect(res, '/login');
      return;
    }
    sendView(res, 'login.jsp');
    return;
  }

  // 5. Protected inside route — CANNOT be entered via direct URL without server-side session
  if (method === 'GET' && PROTECTED_ALIASES.has(pathname)) {
    const { session, expired } = getAuthenticatedSession(req);
    if (!session) {
      const reason = expired ? 'expired' : 'restricted';
      sendRedirect(res, `/login?reason=${reason}`);
      return;
    }
    if (pathname !== '/portal') {
      sendRedirect(res, '/portal');
      return;
    }
    sendView(res, 'portal.jsp');
    return;
  }

  // 6. Auth Microservice API: Login
  if (method === 'POST' && pathname === '/api/auth/login') {
    const clientKey = getClientKey(req);
    const rate = checkRateLimit(clientKey);
    if (rate.blocked) {
      sendJson(
        res,
        429,
        {
          ok: false,
          code: 'RATE_LIMITED',
          message: `Too many sign-in attempts. Please wait ${rate.retryAfterSec}s before trying again.`,
          retryAfterSec: rate.retryAfterSec,
        },
        { 'Retry-After': String(rate.retryAfterSec) }
      );
      return;
    }

    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      sendJson(res, 400, { ok: false, message: 'Invalid request body.' });
      return;
    }

    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    const remember = Boolean(body.remember);

    if (!email || !password) {
      sendJson(res, 400, {
        ok: false,
        message: 'Enter both your admin email and password.',
      });
      return;
    }

    let admin = findAdminByEmail(email);
    let valid = admin && verifyPassword(password, admin.passwordHash);

    if (!valid) {
      try {
        const dbRes = await db.query(
          "SELECT user_id, full_name, email, password_hash, role, is_active FROM users WHERE LOWER(email) = :email AND role IN ('ADMIN', 'STAFF')",
          { email: email.toLowerCase() }
        );
        const row = dbRes.rows[0];
        if (row && Number(row.IS_ACTIVE) === 1 && verifyPassword(password, row.PASSWORD_HASH)) {
          admin = {
            id: `usr_${row.USER_ID}`,
            fullName: row.FULL_NAME,
            email: String(row.EMAIL || '').toLowerCase(),
            role: row.ROLE,
          };
          valid = true;
        }
      } catch (_) {
        // Ignore DB fallback errors and return standard invalid credentials response
      }
    }

    if (!valid) {
      recordFailedAttempt(clientKey);
      sendJson(res, 401, {
        ok: false,
        code: 'INVALID_CREDENTIALS',
        message: 'The email or password did not match our studio records.',
      });
      return;
    }

    clearFailedAttempts(clientKey);
    const session = createSession(admin, remember);
    const maxAgeSec = Math.floor((remember ? SESSION_TTL_MS * 4 : SESSION_TTL_MS) / 1000);

    sendJson(
      res,
      200,
      {
        ok: true,
        redirect: '/portal',
        admin: session.admin,
        authenticatedAt: session.createdAt,
      },
      {
        'Set-Cookie': buildSessionCookie(session.sid, maxAgeSec),
      }
    );
    return;
  }

  // 7. Auth Microservice API: Verify active session / token introspection
  if (method === 'GET' && pathname === '/api/auth/verify') {
    const { session, expired } = getAuthenticatedSession(req);
    if (!session) {
      sendJson(res, 401, {
        authenticated: false,
        reason: expired ? 'expired' : 'unauthenticated',
      });
      return;
    }
    sendJson(res, 200, {
      authenticated: true,
      service: 'sketchify-admin-auth',
      admin: session.admin,
      authenticatedAt: session.createdAt,
      expiresAt: new Date(session.expiresAt).toISOString(),
    });
    return;
  }

  // 8. Protected Admin APIs (live Oracle overview, products CRUD, orders, users)
  if (await handleAdminApi(req, res, parsedUrl, sendJson, readJsonBody, getAuthenticatedSession)) {
    return;
  }

  // 9. Auth Microservice API: Logout
  if (method === 'POST' && pathname === '/api/auth/logout') {
    revokeSession(req);
    sendJson(
      res,
      200,
      { ok: true, redirect: '/login?reason=signed_out' },
      { 'Set-Cookie': buildClearCookie() }
    );
    return;
  }

  // 10. Public & Customer Storefront APIs (Oracle-backed)
  const sendStoreJson = (r, code, data, extra = {}) =>
    sendJson(r, code, data, { ...corsHeaders, ...extra });
  if (await handlePublicApi(req, res, parsedUrl, sendStoreJson, readJsonBody)) {
    return;
  }
  if (await handleCustomerApi(req, res, parsedUrl, sendStoreJson, readJsonBody)) {
    return;
  }

  // 11. Block any direct attempts to probe views or unknown paths
  if (pathname.startsWith('/views/') || pathname.endsWith('.jsp')) {
    sendRedirect(res, '/login?reason=restricted');
    return;
  }

  sendJson(res, 404, { error: 'Not found' });
});

async function shutdown() {
  await db.closePool();
  server.close(() => process.exit(0));
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

server.listen(PORT, HOST, () => {
  console.log(`[sketchify-admin-auth] Microservice listening on http://${HOST}:${PORT}`);
  console.log(`  Login  : http://${HOST}:${PORT}/login`);
  console.log(`  Portal : http://${HOST}:${PORT}/portal  (protected — redirects if unauthenticated)`);
  console.log(`  Health : http://${HOST}:${PORT}/health`);
});
