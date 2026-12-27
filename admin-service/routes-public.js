'use strict';

const oracledb = require('oracledb');
const db = require('./db');
const { normalizeCouponCode, computeCouponState, formatCouponBenefit, evaluateCoupon } = require('./coupons-util');

const SORT_SQL = {
  price_asc: 'p.price_bdt ASC, p.product_id ASC',
  price_desc: 'p.price_bdt DESC, p.product_id ASC',
  rating: 'p.rating DESC, p.product_id ASC',
  newest: 'p.created_at DESC, p.product_id DESC',
};

async function handlePublicApi(req, res, parsedUrl, sendJson, readJsonBody) {
  const method = req.method.toUpperCase();
  const pathname = parsedUrl.pathname;

  // POST /api/newsletter
  if (method === 'POST' && pathname === '/api/newsletter') {
    let body;
    try { body = await readJsonBody(req); } catch (_) {
      sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
      return true;
    }
    const email = String(body.email || '').trim().toLowerCase();
    if (!email || !email.includes('@')) {
      sendJson(res, 400, { ok: false, message: 'Valid email is required.' });
      return true;
    }
    try {
      await db.query(
        `MERGE INTO newsletter_subscribers ns
         USING (SELECT :email AS email FROM DUAL) src
         ON (LOWER(ns.email) = src.email)
         WHEN NOT MATCHED THEN INSERT (email) VALUES (:email)`,
        { email },
        { autoCommit: true }
      );
      sendJson(res, 200, { ok: true, message: 'Subscribed to studio notes.' });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Subscription failed.' });
    }
    return true;
  }

  // POST /api/contact
  if (method === 'POST' && pathname === '/api/contact') {
    let body;
    try { body = await readJsonBody(req, 16384); } catch (_) {
      sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
      return true;
    }
    const senderName = String(body.sender_name || body.name || '').trim().slice(0, 120);
    const senderEmail = String(body.sender_email || body.email || '').trim().toLowerCase().slice(0, 160);
    const subject = String(body.subject || '').trim().slice(0, 180) || 'General inquiry';
    const message = String(body.message || '').trim().slice(0, 2000);
    if (!senderName || !senderEmail || !senderEmail.includes('@') || !message) {
      sendJson(res, 400, { ok: false, message: 'Name, valid email, and message are required.' });
      return true;
    }
    const validTopics = ['GIFTING', 'RESTOCK', 'ORDER_HELP', 'STUDIO'];
    const rawTopic = String(body.category_tag || '').trim().toUpperCase();
    let categoryTag = validTopics.includes(rawTopic) ? rawTopic : '';
    if (!categoryTag) {
      const hay = `${subject} ${message}`;
      if (/gift|wrap|ribbon|birthday/i.test(hay)) categoryTag = 'GIFTING';
      else if (/order|deliver|parcel|dispatch|address/i.test(hay)) categoryTag = 'ORDER_HELP';
      else if (/stock|restock|available|back in/i.test(hay)) categoryTag = 'RESTOCK';
      else categoryTag = 'STUDIO';
    }
    try {
      const uRes = await db.query(
        'SELECT user_id FROM users WHERE LOWER(email) = :senderEmail FETCH NEXT 1 ROWS ONLY',
        { senderEmail }
      );
      const userId = uRes.rows[0]?.USER_ID || null;
      const ins = await db.query(
        `INSERT INTO contact_feedback (user_id, sender_name, sender_email, subject, message, category_tag, status)
         VALUES (:userId, :senderName, :senderEmail, :subject, :message, :categoryTag, 'OPEN')
         RETURNING feedback_id INTO :fid`,
        {
          userId,
          senderName,
          senderEmail,
          subject,
          message,
          categoryTag,
          fid: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
        },
        { autoCommit: true }
      );
      sendJson(res, 201, {
        ok: true,
        feedback_id: ins.outBinds.fid[0],
        category_tag: categoryTag,
        message: 'Thank you—your note has reached the studio desk.',
      });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to submit message.' });
    }
    return true;
  }

  // POST /api/coupons/validate
  if (method === 'POST' && pathname === '/api/coupons/validate') {
    let body;
    try { body = await readJsonBody(req); } catch (_) {
      sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
      return true;
    }
    const code = normalizeCouponCode(body.code);
    if (!code) {
      sendJson(res, 400, { ok: false, message: 'Enter a promo code first.' });
      return true;
    }
    const subtotal = Math.max(0, Number(body.subtotal_bdt ?? body.subtotal) || 0);
    const deliveryFee = Math.max(0, Number(body.delivery_fee_bdt ?? body.deliveryFee) || 0);
    try {
      const r = await db.query('SELECT * FROM coupons WHERE UPPER(code) = :code', { code });
      const result = evaluateCoupon(r.rows[0] || null, subtotal, deliveryFee);
      if (!result.ok) {
        sendJson(res, result.reason === 'NOT_FOUND' ? 404 : 400, result);
        return true;
      }
      sendJson(res, 200, result);
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Could not verify promo code.' });
    }
    return true;
  }

  // POST /api/products/:slug/reviews
  if (method === 'POST' && pathname.startsWith('/api/products/') && pathname.endsWith('/reviews')) {
    const slug = decodeURIComponent(pathname.slice('/api/products/'.length, -'/reviews'.length)).trim();
    if (!slug || slug.includes('/')) return false;
    let body;
    try { body = await readJsonBody(req, 16384); } catch (_) {
      sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
      return true;
    }
    const rating = Math.round(Number(body.rating));
    const reviewText = String(body.review_text || '').trim().slice(0, 1000);
    const authorName = String(body.author_name || 'Verified Artist').trim().slice(0, 120) || 'Verified Artist';
    const surfaceTag = String(body.surface_tag || 'Sketchbook').trim().slice(0, 60) || 'Sketchbook';
    if (!Number.isFinite(rating) || rating < 1 || rating > 5 || reviewText.length < 4) {
      sendJson(res, 400, { ok: false, message: 'Rating (1–5) and a short review are required.' });
      return true;
    }
    try {
      const pRes = await db.query('SELECT product_id FROM products WHERE slug = :slug', { slug });
      if (!pRes.rows.length) {
        sendJson(res, 404, { ok: false, message: 'Product not found.' });
        return true;
      }
      const ins = await db.query(
        `INSERT INTO product_reviews (product_id, user_id, author_name, surface_tag, rating, review_text, is_approved)
         VALUES (:pid, NULL, :authorName, :surfaceTag, :rating, :reviewText, 0)
         RETURNING review_id INTO :rid`,
        {
          pid: pRes.rows[0].PRODUCT_ID,
          authorName,
          surfaceTag,
          rating,
          reviewText,
          rid: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
        },
        { autoCommit: true }
      );
      sendJson(res, 201, { ok: true, review_id: ins.outBinds.rid[0], status: 'pending' });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to submit review.' });
    }
    return true;
  }

  // POST /api/products/:slug/questions
  if (method === 'POST' && pathname.startsWith('/api/products/') && pathname.endsWith('/questions')) {
    const slug = decodeURIComponent(pathname.slice('/api/products/'.length, -'/questions'.length)).trim();
    if (!slug || slug.includes('/')) return false;
    let body;
    try { body = await readJsonBody(req, 16384); } catch (_) {
      sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
      return true;
    }
    const askerName = String(body.asker_name || body.name || '').trim().slice(0, 120);
    const askerEmail = String(body.asker_email || body.email || '').trim().toLowerCase().slice(0, 160) || null;
    const questionText = String(body.question_text || body.question || '').trim().slice(0, 1000);
    if (!askerName || questionText.length < 5) {
      sendJson(res, 400, { ok: false, message: 'Name and a question (5+ chars) are required.' });
      return true;
    }
    try {
      const pRes = await db.query('SELECT product_id FROM products WHERE slug = :slug', { slug });
      if (!pRes.rows.length) {
        sendJson(res, 404, { ok: false, message: 'Product not found.' });
        return true;
      }
      const ins = await db.query(
        `INSERT INTO product_questions (product_id, user_id, asker_name, asker_email, question_text, is_published)
         VALUES (:pid, NULL, :askerName, :askerEmail, :questionText, 1)
         RETURNING question_id INTO :qid`,
        {
          pid: pRes.rows[0].PRODUCT_ID,
          askerName,
          askerEmail,
          questionText,
          qid: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
        },
        { autoCommit: true }
      );
      sendJson(res, 201, { ok: true, question_id: ins.outBinds.qid[0] });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to submit question.' });
    }
    return true;
  }

  if (method !== 'GET') return false;

  // GET /api/coupons/active
  if (pathname === '/api/coupons/active') {
    try {
      const r = await db.query('SELECT * FROM coupons WHERE is_active = 1 ORDER BY min_order_bdt ASC, coupon_id ASC');
      const items = r.rows
        .filter((row) => computeCouponState(row) === 'ACTIVE')
        .slice(0, 4)
        .map((row) => ({
          code: row.CODE,
          title: row.TITLE,
          discount_type: row.DISCOUNT_TYPE,
          discount_value: Number(row.DISCOUNT_VALUE || 0),
          min_order_bdt: Number(row.MIN_ORDER_BDT || 0),
          max_discount_bdt: row.MAX_DISCOUNT_BDT != null ? Number(row.MAX_DISCOUNT_BDT) : null,
          summary_label: formatCouponBenefit(row.DISCOUNT_TYPE, row.DISCOUNT_VALUE, row.MAX_DISCOUNT_BDT),
        }));
      sendJson(res, 200, { ok: true, items });
    } catch (err) {
      sendJson(res, 500, { ok: false, items: [] });
    }
    return true;
  }

  // 1. GET /api/categories
  if (pathname === '/api/categories') {
    try {
      const result = await db.query(`
        SELECT c.category_id, c.slug, c.display_name, c.group_name, c.sort_order,
               COUNT(p.product_id) AS product_count
        FROM categories c
        LEFT JOIN products p ON p.category_id = c.category_id
        GROUP BY c.category_id, c.slug, c.display_name, c.group_name, c.sort_order
        ORDER BY c.sort_order ASC, c.category_id ASC
      `);
      sendJson(res, 200, { ok: true, items: result.rows });
    } catch (err) {
      sendJson(res, 500, { ok: false, error: 'Failed to load categories' });
    }
    return true;
  }

  // 2. GET /api/products
  if (pathname === '/api/products') {
    try {
      const sp = parsedUrl.searchParams;
      const where = ['1 = 1'];
      const binds = {};

      const cat = (sp.get('cat') || '').trim().toLowerCase();
      if (cat && cat !== 'all') {
        where.push('LOWER(c.slug) = :cat');
        binds.cat = cat;
      }

      const skill = (sp.get('skill') || '').trim().toLowerCase();
      if (skill && skill !== 'all') {
        where.push('(LOWER(p.skill_level) = :skill OR LOWER(p.skill_level) = \'all\')');
        binds.skill = skill;
      }

      const search = (sp.get('search') || '').trim().toLowerCase();
      if (search) {
        where.push('(LOWER(p.title) LIKE :q OR LOWER(p.short_desc) LIKE :q)');
        binds.q = `%${search}%`;
      }

      if (sp.get('featured') === '1') {
        where.push('p.is_featured = 1');
      }
      if (sp.get('starter') === '1') {
        where.push('p.is_starter_kit = 1');
      }

      const page = Math.max(1, parseInt(sp.get('page') || '1', 10) || 1);
      const limit = Math.min(100, Math.max(1, parseInt(sp.get('limit') || '24', 10) || 24));
      const offset = (page - 1) * limit;
      const orderBy = SORT_SQL[sp.get('sort')] || 'p.product_id ASC';
      const whereClause = where.join(' AND ');

      const countRes = await db.query(
        `SELECT COUNT(*) AS TOTAL
         FROM products p
         JOIN categories c ON c.category_id = p.category_id
         WHERE ${whereClause}`,
        binds
      );
      const total = countRes.rows[0] ? countRes.rows[0].TOTAL : 0;

      const listRes = await db.query(
        `SELECT p.product_id, p.slug, p.title, p.short_desc, p.how_to_use,
                p.price_bdt, p.stock_qty, p.in_stock, p.skill_level, p.rating,
                p.badge_label, p.image_path, p.image_width, p.image_height,
                p.image_alt, p.tone_class, p.is_featured, p.is_starter_kit,
                c.slug AS category_slug, c.display_name AS category_name
         FROM products p
         JOIN categories c ON c.category_id = p.category_id
         WHERE ${whereClause}
         ORDER BY ${orderBy}
         OFFSET :offset ROWS FETCH NEXT :limit ROWS ONLY`,
        { ...binds, offset, limit }
      );

      sendJson(res, 200, {
        ok: true,
        total,
        page,
        limit,
        items: listRes.rows,
      });
    } catch (err) {
      sendJson(res, 500, { ok: false, error: 'Failed to load products' });
    }
    return true;
  }

  // 3. GET /api/products/:slug/reviews
  if (pathname.startsWith('/api/products/') && pathname.endsWith('/reviews')) {
    const slug = decodeURIComponent(
      pathname.slice('/api/products/'.length, -'/reviews'.length)
    ).trim();
    if (!slug || slug.includes('/')) return false;
    try {
      const r = await db.query(
        `SELECT pr.review_id, pr.rating, pr.review_text, pr.surface_tag,
                pr.admin_reply, pr.replied_at, pr.helpful_count, pr.created_at,
                COALESCE(pr.author_name, u.full_name, 'Artist') AS author_name,
                COALESCE(u.skill_level, 'Artist') AS skill_level
         FROM product_reviews pr
         JOIN products p ON p.product_id = pr.product_id
         LEFT JOIN users u ON u.user_id = pr.user_id
         WHERE p.slug = :slug AND pr.is_approved = 1
         ORDER BY pr.created_at DESC`,
        { slug }
      );
      sendJson(res, 200, { ok: true, items: r.rows });
    } catch (err) {
      sendJson(res, 500, { ok: false, error: 'Failed to load reviews' });
    }
    return true;
  }

  // 3b. GET /api/products/:slug/questions
  if (pathname.startsWith('/api/products/') && pathname.endsWith('/questions')) {
    const slug = decodeURIComponent(
      pathname.slice('/api/products/'.length, -'/questions'.length)
    ).trim();
    if (!slug || slug.includes('/')) return false;
    try {
      const r = await db.query(
        `SELECT pq.question_id, pq.asker_name, pq.question_text, pq.answer_text,
                pq.answered_by, pq.created_at, pq.answered_at
         FROM product_questions pq
         JOIN products p ON p.product_id = pq.product_id
         WHERE p.slug = :slug AND pq.is_published = 1 AND pq.answer_text IS NOT NULL
         ORDER BY pq.created_at DESC`,
        { slug }
      );
      sendJson(res, 200, { ok: true, items: r.rows });
    } catch (err) {
      sendJson(res, 500, { ok: false, error: 'Failed to load questions' });
    }
    return true;
  }

  // 4. GET /api/products/:slug
  if (pathname.startsWith('/api/products/')) {
    const slug = decodeURIComponent(pathname.slice('/api/products/'.length)).trim();
    if (!slug || slug.includes('/')) return false;
    try {
      const result = await db.query(
        `SELECT p.*, c.slug AS category_slug, c.display_name AS category_name
         FROM products p
         JOIN categories c ON c.category_id = p.category_id
         WHERE p.slug = :slug`,
        { slug }
      );
      if (!result.rows.length) {
        sendJson(res, 404, { ok: false, error: 'Product not found' });
        return true;
      }
      sendJson(res, 200, { ok: true, item: result.rows[0] });
    } catch (err) {
      sendJson(res, 500, { ok: false, error: 'Failed to load product' });
    }
    return true;
  }

  // 4. GET /api/starter-bundles
  if (pathname === '/api/starter-bundles') {
    try {
      const bundlesRes = await db.query(`
        SELECT bundle_id, slug, tier_label, title, description, target_budget
        FROM starter_bundles
        ORDER BY target_budget ASC, bundle_id ASC
      `);
      const itemsRes = await db.query(`
        SELECT bi.bundle_id, bi.sort_order,
               p.product_id, p.slug, p.title, p.price_bdt, p.image_path, p.image_alt,
               c.slug AS category_slug
        FROM starter_bundle_items bi
        JOIN products p ON p.product_id = bi.product_id
        JOIN categories c ON c.category_id = p.category_id
        ORDER BY bi.bundle_id ASC, bi.sort_order ASC
      `);

      const byBundle = new Map();
      for (const row of itemsRes.rows) {
        if (!byBundle.has(row.BUNDLE_ID)) byBundle.set(row.BUNDLE_ID, []);
        byBundle.get(row.BUNDLE_ID).push(row);
      }

      const items = bundlesRes.rows.map((b) => ({
        ...b,
        products: byBundle.get(b.BUNDLE_ID) || [],
      }));
      sendJson(res, 200, { ok: true, items });
    } catch (err) {
      sendJson(res, 500, { ok: false, error: 'Failed to load starter bundles' });
    }
    return true;
  }

  // 5. GET /api/journal & GET /api/journal/:slug
  if (pathname === '/api/journal') {
    try {
      const cat = (parsedUrl.searchParams.get('cat') || '').trim().toLowerCase();
      const where = cat && cat !== 'all'
        ? 'WHERE is_published = 1 AND LOWER(category_tag) = :cat'
        : 'WHERE is_published = 1';
      const binds = cat && cat !== 'all' ? { cat } : {};
      const r = await db.query(
        `SELECT article_id, slug, category_tag, title, excerpt, read_minutes, cover_image, is_published, published_at
         FROM journal_articles ${where}
         ORDER BY published_at DESC, article_id ASC`,
        binds
      );
      sendJson(res, 200, { ok: true, items: r.rows });
    } catch (err) {
      sendJson(res, 500, { ok: false, error: 'Failed to load journal articles' });
    }
    return true;
  }

  if (pathname.startsWith('/api/journal/')) {
    const slug = decodeURIComponent(pathname.slice('/api/journal/'.length)).trim();
    if (!slug || slug.includes('/')) return false;
    try {
      const r = await db.query('SELECT * FROM journal_articles WHERE slug = :slug', { slug });
      if (!r.rows.length) {
        sendJson(res, 404, { ok: false, error: 'Article not found' });
        return true;
      }
      sendJson(res, 200, { ok: true, item: r.rows[0] });
    } catch (err) {
      sendJson(res, 500, { ok: false, error: 'Failed to load article' });
    }
    return true;
  }

  return false;
}

module.exports = { handlePublicApi };
