'use strict';

const crypto = require('crypto');
const oracledb = require('oracledb');
const db = require('./db');
const { TOKEN_SECRET, hashPassword } = require('./config');
const { verifyPassword } = require('./auth');
const { normalizeCouponCode, evaluateCoupon } = require('./coupons-util');

const CUST_COOKIE = 'sk_cust_sid';
const CUST_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function signCustomerToken(user) {
  const payload = {
    uid: user.USER_ID,
    email: user.EMAIL,
    name: user.FULL_NAME,
    role: user.ROLE,
    exp: Date.now() + CUST_TTL_MS,
  };
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(body).digest('base64url');
  return `${body}.${sig}`;
}

function getCustomerSession(req) {
  const rawCookie = req.headers.cookie || '';
  const match = rawCookie.match(new RegExp(`(?:^|;\\s*)${CUST_COOKIE}=([^;]+)`));
  if (!match) return null;
  const parts = decodeURIComponent(match[1]).split('.');
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  const expected = crypto.createHmac('sha256', TOKEN_SECRET).update(body).digest('base64url');
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (!payload.uid || Date.now() > payload.exp) return null;
    return payload;
  } catch (_) {
    return null;
  }
}

function buildCustCookie(token, maxAgeSec) {
  return `${CUST_COOKIE}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAgeSec}`;
}

