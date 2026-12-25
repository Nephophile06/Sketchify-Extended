'use strict';

const oracledb = require('oracledb');
const db = require('./db');
const { buildOverviewPayload } = require('./overview-data');

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 140);
}

async function buildLiveOverview() {
  const base = buildOverviewPayload();

  const [prodAgg, catRows, userAgg, ordAgg, recentOrdRes, lowStockRes, recentCustRes] = await Promise.all([
    db.query(`
      SELECT COUNT(*) AS total_products,
             SUM(CASE WHEN in_stock = 1 THEN 1 ELSE 0 END) AS in_stock_count,
             SUM(CASE WHEN in_stock = 0 THEN 1 ELSE 0 END) AS out_of_stock_count,
             MIN(price_bdt) AS min_price,
             MAX(price_bdt) AS max_price
      FROM products
    `),
    db.query(`
      SELECT c.slug, c.display_name AS label, c.group_name,
             COUNT(p.product_id) AS product_count,
             ROUND(AVG(p.price_bdt), 0) AS avg_price
      FROM categories c
      LEFT JOIN products p ON p.category_id = c.category_id
      GROUP BY c.slug, c.display_name, c.group_name, c.sort_order
      ORDER BY c.sort_order ASC
    `),
    db.query(`
      SELECT COUNT(*) AS total_users,
             SUM(CASE WHEN role = 'CUSTOMER' THEN 1 ELSE 0 END) AS customers,
             SUM(CASE WHEN role = 'STAFF' THEN 1 ELSE 0 END) AS staff,
             SUM(CASE WHEN role = 'ADMIN' THEN 1 ELSE 0 END) AS admins
      FROM users
    `),
    db.query(`
      SELECT COUNT(*) AS total_orders,
             NVL(SUM(total_bdt), 0) AS total_revenue,
             SUM(CASE WHEN order_status = 'PROCESSING' THEN 1 ELSE 0 END) AS processing_cnt,
             SUM(CASE WHEN order_status = 'ON_THE_WAY' THEN 1 ELSE 0 END) AS on_the_way_cnt,
             SUM(CASE WHEN order_status = 'DELIVERED' THEN 1 ELSE 0 END) AS delivered_cnt,
             SUM(CASE WHEN order_status = 'CANCELLED' THEN 1 ELSE 0 END) AS cancelled_cnt
      FROM orders
    `),
    db.query(`
      SELECT order_ref, recipient_name, area_city, total_bdt, order_status, payment_method, created_at
      FROM orders
      ORDER BY created_at DESC
      FETCH NEXT 8 ROWS ONLY
    `),
    db.query(`
      SELECT p.product_id, p.title, p.stock_qty, p.price_bdt, c.display_name AS category_label
      FROM products p
      JOIN categories c ON c.category_id = p.category_id
      WHERE p.stock_qty <= 10 OR p.in_stock = 0
      ORDER BY p.stock_qty ASC, p.product_id ASC
      FETCH NEXT 8 ROWS ONLY
    `),
    db.query(`
      SELECT full_name, email, skill_level, interests, created_at
      FROM users
      WHERE role = 'CUSTOMER'
      ORDER BY created_at DESC
      FETCH NEXT 6 ROWS ONLY
    `),
  ]);

  const pRow = prodAgg.rows[0] || {};
  const uRow = userAgg.rows[0] || {};
  const oRow = ordAgg.rows[0] || {};

  const totalProducts = Number(pRow.TOTAL_PRODUCTS || 0);
  const inStockCount = Number(pRow.IN_STOCK_COUNT || 0);
  const totalOrders = Number(oRow.TOTAL_ORDERS || 0);
  const totalRevenue = Number(oRow.TOTAL_REVENUE || 0);
  const totalUsers = Number(uRow.TOTAL_USERS || 0);

  base.generatedAt = new Date().toISOString();
  base.source = 'oracle';
  base.catalogue.totalProducts = totalProducts;
  base.catalogue.inStockCount = inStockCount;
  base.catalogue.outOfStockCount = Number(pRow.OUT_OF_STOCK_COUNT || 0);
  base.catalogue.totalCategories = catRows.rows.length;
  base.catalogue.priceRange = {
    min: Number(pRow.MIN_PRICE || 0),
    max: Number(pRow.MAX_PRICE || 0),
  };
  base.pulse.inStockRatePct = totalProducts ? Number(((inStockCount / totalProducts) * 100).toFixed(1)) : 100;
  base.pulse.lowStockCount = lowStockRes.rows.length;

  base.ranges.all.ordersPlaced = totalOrders;
  base.ranges.all.revenueBdt = totalRevenue;
  base.ranges.all.avgOrderBdt = totalOrders ? Math.round(totalRevenue / totalOrders) : 0;
  base.ranges.all.usersTotal = totalUsers;
  base.ranges.all.usersNew = totalUsers;
  base.ranges.all.usersSub = `${uRow.CUSTOMERS || 0} customers · ${uRow.STAFF || 0} staff · ${uRow.ADMINS || 0} admin`;
  base.ranges.all.fulfilment = {
    processing: Number(oRow.PROCESSING_CNT || 0),
    onTheWay: Number(oRow.ON_THE_WAY_CNT || 0),
    delivered: Number(oRow.DELIVERED_CNT || 0),
    cancelled: Number(oRow.CANCELLED_CNT || 0),
  };

  if (recentOrdRes.rows.length) {
    base.recentOrders = recentOrdRes.rows.map((o) => ({
      ref: o.ORDER_REF,
      customer: o.RECIPIENT_NAME,
      city: o.AREA_CITY,
      totalBdt: Number(o.TOTAL_BDT),
      status: o.ORDER_STATUS,
      payment: o.PAYMENT_METHOD,
    }));
  }

  if (recentCustRes.rows.length) {
    base.recentCustomers = recentCustRes.rows.map((u) => ({
      name: u.FULL_NAME,
      email: u.EMAIL,
      level: u.SKILL_LEVEL,
      interests: u.INTERESTS || '—',
      joined: new Date(u.CREATED_AT).toLocaleDateString(),
    }));
  }

  return base;
}

