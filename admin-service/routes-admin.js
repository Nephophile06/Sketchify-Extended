'use strict';

const oracledb = require('oracledb');
const db = require('./db');

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 140);
}

function buildRangeStats(orders, users, days) {
  const cutoff = days ? Date.now() - days * 86400000 : 0;
  const fOrders = cutoff ? orders.filter((o) => new Date(o.CREATED_AT).getTime() >= cutoff) : orders;
  const fUsers = cutoff ? users.filter((u) => new Date(u.CREATED_AT).getTime() >= cutoff) : users;

  const processing = fOrders.filter((o) => o.ORDER_STATUS === 'PROCESSING').length;
  const onTheWay = fOrders.filter((o) => o.ORDER_STATUS === 'ON_THE_WAY').length;
  const delivered = fOrders.filter((o) => o.ORDER_STATUS === 'DELIVERED').length;
  const cancelled = fOrders.filter((o) => o.ORDER_STATUS === 'CANCELLED').length;

  const ordersPlaced = fOrders.length;
  const revenueBdt = fOrders.reduce((s, o) => s + Number(o.TOTAL_BDT || 0), 0);
  const avgOrderBdt = ordersPlaced ? Math.round(revenueBdt / ordersPlaced) : 0;
  const donePct = ordersPlaced ? (((ordersPlaced - cancelled) / ordersPlaced) * 100).toFixed(1) : '100.0';

  const customers = users.filter((u) => u.ROLE === 'CUSTOMER').length;
  const staff = users.filter((u) => u.ROLE === 'STAFF').length;
  const admins = users.filter((u) => u.ROLE === 'ADMIN').length;

  return {
    label: days === 7 ? 'Last 7 days' : days === 30 ? 'Last 30 days' : 'All time',
    ordersPlaced,
    ordersSub: `${processing} processing · ${onTheWay} on the way · ${delivered} delivered`,
    revenueBdt,
    avgOrderBdt,
    growthText: `${donePct}% fulfilment completion`,
    usersTotal: users.length,
    usersNew: fUsers.length,
    usersSub: `${customers} customers · ${staff} staff · ${admins} admin`,
    fulfilment: { processing, onTheWay, delivered, cancelled },
    chart: [
      {
        label: days === 7 ? '7d' : days === 30 ? '30d' : 'Total',
        orders: ordersPlaced,
        revenue: revenueBdt,
      },
    ],
  };
}