async function handleCustomerApi(req, res, parsedUrl, sendJson, readJsonBody) {
  const method = req.method.toUpperCase();
  const pathname = parsedUrl.pathname;

  // 1. POST /api/customer/register
  if (method === 'POST' && pathname === '/api/customer/register') {
    let body;
    try { body = await readJsonBody(req); } catch (_) {
      sendJson(res, 400, { ok: false, message: 'Invalid JSON body.' });
      return true;
    }
    const fullName = String(body.full_name || body.fullName || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const phone = String(body.phone || '').trim() || null;
    const rawSkill = body.skill_level || body.level;
    const skillLevel = ['beginner', 'intermediate', 'advanced'].includes(rawSkill)
      ? rawSkill
      : 'beginner';
    const rawBudget = body.budget_range || body.budget;
    const budgetRange = ['under', 'mid', 'high', 'over'].includes(rawBudget)
      ? rawBudget
      : null;
    const interestsRaw = Array.isArray(body.interests)
      ? body.interests.map((s) => String(s || '').trim()).filter(Boolean).join(',')
      : String(body.interests || '').trim();
    const interests = interestsRaw ? interestsRaw.slice(0, 255) : null;

    if (!fullName || !email || password.length < 6) {
      sendJson(res, 400, { ok: false, message: 'Name, valid email, and password (6+ chars) are required.' });
      return true;
    }

    try {
      const existing = await db.query('SELECT user_id FROM users WHERE LOWER(email) = :email', { email });
      if (existing.rows.length) {
        sendJson(res, 409, { ok: false, message: 'An account with this email already exists.' });
        return true;
      }

      const passwordHash = hashPassword(password);
      const ins = await db.query(
        `INSERT INTO users (full_name, email, password_hash, phone, role, skill_level, budget_range, interests)
         VALUES (:fullName, :email, :passwordHash, :phone, 'CUSTOMER', :skillLevel, :budgetRange, :interests)
         RETURNING user_id INTO :id`,
        {
          fullName,
          email,
          passwordHash,
          phone,
          skillLevel,
          budgetRange,
          interests,
          id: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
        },
        { autoCommit: true }
      );

      const user = {
        USER_ID: ins.outBinds.id[0],
        FULL_NAME: fullName,
        EMAIL: email,
        ROLE: 'CUSTOMER',
        SKILL_LEVEL: skillLevel,
      };
      const token = signCustomerToken(user);
      sendJson(
        res,
        201,
        { ok: true, user: { id: user.USER_ID, fullName, email, phone: phone || '', role: 'CUSTOMER', skillLevel, budgetRange: budgetRange || '', interests: interests || '' } },
        { 'Set-Cookie': buildCustCookie(token, Math.floor(CUST_TTL_MS / 1000)) }
      );
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Registration failed.' });
    }
    return true;
  }

  // 2. POST /api/customer/login
  if (method === 'POST' && pathname === '/api/customer/login') {
    let body;
    try { body = await readJsonBody(req); } catch (_) {
      sendJson(res, 400, { ok: false, message: 'Invalid JSON body.' });
      return true;
    }
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    if (!email || !password) {
      sendJson(res, 400, { ok: false, message: 'Email and password are required.' });
      return true;
    }

    try {
      const r = await db.query(
        'SELECT user_id, full_name, email, phone, password_hash, role, skill_level, budget_range, interests, is_active FROM users WHERE LOWER(email) = :email',
        { email }
      );
      const user = r.rows[0];
      if (!user || !user.IS_ACTIVE || !verifyPassword(password, user.PASSWORD_HASH)) {
        sendJson(res, 401, { ok: false, message: 'Invalid email or password.' });
        return true;
      }
      const token = signCustomerToken(user);
      sendJson(
        res,
        200,
        {
          ok: true,
          user: {
            id: user.USER_ID,
            fullName: user.FULL_NAME,
            email: user.EMAIL,
            phone: user.PHONE || '',
            role: user.ROLE,
            skillLevel: user.SKILL_LEVEL || 'beginner',
            budgetRange: user.BUDGET_RANGE || '',
            interests: user.INTERESTS || '',
          },
        },
        { 'Set-Cookie': buildCustCookie(token, Math.floor(CUST_TTL_MS / 1000)) }
      );
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Login failed.' });
    }
    return true;
  }

  // 3. POST /api/customer/logout
  if (method === 'POST' && pathname === '/api/customer/logout') {
    sendJson(res, 200, { ok: true }, { 'Set-Cookie': buildCustCookie('', 0) });
    return true;
  }

  // 4. GET /api/customer/me
  if (method === 'GET' && pathname === '/api/customer/me') {
    const sess = getCustomerSession(req);
    if (!sess) {
      sendJson(res, 401, { ok: false, authenticated: false });
      return true;
    }
    try {
      const uRes = await db.query(
        'SELECT user_id, full_name, email, phone, role, skill_level, budget_range, interests, created_at FROM users WHERE user_id = :id',
        { id: sess.uid }
      );
      if (!uRes.rows.length) {
        sendJson(res, 401, { ok: false, authenticated: false });
        return true;
      }
      const aRes = await db.query(
        'SELECT address_id, label, delivery_zone, street_address, area_city, postcode, is_default FROM user_addresses WHERE user_id = :id ORDER BY is_default DESC, address_id DESC',
        { id: sess.uid }
      );
      sendJson(res, 200, { ok: true, authenticated: true, user: uRes.rows[0], addresses: aRes.rows });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to load profile.' });
    }
    return true;
  }

  // 4b. PUT /api/customer/me (update profile)
  if (method === 'PUT' && pathname === '/api/customer/me') {
    const sess = getCustomerSession(req);
    if (!sess) {
      sendJson(res, 401, { ok: false, message: 'Sign in required.' });
      return true;
    }
    let body;
    try { body = await readJsonBody(req); } catch (_) {
      sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
      return true;
    }
    const skill = ['beginner', 'intermediate', 'advanced'].includes(body.skill_level) ? body.skill_level : null;
    const budget = ['under', 'mid', 'high', 'over'].includes(body.budget_range) ? body.budget_range : null;
    try {
      await db.query(
        `UPDATE users
         SET full_name = COALESCE(:fullName, full_name),
             phone = COALESCE(:phone, phone),
             skill_level = COALESCE(:skill, skill_level),
             budget_range = COALESCE(:budget, budget_range),
             interests = COALESCE(:interests, interests)
         WHERE user_id = :id`,
        {
          id: sess.uid,
          fullName: body.full_name !== undefined ? String(body.full_name).trim() || null : null,
          phone: body.phone !== undefined ? String(body.phone).trim() || null : null,
          skill,
          budget,
          interests: body.interests !== undefined ? String(body.interests).trim() || null : null,
        },
        { autoCommit: true }
      );
      sendJson(res, 200, { ok: true });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to update profile.' });
    }
    return true;
  }

  // 4c. GET / POST /api/customer/inquiries (Studio support & replies)
  if (pathname === '/api/customer/inquiries') {
    const sess = getCustomerSession(req);
    if (!sess) {
      sendJson(res, 401, { ok: false, authenticated: false, message: 'Sign in required.' });
      return true;
    }

    async function loadUserInquiries() {
      const r = await db.query(
        `SELECT feedback_id, subject, message, status, category_tag,
                reply_text, replied_by, replied_at, created_at
         FROM contact_feedback
         WHERE user_id = :userId OR LOWER(sender_email) = LOWER(:email)
         ORDER BY created_at DESC, feedback_id DESC
         FETCH NEXT 50 ROWS ONLY`,
        { userId: sess.uid, email: sess.email }
      );
      return r.rows.map((row) => ({
        feedback_id: Number(row.FEEDBACK_ID),
        subject: row.SUBJECT || 'Studio inquiry',
        message: row.MESSAGE || '',
        status: String(row.STATUS || 'OPEN').toUpperCase(),
        category_tag: String(row.CATEGORY_TAG || 'STUDIO').toUpperCase(),
        reply_text: row.REPLY_TEXT || '',
        replied_by: row.REPLIED_BY || '',
        replied_at: row.REPLIED_AT ? new Date(row.REPLIED_AT).toISOString() : null,
        created_at: row.CREATED_AT ? new Date(row.CREATED_AT).toISOString() : null,
      }));
    }

    if (method === 'GET') {
      try {
        const items = await loadUserInquiries();
        sendJson(res, 200, { ok: true, items });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to load studio replies.' });
      }
      return true;
    }

    if (method === 'POST') {
      let body;
      try { body = await readJsonBody(req, 16384); } catch (_) {
        sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
        return true;
      }
      const subject = String(body.subject || body.topic || '').trim().slice(0, 180) || 'Studio inquiry';
      const message = String(body.message || '').trim().slice(0, 2000);
      if (message.length < 4) {
        sendJson(res, 400, { ok: false, message: 'Please write a short message first.' });
        return true;
      }
      const validTopics = ['GIFTING', 'RESTOCK', 'ORDER_HELP', 'STUDIO'];
      const rawTag = String(body.category_tag || '').trim().toUpperCase();
      let categoryTag = validTopics.includes(rawTag) ? rawTag : '';
      if (!categoryTag) {
        const hay = `${subject} ${message}`;
        if (/gift|wrap|ribbon|birthday/i.test(hay)) categoryTag = 'GIFTING';
        else if (/order|deliver|parcel|dispatch|address/i.test(hay)) categoryTag = 'ORDER_HELP';
        else if (/stock|restock|available|back in|item|supply/i.test(hay)) categoryTag = 'RESTOCK';
        else categoryTag = 'STUDIO';
      }
      try {
        const ins = await db.query(
          `INSERT INTO contact_feedback (user_id, sender_name, sender_email, subject, message, category_tag, status)
           VALUES (:userId, :senderName, :senderEmail, :subject, :message, :categoryTag, 'OPEN')
           RETURNING feedback_id INTO :fid`,
          {
            userId: sess.uid,
            senderName: String(sess.name || 'Member').slice(0, 120),
            senderEmail: String(sess.email || '').toLowerCase().slice(0, 160),
            subject,
            message,
            categoryTag,
            fid: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
          },
          { autoCommit: true }
        );
        const items = await loadUserInquiries();
        sendJson(res, 201, { ok: true, feedback_id: ins.outBinds.fid[0], items });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Could not send studio note.' });
      }
      return true;
    }
  }

  // 4c. POST /api/customer/addresses & DELETE /api/customer/addresses/:id
  if (pathname === '/api/customer/addresses' || pathname.startsWith('/api/customer/addresses/')) {
    const sess = getCustomerSession(req);
    if (!sess) {
      sendJson(res, 401, { ok: false, message: 'Sign in required.' });
      return true;
    }
    try {
      if (method === 'POST' && pathname === '/api/customer/addresses') {
        const body = await readJsonBody(req);
        const street = String(body.street_address || '').trim();
        const areaCity = String(body.area_city || '').trim();
        if (!street || !areaCity) {
          sendJson(res, 400, { ok: false, message: 'street_address and area_city are required.' });
          return true;
        }
        const zone = body.delivery_zone === 'outside' ? 'outside' : 'dhaka';
        const isDefault = body.is_default ? 1 : 0;
        if (isDefault) {
          await db.query('UPDATE user_addresses SET is_default = 0 WHERE user_id = :userId', { userId: sess.uid }, { autoCommit: true });
        }
        const ins = await db.query(
          `INSERT INTO user_addresses (user_id, label, delivery_zone, street_address, area_city, postcode, is_default)
           VALUES (:userId, :label, :zone, :street, :areaCity, :postcode, :isDefault)
           RETURNING address_id INTO :id`,
          {
            userId: sess.uid,
            label: String(body.label || 'Home').trim(),
            zone,
            street,
            areaCity,
            postcode: String(body.postcode || '').trim() || null,
            isDefault,
            id: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
          },
          { autoCommit: true }
        );
        sendJson(res, 201, { ok: true, address_id: ins.outBinds.id[0] });
        return true;
      }

      if (method === 'DELETE' && pathname.startsWith('/api/customer/addresses/')) {
        const aid = Number(pathname.slice('/api/customer/addresses/'.length));
        await db.query('DELETE FROM user_addresses WHERE address_id = :aid AND user_id = :userId', { aid, userId: sess.uid }, { autoCommit: true });
        sendJson(res, 200, { ok: true });
        return true;
      }
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Address operation failed.' });
      return true;
    }
  }

  // 4d. POST /api/products/:slug/reviews
  if (method === 'POST' && pathname.startsWith('/api/products/') && pathname.endsWith('/reviews')) {
    const sess = getCustomerSession(req);
    if (!sess) {
      sendJson(res, 401, { ok: false, message: 'Sign in required.' });
      return true;
    }
    const slug = decodeURIComponent(pathname.slice('/api/products/'.length, -'/reviews'.length)).trim();
    let body;
    try { body = await readJsonBody(req); } catch (_) {
      sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
      return true;
    }
    const rating = Math.min(5, Math.max(1, Number(body.rating) || 5));
    const reviewText = String(body.review_text || '').trim();
    if (!slug || !reviewText) {
      sendJson(res, 400, { ok: false, message: 'review_text is required.' });
      return true;
    }
    try {
      const pRes = await db.query('SELECT product_id FROM products WHERE slug = :slug', { slug });
      if (!pRes.rows.length) {
        sendJson(res, 404, { ok: false, message: 'Product not found.' });
        return true;
      }
      await db.query(
        `INSERT INTO product_reviews (product_id, user_id, rating, review_text)
         VALUES (:pid, :userId, :rating, :reviewText)`,
        { pid: pRes.rows[0].PRODUCT_ID, userId: sess.uid, rating, reviewText },
        { autoCommit: true }
      );
      sendJson(res, 201, { ok: true });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to submit review.' });
    }
    return true;
  }

  // 5. Cart endpoints (/api/cart) — requires authenticated customer
  if (pathname === '/api/cart' || pathname.startsWith('/api/cart/')) {
    const sess = getCustomerSession(req);
    if (!sess) {
      sendJson(res, 401, { ok: false, message: 'Sign in required.' });
      return true;
    }
    try {
      if (method === 'GET' && pathname === '/api/cart') {
        const r = await db.query(
          `SELECT ci.cart_item_id, ci.product_id, ci.quantity,
                  p.slug, p.title, p.price_bdt, p.image_path, p.in_stock, p.stock_qty
           FROM cart_items ci
           JOIN products p ON p.product_id = ci.product_id
           WHERE ci.user_id = :userId
           ORDER BY ci.added_at DESC`,
          { userId: sess.uid }
        );
        sendJson(res, 200, { ok: true, items: r.rows });
        return true;
      }

      if (method === 'POST' && pathname === '/api/cart') {
        const body = await readJsonBody(req);
        const productId = Number(body.product_id);
        const qty = Math.min(99, Math.max(1, Number(body.quantity) || 1));
        if (!productId) {
          sendJson(res, 400, { ok: false, message: 'product_id is required.' });
          return true;
        }
        await db.query(
          `MERGE INTO cart_items ci
           USING (SELECT :userId AS user_id, :pid AS product_id FROM DUAL) src
           ON (ci.user_id = src.user_id AND ci.product_id = src.product_id)
           WHEN MATCHED THEN UPDATE SET ci.quantity = LEAST(99, ci.quantity + :qty), ci.updated_at = CURRENT_TIMESTAMP
           WHEN NOT MATCHED THEN INSERT (user_id, product_id, quantity) VALUES (:userId, :pid, :qty)`,
          { userId: sess.uid, pid: productId, qty },
          { autoCommit: true }
        );
        sendJson(res, 200, { ok: true });
        return true;
      }

      if (method === 'DELETE' && pathname.startsWith('/api/cart/')) {
        const pid = Number(pathname.slice('/api/cart/'.length));
        await db.query('DELETE FROM cart_items WHERE user_id = :userId AND product_id = :pid', { userId: sess.uid, pid }, { autoCommit: true });
        sendJson(res, 200, { ok: true });
        return true;
      }
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Cart operation failed.' });
      return true;
    }
  }

  // 6. Wishlist endpoints (/api/wishlist)
  if (pathname === '/api/wishlist' || pathname.startsWith('/api/wishlist/')) {
    const sess = getCustomerSession(req);
    if (!sess) {
      sendJson(res, 401, { ok: false, message: 'Sign in required.' });
      return true;
    }
    try {
      if (method === 'GET' && pathname === '/api/wishlist') {
        const r = await db.query(
          `SELECT wi.product_id, p.slug, p.title, p.price_bdt, p.image_path, p.in_stock
           FROM wishlist_items wi
           JOIN products p ON p.product_id = wi.product_id
           WHERE wi.user_id = :userId
           ORDER BY wi.created_at DESC`,
          { userId: sess.uid }
        );
        sendJson(res, 200, { ok: true, items: r.rows });
        return true;
      }

      if (method === 'POST' && pathname === '/api/wishlist') {
        const body = await readJsonBody(req);
        const productId = Number(body.product_id);
        if (!productId) {
          sendJson(res, 400, { ok: false, message: 'product_id is required.' });
          return true;
        }
        await db.query(
          `MERGE INTO wishlist_items wi
           USING (SELECT :userId AS user_id, :pid AS product_id FROM DUAL) src
           ON (wi.user_id = src.user_id AND wi.product_id = src.product_id)
           WHEN NOT MATCHED THEN INSERT (user_id, product_id) VALUES (:userId, :pid)`,
          { userId: sess.uid, pid: productId },
          { autoCommit: true }
        );
        sendJson(res, 200, { ok: true });
        return true;
      }

      if (method === 'DELETE' && pathname.startsWith('/api/wishlist/')) {
        const pid = Number(pathname.slice('/api/wishlist/'.length));
        await db.query('DELETE FROM wishlist_items WHERE user_id = :userId AND product_id = :pid', { userId: sess.uid, pid }, { autoCommit: true });
        sendJson(res, 200, { ok: true });
        return true;
      }
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Wishlist operation failed.' });
      return true;
    }
  }

  // 7. POST /api/orders & GET /api/orders
  if (pathname === '/api/orders') {
    const sess = getCustomerSession(req);
    if (method === 'GET') {
      if (!sess) {
        sendJson(res, 401, { ok: false, message: 'Sign in required.' });
        return true;
      }
      try {
        const r = await db.query(
          `SELECT order_id, order_ref, delivery_zone, area_city, payment_method,
                  subtotal_bdt, delivery_fee_bdt, total_bdt, order_status, created_at
           FROM orders
           WHERE user_id = :userId
           ORDER BY created_at DESC`,
          { userId: sess.uid }
        );
        sendJson(res, 200, { ok: true, items: r.rows });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to load orders.' });
      }
      return true;
    }

    if (method === 'POST') {
      let body;
      try { body = await readJsonBody(req, 32768); } catch (_) {
        sendJson(res, 400, { ok: false, message: 'Invalid order payload.' });
        return true;
      }

      const items = Array.isArray(body.items) ? body.items : [];
      const recipientName = String(body.recipient_name || '').trim();
      const recipientPhone = String(body.recipient_phone || '').trim();
      const recipientEmail = String(body.recipient_email || '').trim() || null;
      const zone = body.delivery_zone === 'outside' ? 'outside' : 'dhaka';
      const streetAddress = String(body.street_address || '').trim();
      const areaCity = String(body.area_city || '').trim();
      const postcode = String(body.postcode || '').trim() || null;
      const giftNote = String(body.gift_note || '').trim() || null;
      const paymentMethod = ['Cash on Delivery', 'bKash / Nagad', 'Card'].includes(body.payment_method)
        ? body.payment_method
        : 'Cash on Delivery';
      const walletPhone = String(body.wallet_sender_phone || '').trim() || null;

      if (!recipientName || !recipientPhone || !streetAddress || !areaCity || !items.length) {
        sendJson(res, 400, { ok: false, message: 'Recipient details, address, and at least one item are required.' });
        return true;
      }

      const conn = await db.getConnection();
      try {
        let subtotal = 0;
        const resolvedItems = [];

        for (const it of items) {
          const rawPid = Number(it.product_id || it.id);
          const rawSlug = String(it.slug || '').trim();
          const rawTitle = String(it.title || it.name || '').trim();
          const qty = Math.min(99, Math.max(1, Number(it.quantity ?? it.qty) || 1));

          let prod = null;
          if (Number.isInteger(rawPid) && rawPid > 0) {
            const pRes = await conn.execute(
              'SELECT product_id, title, price_bdt, stock_qty FROM products WHERE product_id = :pid',
              { pid: rawPid }
            );
            prod = pRes.rows[0] || null;
          }
          if (!prod && rawSlug) {
            const pRes = await conn.execute(
              'SELECT product_id, title, price_bdt, stock_qty FROM products WHERE LOWER(slug) = LOWER(:slug) FETCH FIRST 1 ROWS ONLY',
              { slug: rawSlug }
            );
            prod = pRes.rows[0] || null;
          }
          if (!prod && rawTitle) {
            const pRes = await conn.execute(
              'SELECT product_id, title, price_bdt, stock_qty FROM products WHERE LOWER(TRIM(title)) = LOWER(TRIM(:title)) FETCH FIRST 1 ROWS ONLY',
              { title: rawTitle }
            );
            prod = pRes.rows[0] || null;
          }

          if (prod) {
            const avail = Number(prod.STOCK_QTY || 0);
            if (avail < qty) {
              await conn.rollback();
              sendJson(res, 409, { ok: false, message: `Insufficient stock for ${prod.TITLE} (${avail} left).` });
              return true;
            }
            const unitPrice = Number(prod.PRICE_BDT || 0);
            const lineTotal = Number((unitPrice * qty).toFixed(2));
            subtotal += lineTotal;
            resolvedItems.push({ pid: prod.PRODUCT_ID, title: prod.TITLE, price: unitPrice, qty, lineTotal });
          } else {
            const fallbackTitle = (rawTitle || 'Studio Piece').slice(0, 200);
            const fallbackPrice = Math.max(0, Number(it.unit_price_bdt ?? it.numPrice ?? it.price) || 0);
            const lineTotal = Number((fallbackPrice * qty).toFixed(2));
            subtotal += lineTotal;
            resolvedItems.push({ pid: null, title: fallbackTitle, price: fallbackPrice, qty, lineTotal });
          }
        }

        const passedFee = body.delivery_fee_bdt !== undefined ? Number(body.delivery_fee_bdt) : NaN;
        const deliveryFee = Number.isFinite(passedFee) && passedFee >= 0
          ? passedFee
          : (subtotal >= 2500 ? 0 : (zone === 'outside' ? 130 : 80));

        const rawCoupon = normalizeCouponCode(body.coupon_code);
        let appliedCoupon = null;
        let discountBdt = 0;
        let appliedCouponId = null;

        if (rawCoupon) {
          const cRes = await conn.execute(
            'SELECT * FROM coupons WHERE UPPER(code) = :code FOR UPDATE',
            { code: rawCoupon }
          );
          const evalRes = evaluateCoupon(cRes.rows[0] || null, subtotal, deliveryFee);
          if (!evalRes.ok) {
            await conn.rollback();
            sendJson(res, 409, { ok: false, message: evalRes.message });
            return true;
          }
          appliedCoupon = evalRes.code;
          discountBdt = Number(evalRes.discount_bdt || 0);
          appliedCouponId = evalRes.coupon_id;
          await conn.execute(
            'UPDATE coupons SET used_count = used_count + 1 WHERE coupon_id = :cid',
            { cid: appliedCouponId }
          );
        }

        const totalBdt = Math.max(0, Number((subtotal + deliveryFee - discountBdt).toFixed(2)));

        let orderRef = `SK-2026-${Math.floor(1000 + Math.random() * 9000)}`;
        const dupRef = await conn.execute('SELECT order_id FROM orders WHERE order_ref = :ref', { ref: orderRef });
        if (dupRef.rows.length) {
          orderRef = `SK-2026-${Date.now().toString().slice(-5)}${Math.floor(10 + Math.random() * 89)}`;
        }

        const ordRes = await conn.execute(
          `INSERT INTO orders (
             order_ref, user_id, recipient_name, recipient_phone, recipient_email,
             delivery_zone, street_address, area_city, postcode, gift_note,
             payment_method, wallet_sender_phone, subtotal_bdt, delivery_fee_bdt,
             coupon_code, discount_bdt, total_bdt
           ) VALUES (
             :orderRef, :userId, :rName, :rPhone, :rEmail,
             :zone, :street, :areaCity, :postcode, :giftNote,
             :payMethod, :walletPhone, :subtotal, :deliveryFee,
             :couponCode, :discountBdt, :totalBdt
           ) RETURNING order_id INTO :oid`,
          {
            orderRef,
            userId: sess ? sess.uid : null,
            rName: recipientName,
            rPhone: recipientPhone,
            rEmail: recipientEmail,
            zone,
            street: streetAddress,
            areaCity,
            postcode,
            giftNote,
            payMethod: paymentMethod,
            walletPhone,
            subtotal,
            deliveryFee,
            couponCode: appliedCoupon,
            discountBdt,
            totalBdt,
            oid: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
          }
        );

        const orderId = ordRes.outBinds.oid[0];
        for (const li of resolvedItems) {
          await conn.execute(
            `INSERT INTO order_items (order_id, product_id, product_title, unit_price_bdt, quantity, line_total_bdt)
             VALUES (:oid, :pid, :title, :price, :qty, :lineTotal)`,
            { oid: orderId, pid: li.pid, title: li.title, price: li.price, qty: li.qty, lineTotal: li.lineTotal }
          );
          if (li.pid !== null) {
            await conn.execute(
              `UPDATE products
               SET stock_qty = stock_qty - :qty,
                   in_stock = CASE WHEN stock_qty - :qty > 0 THEN 1 ELSE 0 END
               WHERE product_id = :pid`,
              { qty: li.qty, pid: li.pid }
            );
          }
        }

        if (sess && body.clear_cart !== false) {
          await conn.execute('DELETE FROM cart_items WHERE user_id = :userId', { userId: sess.uid });
        }

        await conn.commit();
        sendJson(res, 201, {
          ok: true,
          order: {
            order_id: orderId,
            order_ref: orderRef,
            subtotal_bdt: subtotal,
            delivery_fee_bdt: deliveryFee,
            coupon_code: appliedCoupon || '',
            discount_bdt: discountBdt,
            total_bdt: totalBdt,
          },
        });
      } catch (err) {
        try { await conn.rollback(); } catch (_) {}
        sendJson(res, 500, { ok: false, message: 'Order creation failed.' });
      } finally {
        await conn.close();
      }
      return true;
    }
  }

  return false;
}

module.exports = { handleCustomerApi };