async function handleAdminApi(req, res, parsedUrl, sendJson, readJsonBody, getAuthenticatedSession) {
  const pathname = parsedUrl.pathname;
  if (!pathname.startsWith('/api/admin/')) return false;

  const { session, expired } = getAuthenticatedSession(req);
  if (!session) {
    sendJson(res, 401, { ok: false, authenticated: false, reason: expired ? 'expired' : 'unauthenticated' });
    return true;
  }

  const method = req.method.toUpperCase();

  // 1. GET /api/admin/overview (live Oracle metrics)
  if (method === 'GET' && pathname === '/api/admin/overview') {
    try {
      const overview = await buildLiveOverview();
      sendJson(res, 200, { ok: true, admin: session.admin, authenticatedAt: session.createdAt, overview });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to load Oracle overview.' });
    }
    return true;
  }

  // 2. Admin Products CRUD (/api/admin/products)
  if (pathname === '/api/admin/products') {
    if (method === 'GET') {
      try {
        const sp = parsedUrl.searchParams;
        const page = Math.max(1, parseInt(sp.get('page') || '1', 10) || 1);
        const limit = Math.min(100, Math.max(1, parseInt(sp.get('limit') || '25', 10) || 25));
        const offset = (page - 1) * limit;
        const q = (sp.get('search') || '').trim().toLowerCase();
        const where = q ? 'WHERE LOWER(p.title) LIKE :q OR LOWER(p.slug) LIKE :q' : '';
        const binds = q ? { q: `%${q}%` } : {};

        const cRes = await db.query(`SELECT COUNT(*) AS TOTAL FROM products p ${where}`, binds);
        const r = await db.query(
          `SELECT p.product_id, p.category_id, p.slug, p.title, p.price_bdt, p.stock_qty, p.in_stock,
                  p.skill_level, p.rating, p.badge_label, p.image_path, p.is_featured, p.is_starter_kit,
                  c.slug AS category_slug, c.display_name AS category_name
           FROM products p
           JOIN categories c ON c.category_id = p.category_id
           ${where}
           ORDER BY p.product_id DESC
           OFFSET :offset ROWS FETCH NEXT :limit ROWS ONLY`,
          { ...binds, offset, limit }
        );
        sendJson(res, 200, { ok: true, total: cRes.rows[0].TOTAL, page, limit, items: r.rows });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to load products.' });
      }
      return true;
    }

    if (method === 'POST') {
      let body;
      try { body = await readJsonBody(req, 16384); } catch (_) {
        sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
        return true;
      }
      const title = String(body.title || '').trim();
      const categoryId = Number(body.category_id);
      const priceBdt = Number(body.price_bdt);
      const imagePath = String(body.image_path || '').trim();
      if (!title || !categoryId || !(priceBdt >= 0) || !imagePath) {
        sendJson(res, 400, { ok: false, message: 'title, category_id, price_bdt, and image_path are required.' });
        return true;
      }
      const slug = slugify(body.slug || `${title}-${Date.now().toString().slice(-4)}`);
      const stockQty = Math.max(0, Number(body.stock_qty ?? 25));
      const inStock = stockQty > 0 ? 1 : 0;
      const skillLevel = ['beginner', 'intermediate', 'advanced', 'all'].includes(body.skill_level)
        ? body.skill_level
        : 'beginner';

      try {
        const ins = await db.query(
          `INSERT INTO products (
             category_id, slug, title, short_desc, how_to_use, price_bdt,
             stock_qty, in_stock, skill_level, badge_label, image_path, cloudinary_id, image_alt
           ) VALUES (
             :categoryId, :slug, :title, :shortDesc, :howToUse, :priceBdt,
             :stockQty, :inStock, :skillLevel, :badgeLabel, :imagePath, :cloudinaryId, :imageAlt
           ) RETURNING product_id INTO :pid`,
          {
            categoryId,
            slug,
            title,
            shortDesc: String(body.short_desc || '').trim() || null,
            howToUse: String(body.how_to_use || '').trim() || null,
            priceBdt,
            stockQty,
            inStock,
            skillLevel,
            badgeLabel: String(body.badge_label || '').trim() || null,
            imagePath,
            cloudinaryId: String(body.cloudinary_id || '').trim() || null,
            imageAlt: String(body.image_alt || title).trim(),
            pid: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
          },
          { autoCommit: true }
        );
        sendJson(res, 201, { ok: true, product_id: ins.outBinds.pid[0], slug });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to create product.' });
      }
      return true;
    }
  }

  if (pathname.startsWith('/api/admin/products/')) {
    const pid = Number(pathname.slice('/api/admin/products/'.length));
    if (!pid) {
      sendJson(res, 400, { ok: false, message: 'Invalid product_id.' });
      return true;
    }
    if (method === 'PUT') {
      let body;
      try { body = await readJsonBody(req, 16384); } catch (_) {
        sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
        return true;
      }
      try {
        const upd = await db.query(
          `UPDATE products
           SET title = COALESCE(:title, title),
               price_bdt = COALESCE(:priceBdt, price_bdt),
               stock_qty = COALESCE(:stockQty, stock_qty),
               in_stock = COALESCE(:inStock, in_stock),
               image_path = COALESCE(:imagePath, image_path),
               badge_label = :badgeLabel
           WHERE product_id = :pid`,
          {
            pid,
            title: body.title !== undefined ? String(body.title).trim() : null,
            priceBdt: body.price_bdt !== undefined ? Number(body.price_bdt) : null,
            stockQty: body.stock_qty !== undefined ? Math.max(0, Number(body.stock_qty)) : null,
            inStock: body.in_stock !== undefined ? (body.in_stock ? 1 : 0) : null,
            imagePath: body.image_path !== undefined ? String(body.image_path).trim() : null,
            badgeLabel: body.badge_label !== undefined ? (String(body.badge_label).trim() || null) : null,
          },
          { autoCommit: true }
        );
        sendJson(res, 200, { ok: true, updated: upd.rowsAffected || 0 });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to update product.' });
      }
      return true;
    }
    if (method === 'DELETE') {
      try {
        const del = await db.query('DELETE FROM products WHERE product_id = :pid', { pid }, { autoCommit: true });
        sendJson(res, 200, { ok: true, deleted: del.rowsAffected || 0 });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to delete product.' });
      }
      return true;
    }
  }

  // 3. Admin Orders (/api/admin/orders)
  if (method === 'GET' && pathname === '/api/admin/orders') {
    try {
      const r = await db.query(`
        SELECT o.order_id, o.order_ref, o.recipient_name, o.recipient_phone,
               o.delivery_zone, o.area_city, o.payment_method, o.subtotal_bdt,
               o.delivery_fee_bdt, o.total_bdt, o.order_status, o.created_at,
               (SELECT COUNT(*) FROM order_items oi WHERE oi.order_id = o.order_id) AS item_count
        FROM orders o
        ORDER BY o.created_at DESC
        FETCH NEXT 100 ROWS ONLY
      `);
      sendJson(res, 200, { ok: true, items: r.rows });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to load orders.' });
    }
    return true;
  }

  if (method === 'PATCH' && pathname.startsWith('/api/admin/orders/')) {
    const oid = Number(pathname.slice('/api/admin/orders/'.length));
    let body;
    try { body = await readJsonBody(req); } catch (_) {
      sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
      return true;
    }
    const status = String(body.order_status || '').toUpperCase();
    if (!oid || !['PROCESSING', 'ON_THE_WAY', 'DELIVERED', 'CANCELLED'].includes(status)) {
      sendJson(res, 400, { ok: false, message: 'Valid order_id and order_status are required.' });
      return true;
    }
    try {
      const upd = await db.query(
        'UPDATE orders SET order_status = :status WHERE order_id = :oid',
        { status, oid },
        { autoCommit: true }
      );
      sendJson(res, 200, { ok: true, updated: upd.rowsAffected || 0 });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to update order status.' });
    }
    return true;
  }

  // 4. Admin Users (/api/admin/users)
  if (method === 'GET' && pathname === '/api/admin/users') {
    try {
      const r = await db.query(`
        SELECT user_id, full_name, email, phone, role, skill_level, budget_range, interests, is_active, created_at
        FROM users
        ORDER BY created_at DESC
        FETCH NEXT 100 ROWS ONLY
      `);
      sendJson(res, 200, { ok: true, items: r.rows });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to load users.' });
    }
    return true;
  }

  // 5. Admin Contact Feedback (/api/admin/feedback)
  if (method === 'GET' && pathname === '/api/admin/feedback') {
    try {
      const r = await db.query(`
        SELECT feedback_id, sender_name, sender_email, subject, message, status, created_at
        FROM contact_feedback
        ORDER BY created_at DESC
        FETCH NEXT 100 ROWS ONLY
      `);
      sendJson(res, 200, { ok: true, items: r.rows });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to load feedback.' });
    }
    return true;
  }

  if (method === 'PATCH' && pathname.startsWith('/api/admin/feedback/')) {
    const fid = Number(pathname.slice('/api/admin/feedback/'.length));
    let body;
    try { body = await readJsonBody(req); } catch (_) {
      sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
      return true;
    }
    const status = String(body.status || '').toUpperCase();
    if (!fid || !['OPEN', 'REPLIED', 'CLOSED'].includes(status)) {
      sendJson(res, 400, { ok: false, message: 'Valid feedback_id and status are required.' });
      return true;
    }
    try {
      const upd = await db.query(
        'UPDATE contact_feedback SET status = :status WHERE feedback_id = :fid',
        { status, fid },
        { autoCommit: true }
      );
      sendJson(res, 200, { ok: true, updated: upd.rowsAffected || 0 });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to update feedback.' });
    }
    return true;
  }

  return false;
}

module.exports = { handleAdminApi };