async function buildLiveOverview() {
  const [catRes, prodRes, bundleRes, userRes, ordRes, revRes, fbRes] = await Promise.all([
    db.query(`
      SELECT c.slug, c.display_name AS label, c.group_name,
             COUNT(p.product_id) AS cnt,
             NVL(ROUND(AVG(p.price_bdt), 0), 0) AS avg_price
      FROM categories c
      LEFT JOIN products p ON p.category_id = c.category_id
      GROUP BY c.slug, c.display_name, c.group_name, c.sort_order
      ORDER BY c.sort_order ASC
    `),
    db.query(`
      SELECT p.product_id, p.title, p.price_bdt, p.stock_qty, p.in_stock,
             p.skill_level, p.rating, p.badge_label, p.image_path,
             c.slug AS category_slug, c.display_name AS category_label
      FROM products p
      JOIN categories c ON c.category_id = p.category_id
      ORDER BY p.product_id ASC
    `),
    db.query('SELECT COUNT(*) AS cnt FROM starter_bundles'),
    db.query('SELECT user_id, full_name, email, role, skill_level, interests, created_at FROM users ORDER BY created_at DESC'),
    db.query('SELECT order_id, order_ref, recipient_name, area_city, delivery_zone, payment_method, gift_note, total_bdt, order_status, created_at FROM orders ORDER BY created_at DESC'),
    db.query('SELECT COUNT(*) AS cnt FROM product_reviews WHERE is_approved = 0'),
    db.query("SELECT COUNT(*) AS cnt FROM contact_feedback WHERE status = 'OPEN'"),
  ]);

  const products = prodRes.rows.map((p) => ({
    id: p.PRODUCT_ID,
    title: p.TITLE,
    category: p.CATEGORY_SLUG,
    categoryLabel: p.CATEGORY_LABEL,
    price: Number(p.PRICE_BDT),
    level: p.SKILL_LEVEL,
    rating: Number(p.RATING || 4.8),
    inStock: p.IN_STOCK === 1,
    stockQty: Number(p.STOCK_QTY || 0),
    badge: p.BADGE_LABEL || null,
    imagePath: p.IMAGE_PATH,
  }));

  const totalProducts = products.length;
  const inStockCount = products.filter((p) => p.inStock).length;
  const outOfStockCount = totalProducts - inStockCount;
  const prices = products.map((p) => p.price);
  const minPrice = prices.length ? Math.min(...prices) : 0;
  const maxPrice = prices.length ? Math.max(...prices) : 0;

  const levelCounts = { beginner: 0, intermediate: 0, advanced: 0 };
  products.forEach((p) => {
    if (levelCounts[p.level] !== undefined) levelCounts[p.level] += 1;
  });

  const categories = catRes.rows.map((c) => ({
    slug: c.SLUG,
    label: c.LABEL,
    group: c.GROUP_NAME,
    count: Number(c.CNT || 0),
    avgPrice: Number(c.AVG_PRICE || 0),
  }));

  const orders = ordRes.rows;
  const users = userRes.rows;
  const totalOrders = orders.length;
  const giftCount = orders.filter((o) => o.GIFT_NOTE && String(o.GIFT_NOTE).trim()).length;
  const giftParcelPct = totalOrders ? Math.round((giftCount / totalOrders) * 100) : 0;

  const payMethods = ['bKash / Nagad', 'Cash on Delivery', 'Card'];
  const payments = payMethods.map((method) => {
    const count = orders.filter((o) => o.PAYMENT_METHOD === method).length;
    const sharePct = totalOrders ? Math.round((count / totalOrders) * 100) : 0;
    return { method, sharePct, count };
  });

  const dhakaCnt = orders.filter((o) => o.DELIVERY_ZONE === 'dhaka').length;
  const outCnt = orders.filter((o) => o.DELIVERY_ZONE === 'outside').length;
  const zones = [
    {
      zone: 'Inside Dhaka',
      sharePct: totalOrders ? Math.round((dhakaCnt / totalOrders) * 100) : 0,
      note: '1–2 days · Tk. 70 (Free ≥ Tk. 1,600)',
    },
    {
      zone: 'Outside Dhaka',
      sharePct: totalOrders ? Math.round((outCnt / totalOrders) * 100) : 0,
      note: '3–5 days · Tk. 130',
    },
  ];

  const lowStock = products
    .filter((p) => p.stockQty <= 10 || !p.inStock)
    .slice(0, 8)
    .map((p) => ({
      title: p.title,
      categoryLabel: p.categoryLabel,
      stock: p.stockQty,
      price: p.price,
    }));

  const topSellers = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);

  return {
    generatedAt: new Date().toISOString(),
    source: 'oracle',
    catalogue: {
      totalProducts,
      inStockCount,
      outOfStockCount,
      totalCategories: categories.length,
      starterBundlesCount: Number(bundleRes.rows[0]?.CNT || 0),
      priceRange: { min: minPrice, max: maxPrice },
      levelCounts,
      categories,
      products,
    },
    pulse: {
      inStockRatePct: totalProducts ? Number(((inStockCount / totalProducts) * 100).toFixed(1)) : 100,
      lowStockCount: lowStock.length,
      giftParcelPct,
      pendingModerationCount: Number(revRes.rows[0]?.CNT || 0),
      openFeedbackCount: Number(fbRes.rows[0]?.CNT || 0),
    },
    channels: { payments, zones },
    ranges: {
      '7d': buildRangeStats(orders, users, 7),
      '30d': buildRangeStats(orders, users, 30),
      all: buildRangeStats(orders, users, 0),
    },
    recentOrders: orders.slice(0, 8).map((o) => ({
      ref: o.ORDER_REF,
      customer: o.RECIPIENT_NAME,
      city: o.AREA_CITY,
      totalBdt: Number(o.TOTAL_BDT),
      status: o.ORDER_STATUS,
      payment: o.PAYMENT_METHOD,
    })),
    lowStock,
    topSellers,
    recentCustomers: users
      .filter((u) => u.ROLE === 'CUSTOMER')
      .slice(0, 6)
      .map((u) => ({
        name: u.FULL_NAME,
        email: u.EMAIL,
        level: u.SKILL_LEVEL,
        interests: u.INTERESTS || '—',
        joined: new Date(u.CREATED_AT).toLocaleDateString(),
      })),
  };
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
