'use strict';

const crypto = require('crypto');
const https = require('https');
const path = require('path');
const oracledb = require('oracledb');
const db = require('./db');
const { hashPassword } = require('./config');
const { normalizeCouponCode, computeCouponState, formatCouponBenefit } = require('./coupons-util');

const PROD_SORT_SQL = {
  newest: 'p.product_id DESC',
  stock_asc: 'p.stock_qty ASC, p.product_id ASC',
  price_asc: 'p.price_bdt ASC, p.product_id ASC',
  price_desc: 'p.price_bdt DESC, p.product_id ASC',
  title_asc: 'LOWER(p.title) ASC, p.product_id ASC',
};

async function getProductsSummary() {
  const r = await db.query(`
    SELECT COUNT(*) AS total,
           SUM(CASE WHEN in_stock = 1 AND stock_qty > 0 THEN 1 ELSE 0 END) AS in_stock_cnt,
           SUM(CASE WHEN in_stock = 1 AND stock_qty BETWEEN 1 AND 5 THEN 1 ELSE 0 END) AS low_stock_cnt,
           SUM(CASE WHEN in_stock = 0 OR stock_qty = 0 THEN 1 ELSE 0 END) AS out_of_stock_cnt
    FROM products
  `);
  const row = r.rows[0] || {};
  return {
    total: Number(row.TOTAL || 0),
    inStock: Number(row.IN_STOCK_CNT || 0),
    lowStock: Number(row.LOW_STOCK_CNT || 0),
    outOfStock: Number(row.OUT_OF_STOCK_CNT || 0),
  };
}

function uploadToCloudinary(dataUrl, filename) {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) {
    const err = new Error('CLOUDINARY_MISSING');
    err.code = 'CLOUDINARY_MISSING';
    throw err;
  }

  const baseName = slugify(path.parse(filename || 'piece').name) || 'piece';
  const publicId = `sketchify/products/${baseName}-${Date.now().toString().slice(-5)}`;
  const timestamp = String(Math.floor(Date.now() / 1000));
  const overwrite = 'true';
  const toSign = `overwrite=${overwrite}&public_id=${publicId}&timestamp=${timestamp}${apiSecret}`;
  const signature = crypto.createHash('sha1').update(toSign, 'utf8').digest('hex');

  const formBody = new URLSearchParams({
    file: dataUrl,
    api_key: apiKey,
    timestamp,
    public_id: publicId,
    overwrite,
    signature,
  }).toString();

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: 'api.cloudinary.com',
        path: `/v1_1/${encodeURIComponent(cloudName)}/image/upload`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Content-Length': Buffer.byteLength(formBody),
        },
      },
      (resp) => {
        const chunks = [];
        resp.on('data', (c) => chunks.push(c));
        resp.on('end', () => {
          try {
            const raw = Buffer.concat(chunks).toString('utf8');
            const parsed = JSON.parse(raw);
            if (resp.statusCode >= 400 || parsed.error) {
              reject(new Error(parsed.error?.message || `Cloudinary HTTP ${resp.statusCode}`));
              return;
            }
            const secureUrl = parsed.secure_url || '';
            const optimizedUrl = secureUrl.replace('/image/upload/', '/image/upload/f_auto,q_auto/');
            resolve({
              url: optimizedUrl,
              raw_url: secureUrl,
              public_id: parsed.public_id,
              width: parsed.width,
              height: parsed.height,
            });
          } catch (e) {
            reject(e);
          }
        });
      }
    );
    req.on('error', reject);
    req.setTimeout(30000, () => {
      req.destroy(new Error('Cloudinary upload timed out'));
    });
    req.write(formBody);
    req.end();
  });
}

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 140);
}

function parseParcelNote(rawNote) {
  const raw = rawNote == null ? '' : String(rawNote).trim();
  if (!raw) {
    return { isGift: false, kind: 'none', hidePrice: false, raw: '', meta: '', message: '' };
  }
  const bracketMatch = raw.match(/^\[([^\]]+)\]\s*(.*)$/s);
  if (bracketMatch) {
    const header = bracketMatch[1].trim();
    const message = (bracketMatch[2] || '').trim();
    if (/^DELIVERY/i.test(header)) {
      const meta = header.replace(/^DELIVERY\s*[·|:-]?\s*/i, '').trim();
      return { isGift: false, kind: 'delivery', hidePrice: false, raw, meta, message };
    }
    if (/^GIFT/i.test(header)) {
      const hidePrice = /hide\s*price/i.test(header);
      const meta = header.replace(/^GIFT\s*[·|:-]?\s*/i, '').trim();
      return { isGift: true, kind: 'gift', hidePrice, raw, meta, message };
    }
  }
  return { isGift: true, kind: 'gift', hidePrice: false, raw, meta: 'Gift parcel', message: raw };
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
  const activeOrders = ordersPlaced - cancelled;
  const revenueBdt = fOrders
    .filter((o) => o.ORDER_STATUS !== 'CANCELLED')
    .reduce((s, o) => s + Number(o.TOTAL_BDT || 0), 0);
  const avgOrderBdt = activeOrders > 0 ? Math.round(revenueBdt / activeOrders) : 0;
  const donePct = ordersPlaced ? ((activeOrders / ordersPlaced) * 100).toFixed(1) : '100.0';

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
  const [catRes, prodRes, bundleRes, userRes, ordRes, soldRes, revRes, qnaRes, fbRes, subRes, cpnRes, jnRes] = await Promise.all([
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
    db.query(`
      SELECT oi.product_id, NVL(SUM(oi.quantity), 0) AS units_sold, NVL(SUM(oi.line_total_bdt), 0) AS rev_bdt
      FROM order_items oi
      JOIN orders o ON o.order_id = oi.order_id
      WHERE o.order_status <> 'CANCELLED'
      GROUP BY oi.product_id
    `),
    db.query('SELECT COUNT(*) AS cnt FROM product_reviews WHERE is_approved = 0'),
    db.query('SELECT COUNT(*) AS cnt FROM product_questions WHERE answer_text IS NULL'),
    db.query("SELECT COUNT(*) AS cnt FROM contact_feedback WHERE status = 'OPEN'"),
    db.query('SELECT COUNT(*) AS cnt FROM newsletter_subscribers'),
    db.query('SELECT COUNT(*) AS cnt FROM coupons WHERE is_active = 1 AND (expires_at IS NULL OR expires_at >= CURRENT_TIMESTAMP)'),
    db.query('SELECT COUNT(*) AS cnt FROM journal_articles WHERE is_published = 1'),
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
  const outOfStockCount = products.filter((p) => !p.inStock || p.stockQty === 0).length;
  const inStockCount = totalProducts - outOfStockCount;
  const prices = products.map((p) => p.price);
  const minPrice = prices.length ? Math.min(...prices) : 0;
  const maxPrice = prices.length ? Math.max(...prices) : 0;
  const avgPrice = prices.length
    ? Math.round(prices.reduce((s, v) => s + v, 0) / prices.length)
    : 0;

  const levelCounts = { beginner: 0, intermediate: 0, advanced: 0 };
  products.forEach((p) => {
    if (levelCounts[p.level] !== undefined) levelCounts[p.level] += 1;
  });

  const categories = catRes.rows.map((c) => {
    const cnt = Number(c.CNT || 0);
    return {
      slug: c.SLUG,
      label: c.LABEL,
      group: c.GROUP_NAME,
      count: cnt,
      sharePct: totalProducts ? Number(((cnt / totalProducts) * 100).toFixed(1)) : 0,
      avgPrice: Number(c.AVG_PRICE || 0),
    };
  });

  const orders = ordRes.rows;
  const users = userRes.rows;
  const totalOrders = orders.length;
  const giftCount = orders.filter((o) => parseParcelNote(o.GIFT_NOTE).isGift).length;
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
    .filter((p) => p.inStock && p.stockQty > 0 && p.stockQty <= 5)
    .slice(0, 8)
    .map((p) => ({
      title: p.title,
      categoryLabel: p.categoryLabel,
      stock: p.stockQty,
      price: p.price,
    }));

  const soldMap = new Map();
  soldRes.rows.forEach((r) => {
    soldMap.set(r.PRODUCT_ID, {
      unitsSold: Number(r.UNITS_SOLD || 0),
      revenueBdt: Number(r.REV_BDT || 0),
    });
  });

  const topSellers = [...products]
    .map((p) => {
      const s = soldMap.get(p.id) || { unitsSold: 0, revenueBdt: 0 };
      return { ...p, unitsSold: s.unitsSold, revenueBdt: s.revenueBdt };
    })
    .sort((a, b) => b.unitsSold - a.unitsSold || b.rating - a.rating)
    .slice(0, 6);

  const pendingReviews = Number(revRes.rows[0]?.CNT || 0);
  const unansweredQuestions = Number(qnaRes.rows[0]?.CNT || 0);

  return {
    generatedAt: new Date().toISOString(),
    source: 'oracle',
    catalogue: {
      totalProducts,
      inStockCount,
      outOfStockCount,
      totalCategories: categories.length,
      starterBundlesCount: Number(bundleRes.rows[0]?.CNT || 0),
      priceRange: { min: minPrice, max: maxPrice, avg: avgPrice },
      levelCounts,
      categories,
      products,
    },
    pulse: {
      inStockRatePct: totalProducts ? Number(((inStockCount / totalProducts) * 100).toFixed(1)) : 100,
      lowStockCount: lowStock.length,
      giftParcelPct,
      pendingModerationCount: pendingReviews + unansweredQuestions,
      pendingReviewsCount: pendingReviews,
      unansweredQuestionsCount: unansweredQuestions,
      openFeedbackCount: Number(fbRes.rows[0]?.CNT || 0),
      newsletterCount: Number(subRes.rows[0]?.CNT || 0),
      activeCouponsCount: Number(cpnRes.rows[0]?.CNT || 0),
      journalCount: Number(jnRes.rows[0]?.CNT || 0),
    },
    channels: { payments, zones },
    ranges: {
      '7d': buildRangeStats(orders, users, 7),
      '30d': buildRangeStats(orders, users, 30),
      all: buildRangeStats(orders, users, 0),
    },
    recentOrders: orders.slice(0, 8).map((o) => ({
      orderRef: o.ORDER_REF,
      placedAt: new Date(o.CREATED_AT).toLocaleDateString(),
      customer: o.RECIPIENT_NAME,
      parcelType: parseParcelNote(o.GIFT_NOTE).isGift ? 'Gift' : 'Standard',
      area: o.AREA_CITY,
      totalBdt: Number(o.TOTAL_BDT || 0),
      status: o.ORDER_STATUS,
      paymentMethod: o.PAYMENT_METHOD,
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

async function fetchAdminOrdersPayload() {
  const [ordRes, itemRes] = await Promise.all([
    db.query(`
      SELECT o.order_id, o.order_ref, o.user_id, o.recipient_name, o.recipient_phone,
             o.recipient_email, o.delivery_zone, o.street_address, o.area_city,
             o.postcode, o.gift_note, o.payment_method, o.wallet_sender_phone,
             o.subtotal_bdt, o.delivery_fee_bdt, o.coupon_code, o.discount_bdt,
             o.total_bdt, o.order_status, o.created_at,
             u.full_name AS account_name, u.email AS account_email
      FROM orders o
      LEFT JOIN users u ON u.user_id = o.user_id
      ORDER BY o.created_at DESC, o.order_id DESC
      FETCH NEXT 200 ROWS ONLY
    `),
    db.query(`
      SELECT oi.order_item_id, oi.order_id, oi.product_id, oi.product_title,
             oi.unit_price_bdt, oi.quantity, oi.line_total_bdt,
             p.slug AS product_slug, p.image_path, p.stock_qty,
             c.display_name AS category_name
      FROM order_items oi
      LEFT JOIN products p ON p.product_id = oi.product_id
      LEFT JOIN categories c ON c.category_id = p.category_id
      ORDER BY oi.order_item_id ASC
    `),
  ]);

  const byOrder = new Map();
  for (const row of itemRes.rows) {
    const oid = row.ORDER_ID;
    if (!byOrder.has(oid)) byOrder.set(oid, []);
    byOrder.get(oid).push({
      order_item_id: row.ORDER_ITEM_ID,
      product_id: row.PRODUCT_ID || null,
      product_slug: row.PRODUCT_SLUG || '',
      title: row.PRODUCT_TITLE || 'Studio Piece',
      category_name: row.CATEGORY_NAME || '',
      image_path: row.IMAGE_PATH || '',
      stock_qty: row.STOCK_QTY != null ? Number(row.STOCK_QTY) : null,
      unit_price_bdt: Number(row.UNIT_PRICE_BDT || 0),
      quantity: Number(row.QUANTITY || 1),
      line_total_bdt: Number(row.LINE_TOTAL_BDT || 0),
    });
  }

  let processing = 0;
  let onTheWay = 0;
  let delivered = 0;
  let cancelled = 0;
  let giftCount = 0;
  let netRevenueBdt = 0;

  const items = ordRes.rows.map((o) => {
    const status = String(o.ORDER_STATUS || 'PROCESSING').toUpperCase();
    const totalBdt = Number(o.TOTAL_BDT || 0);
    const parsedNote = parseParcelNote(o.GIFT_NOTE);
    const lineItems = byOrder.get(o.ORDER_ID) || [];
    const unitCount = lineItems.reduce((s, li) => s + Number(li.quantity || 0), 0);

    if (status === 'PROCESSING') processing += 1;
    else if (status === 'ON_THE_WAY') onTheWay += 1;
    else if (status === 'DELIVERED') delivered += 1;
    else if (status === 'CANCELLED') cancelled += 1;

    if (parsedNote.isGift) giftCount += 1;
    if (status !== 'CANCELLED') netRevenueBdt += totalBdt;

    return {
      order_id: o.ORDER_ID,
      order_ref: o.ORDER_REF,
      user_id: o.USER_ID || null,
      account_name: o.ACCOUNT_NAME || '',
      account_email: o.ACCOUNT_EMAIL || '',
      recipient_name: o.RECIPIENT_NAME || '',
      recipient_phone: o.RECIPIENT_PHONE || '',
      recipient_email: o.RECIPIENT_EMAIL || '',
      delivery_zone: o.DELIVERY_ZONE === 'outside' ? 'outside' : 'dhaka',
      street_address: o.STREET_ADDRESS || '',
      area_city: o.AREA_CITY || '',
      postcode: o.POSTCODE || '',
      gift_note: o.GIFT_NOTE || '',
      parcel_note: {
        is_gift: parsedNote.isGift,
        hide_price: parsedNote.hidePrice,
        note_kind: parsedNote.kind,
        note_meta: parsedNote.meta,
        note_message: parsedNote.message,
      },
      payment_method: o.PAYMENT_METHOD || 'Cash on Delivery',
      wallet_sender_phone: o.WALLET_SENDER_PHONE || '',
      subtotal_bdt: Number(o.SUBTOTAL_BDT || 0),
      delivery_fee_bdt: Number(o.DELIVERY_FEE_BDT || 0),
      coupon_code: o.COUPON_CODE || '',
      discount_bdt: Number(o.DISCOUNT_BDT || 0),
      total_bdt: totalBdt,
      order_status: status,
      created_at: o.CREATED_AT ? new Date(o.CREATED_AT).toISOString() : '',
      item_count: unitCount,
      line_count: lineItems.length,
      items: lineItems,
    };
  });

  return {
    summary: {
      total: items.length,
      processing,
      onTheWay,
      delivered,
      cancelled,
      giftCount,
      netRevenueBdt: Number(netRevenueBdt.toFixed(2)),
    },
    items,
  };
}

async function fetchAdminCouponsPayload() {
  const [cpnRes, ordRes] = await Promise.all([
    db.query('SELECT * FROM coupons ORDER BY is_active DESC, coupon_id DESC'),
    db.query(`
      SELECT order_id, order_ref, recipient_name, coupon_code, discount_bdt, total_bdt, order_status, created_at
      FROM orders
      WHERE coupon_code IS NOT NULL AND order_status <> 'CANCELLED'
      ORDER BY created_at DESC, order_id DESC
    `),
  ]);

  const byCode = new Map();
  for (const o of ordRes.rows) {
    const key = String(o.COUPON_CODE || '').trim().toUpperCase();
    if (!key) continue;
    if (!byCode.has(key)) byCode.set(key, { count: 0, savings: 0, orders: [] });
    const entry = byCode.get(key);
    entry.count += 1;
    entry.savings += Number(o.DISCOUNT_BDT || 0);
    if (entry.orders.length < 8) {
      entry.orders.push({
        order_id: o.ORDER_ID,
        order_ref: o.ORDER_REF,
        recipient_name: o.RECIPIENT_NAME || '',
        discount_bdt: Number(o.DISCOUNT_BDT || 0),
        total_bdt: Number(o.TOTAL_BDT || 0),
        order_status: String(o.ORDER_STATUS || 'PROCESSING').toUpperCase(),
        created_at: o.CREATED_AT ? new Date(o.CREATED_AT).toISOString() : '',
      });
    }
  }

  let active = 0;
  let pausedOrExpired = 0;
  let totalRedemptions = 0;
  let totalSavingsBdt = 0;

  const items = cpnRes.rows.map((row) => {
    const state = computeCouponState(row);
    const key = String(row.CODE || '').trim().toUpperCase();
    const stat = byCode.get(key) || { count: 0, savings: 0, orders: [] };
    const usedCount = Math.max(Number(row.USED_COUNT || 0), stat.count);

    if (state === 'ACTIVE') active += 1;
    else pausedOrExpired += 1;
    totalRedemptions += usedCount;
    totalSavingsBdt += stat.savings;

    return {
      coupon_id: row.COUPON_ID,
      code: row.CODE,
      title: row.TITLE || row.CODE,
      description: row.DESCRIPTION || '',
      discount_type: String(row.DISCOUNT_TYPE || 'FIXED').toUpperCase(),
      discount_value: Number(row.DISCOUNT_VALUE || 0),
      min_order_bdt: Number(row.MIN_ORDER_BDT || 0),
      max_discount_bdt: row.MAX_DISCOUNT_BDT != null ? Number(row.MAX_DISCOUNT_BDT) : null,
      usage_limit: row.USAGE_LIMIT != null ? Number(row.USAGE_LIMIT) : null,
      used_count: usedCount,
      starts_at: row.STARTS_AT ? new Date(row.STARTS_AT).toISOString() : '',
      expires_at: row.EXPIRES_AT ? new Date(row.EXPIRES_AT).toISOString() : '',
      is_active: Number(row.IS_ACTIVE) === 1 ? 1 : 0,
      created_at: row.CREATED_AT ? new Date(row.CREATED_AT).toISOString() : '',
      computed_state: state,
      benefit_label: formatCouponBenefit(row.DISCOUNT_TYPE, row.DISCOUNT_VALUE, row.MAX_DISCOUNT_BDT),
      total_discounted_bdt: Number(stat.savings.toFixed(2)),
      recent_orders: stat.orders,
    };
  });

  return {
    summary: {
      total: items.length,
      active,
      pausedOrExpired,
      totalRedemptions,
      totalSavingsBdt: Number(totalSavingsBdt.toFixed(2)),
    },
    items,
  };
}

function parseOptionalDate(val) {
  const s = String(val || '').trim();
  if (!s) return null;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d;
}

async function fetchAdminUsersPayload() {
  const [userRes, addrRes, ordRes, wishRes, revRes, subRes] = await Promise.all([
    db.query(`
      SELECT user_id, full_name, email, phone, role, skill_level, budget_range, interests, is_active, created_at
      FROM users
      ORDER BY created_at DESC, user_id DESC
    `),
    db.query(`
      SELECT address_id, user_id, label, delivery_zone, street_address, area_city, postcode, is_default, created_at
      FROM user_addresses
      ORDER BY is_default DESC, address_id DESC
    `),
    db.query(`
      SELECT order_id, order_ref, user_id, recipient_name, recipient_email, area_city, delivery_zone, payment_method, total_bdt, order_status, created_at
      FROM orders
      ORDER BY created_at DESC, order_id DESC
    `),
    db.query('SELECT user_id, COUNT(*) AS cnt FROM wishlist_items GROUP BY user_id'),
    db.query('SELECT user_id, COUNT(*) AS cnt FROM product_reviews GROUP BY user_id'),
    db.query('SELECT subscriber_id, email, subscribed_at FROM newsletter_subscribers ORDER BY subscribed_at DESC, subscriber_id DESC'),
  ]);

  const addrMap = new Map();
  for (const a of addrRes.rows) {
    if (!addrMap.has(a.USER_ID)) addrMap.set(a.USER_ID, []);
    addrMap.get(a.USER_ID).push({
      address_id: a.ADDRESS_ID,
      label: a.LABEL || 'Home',
      delivery_zone: a.DELIVERY_ZONE === 'outside' ? 'outside' : 'dhaka',
      street_address: a.STREET_ADDRESS || '',
      area_city: a.AREA_CITY || '',
      postcode: a.POSTCODE || '',
      is_default: Number(a.IS_DEFAULT) === 1 ? 1 : 0,
    });
  }

  const wishMap = new Map();
  for (const w of wishRes.rows) wishMap.set(w.USER_ID, Number(w.CNT || 0));

  const revMap = new Map();
  for (const r of revRes.rows) revMap.set(r.USER_ID, Number(r.CNT || 0));

  const orders = ordRes.rows;
  const cutoff30 = Date.now() - 30 * 86400000;
  let customers = 0;
  let team = 0;
  let active = 0;
  let suspended = 0;
  let joined30d = 0;
  let totalSpendBdt = 0;
  const skills = { beginner: 0, intermediate: 0, advanced: 0 };

  const items = userRes.rows.map((u) => {
    const emailLower = String(u.EMAIL || '').trim().toLowerCase();
    const role = String(u.ROLE || 'CUSTOMER').toUpperCase();
    const skill = ['beginner', 'intermediate', 'advanced'].includes(u.SKILL_LEVEL) ? u.SKILL_LEVEL : 'beginner';
    const isActive = Number(u.IS_ACTIVE) === 1 ? 1 : 0;
    const createdIso = u.CREATED_AT ? new Date(u.CREATED_AT).toISOString() : '';

    if (role === 'CUSTOMER') customers += 1;
    else team += 1;

    if (isActive === 1) active += 1;
    else suspended += 1;

    if (createdIso && new Date(createdIso).getTime() >= cutoff30) joined30d += 1;
    if (skills[skill] !== undefined) skills[skill] += 1;

    const matchedOrders = orders.filter(
      (o) =>
        o.USER_ID === u.USER_ID ||
        (o.RECIPIENT_EMAIL && String(o.RECIPIENT_EMAIL).trim().toLowerCase() === emailLower)
    );
    const userSpend = matchedOrders
      .filter((o) => String(o.ORDER_STATUS || '').toUpperCase() !== 'CANCELLED')
      .reduce((s, o) => s + Number(o.TOTAL_BDT || 0), 0);
    totalSpendBdt += userSpend;

    const userAddrs = addrMap.get(u.USER_ID) || [];
    const lastOrderIso = matchedOrders[0]?.CREATED_AT ? new Date(matchedOrders[0].CREATED_AT).toISOString() : '';
    const recentOrders = matchedOrders.slice(0, 8).map((o) => ({
      order_id: o.ORDER_ID,
      order_ref: o.ORDER_REF,
      area_city: o.AREA_CITY || '',
      delivery_zone: o.DELIVERY_ZONE === 'outside' ? 'outside' : 'dhaka',
      payment_method: o.PAYMENT_METHOD || 'Cash on Delivery',
      total_bdt: Number(o.TOTAL_BDT || 0),
      order_status: String(o.ORDER_STATUS || 'PROCESSING').toUpperCase(),
      created_at: o.CREATED_AT ? new Date(o.CREATED_AT).toISOString() : '',
    }));

    return {
      user_id: u.USER_ID,
      full_name: u.FULL_NAME || '',
      email: u.EMAIL || '',
      phone: u.PHONE || '',
      role,
      skill_level: skill,
      budget_range: u.BUDGET_RANGE || '',
      interests: u.INTERESTS || '',
      interest_list: String(u.INTERESTS || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      is_active: isActive,
      created_at: createdIso,
      wishlist_count: Number(wishMap.get(u.USER_ID) || 0),
      review_count: Number(revMap.get(u.USER_ID) || 0),
      address_count: userAddrs.length,
      addresses: userAddrs,
      order_count: matchedOrders.length,
      total_spent_bdt: Number(userSpend.toFixed(2)),
      last_order_at: lastOrderIso,
      recent_orders: recentOrders,
    };
  });

  const subscribers = subRes.rows.map((s) => ({
    subscriber_id: s.SUBSCRIBER_ID,
    email: s.EMAIL || '',
    subscribed_at: s.SUBSCRIBED_AT ? new Date(s.SUBSCRIBED_AT).toISOString() : '',
  }));

  return {
    summary: {
      total: items.length,
      customers,
      team,
      active,
      suspended,
      joined30d,
      subscribers: subscribers.length,
      skills,
      totalSpendBdt: Number(totalSpendBdt.toFixed(2)),
    },
    items,
    subscribers,
  };
}

async function fetchBundlesPayload() {
  const [bundlesRes, itemsRes] = await Promise.all([
    db.query(`
      SELECT bundle_id, slug, tier_label, title, description, target_budget
      FROM starter_bundles
      ORDER BY target_budget ASC, bundle_id ASC
    `),
    db.query(`
      SELECT bi.bundle_item_id, bi.bundle_id, bi.product_id, bi.sort_order,
             p.slug, p.title, p.price_bdt, p.stock_qty, p.in_stock, p.image_path, p.image_alt,
             c.display_name AS category_name
      FROM starter_bundle_items bi
      JOIN products p ON p.product_id = bi.product_id
      JOIN categories c ON c.category_id = p.category_id
      ORDER BY bi.bundle_id ASC, bi.sort_order ASC, bi.bundle_item_id ASC
    `),
  ]);

  const byBundle = new Map();
  for (const row of itemsRes.rows) {
    const bid = row.BUNDLE_ID;
    if (!byBundle.has(bid)) byBundle.set(bid, []);
    const qty = Number(row.STOCK_QTY || 0);
    byBundle.get(bid).push({
      bundle_item_id: row.BUNDLE_ITEM_ID,
      product_id: row.PRODUCT_ID,
      sort_order: Number(row.SORT_ORDER || 1),
      slug: row.SLUG,
      title: row.TITLE,
      price_bdt: Number(row.PRICE_BDT || 0),
      stock_qty: qty,
      in_stock: row.IN_STOCK === 1 && qty > 0,
      image_path: row.IMAGE_PATH || '',
      image_alt: row.IMAGE_ALT || row.TITLE,
      category_name: row.CATEGORY_NAME || '',
    });
  }

  const bundles = bundlesRes.rows.map((b) => {
    const items = byBundle.get(b.BUNDLE_ID) || [];
    const actualTotal = items.reduce((s, it) => s + it.price_bdt, 0);
    const outCount = items.filter((it) => !it.in_stock).length;
    return {
      bundle_id: b.BUNDLE_ID,
      slug: b.SLUG,
      tier_label: b.TIER_LABEL,
      title: b.TITLE,
      description: b.DESCRIPTION || '',
      target_budget: Number(b.TARGET_BUDGET || 0),
      piece_count: items.length,
      actual_total_bdt: actualTotal,
      all_in_stock: items.length > 0 && outCount === 0,
      out_of_stock_count: outCount,
      items,
    };
  });

  const totals = bundles.map((b) => (b.actual_total_bdt > 0 ? b.actual_total_bdt : b.target_budget));
  return {
    summary: {
      totalBundles: bundles.length,
      totalBundledPieces: bundles.reduce((s, b) => s + b.piece_count, 0),
      minTotalBdt: totals.length ? Math.min(...totals) : 0,
      maxTotalBdt: totals.length ? Math.max(...totals) : 0,
      readyBundles: bundles.filter((b) => b.all_in_stock).length,
    },
    items: bundles,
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

  // 2a. POST /api/admin/upload-image (Cloudinary signed upload)
  if (method === 'POST' && pathname === '/api/admin/upload-image') {
    let body;
    try { body = await readJsonBody(req, 10 * 1024 * 1024); } catch (err) {
      const msg = err.message === 'PAYLOAD_TOO_LARGE'
        ? 'Image file is too large (max ~7 MB).'
        : 'Invalid upload payload.';
      sendJson(res, 400, { ok: false, message: msg });
      return true;
    }
    const dataUrl = typeof body.dataUrl === 'string' ? body.dataUrl.trim() : '';
    const filename = typeof body.filename === 'string' ? body.filename.trim() : 'piece.jpg';
    if (!dataUrl.startsWith('data:image/')) {
      sendJson(res, 400, { ok: false, message: 'Please select a valid image file (JPG, PNG, WebP).' });
      return true;
    }
    try {
      const uploaded = await uploadToCloudinary(dataUrl, filename);
      sendJson(res, 200, { ok: true, ...uploaded });
    } catch (err) {
      if (err.code === 'CLOUDINARY_MISSING') {
        sendJson(res, 503, {
          ok: false,
          message: 'Cloudinary credentials missing in admin-service/.env. Paste an image URL instead.',
        });
        return true;
      }
      sendJson(res, 502, { ok: false, message: `Image upload failed: ${err.message}` });
    }
    return true;
  }

  // 2b. Admin Products CRUD (/api/admin/products)
  if (pathname === '/api/admin/products') {
    if (method === 'GET') {
      try {
        const sp = parsedUrl.searchParams;
        const page = Math.max(1, parseInt(sp.get('page') || '1', 10) || 1);
        const limit = Math.min(100, Math.max(1, parseInt(sp.get('limit') || '50', 10) || 50));
        const offset = (page - 1) * limit;

        const where = ['1 = 1'];
        const binds = {};

        const qRaw = (sp.get('search') || '').trim();
        if (qRaw) {
          const idClean = qRaw.replace(/^#/, '');
          if (/^\d+$/.test(idClean)) {
            where.push('(p.product_id = :exactId OR LOWER(p.title) LIKE :q OR LOWER(p.slug) LIKE :q)');
            binds.exactId = Number(idClean);
            binds.q = `%${qRaw.toLowerCase()}%`;
          } else {
            where.push('(LOWER(p.title) LIKE :q OR LOWER(p.slug) LIKE :q OR LOWER(c.display_name) LIKE :q)');
            binds.q = `%${qRaw.toLowerCase()}%`;
          }
        }

        const cat = (sp.get('cat') || '').trim().toLowerCase();
        if (cat && cat !== 'all') {
          where.push('LOWER(c.slug) = :cat');
          binds.cat = cat;
        }

        const status = (sp.get('status') || '').trim().toLowerCase();
        if (status === 'in_stock') {
          where.push('p.in_stock = 1 AND p.stock_qty > 0');
        } else if (status === 'low_stock') {
          where.push('p.in_stock = 1 AND p.stock_qty BETWEEN 1 AND 5');
        } else if (status === 'out_of_stock') {
          where.push('(p.in_stock = 0 OR p.stock_qty = 0)');
        }

        const whereClause = where.join(' AND ');
        const orderBy = PROD_SORT_SQL[sp.get('sort')] || PROD_SORT_SQL.newest;

        const [cRes, listRes, summary, catsRes] = await Promise.all([
          db.query(
            `SELECT COUNT(*) AS TOTAL
             FROM products p
             JOIN categories c ON c.category_id = p.category_id
             WHERE ${whereClause}`,
            binds
          ),
          db.query(
            `SELECT p.product_id, p.category_id, p.slug, p.title, p.short_desc, p.how_to_use,
                    p.price_bdt, p.stock_qty, p.in_stock, p.skill_level, p.rating,
                    p.badge_label, p.image_path, p.cloudinary_id, p.image_alt,
                    p.is_featured, p.is_starter_kit,
                    c.slug AS category_slug, c.display_name AS category_name
             FROM products p
             JOIN categories c ON c.category_id = p.category_id
             WHERE ${whereClause}
             ORDER BY ${orderBy}
             OFFSET :offset ROWS FETCH NEXT :limit ROWS ONLY`,
            { ...binds, offset, limit }
          ),
          getProductsSummary(),
          db.query(`
            SELECT category_id, slug, display_name, group_name
            FROM categories
            ORDER BY sort_order ASC, category_id ASC
          `),
        ]);

        sendJson(res, 200, {
          ok: true,
          total: Number(cRes.rows[0]?.TOTAL || 0),
          page,
          limit,
          summary,
          categories: catsRes.rows,
          items: listRes.rows,
        });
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
      if (!title || !categoryId || !Number.isFinite(priceBdt) || priceBdt < 0 || !imagePath) {
        sendJson(res, 400, { ok: false, message: 'Title, collection, valid price, and image are required.' });
        return true;
      }
      let slug = slugify(body.slug || title) || `piece-${Date.now().toString().slice(-5)}`;
      const stockQty = Math.max(0, Math.round(Number(body.stock_qty ?? 25)));
      const inStock = stockQty > 0 ? 1 : 0;
      const skillLevel = ['beginner', 'intermediate', 'advanced', 'all'].includes(body.skill_level)
        ? body.skill_level
        : 'beginner';
      const isFeatured = body.is_featured ? 1 : 0;

      try {
        const dup = await db.query('SELECT product_id FROM products WHERE slug = :slug', { slug });
        if (dup.rows.length) {
          slug = `${slug.slice(0, 134)}-${Date.now().toString().slice(-4)}`;
        }

        const ins = await db.query(
          `INSERT INTO products (
             category_id, slug, title, short_desc, how_to_use, price_bdt,
             stock_qty, in_stock, skill_level, badge_label, image_path, cloudinary_id, image_alt, is_featured
           ) VALUES (
             :categoryId, :slug, :title, :shortDesc, :howToUse, :priceBdt,
             :stockQty, :inStock, :skillLevel, :badgeLabel, :imagePath, :cloudinaryId, :imageAlt, :isFeatured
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
            isFeatured,
            pid: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
          },
          { autoCommit: true }
        );
        const summary = await getProductsSummary();
        sendJson(res, 201, { ok: true, product_id: ins.outBinds.pid[0], slug, summary });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to create product.' });
      }
      return true;
    }
  }

  // 2c. Fast inline stock control: PATCH /api/admin/products/:id/stock
  const stockMatch = pathname.match(/^\/api\/admin\/products\/(\d+)\/stock$/);
  if (method === 'PATCH' && stockMatch) {
    const pid = Number(stockMatch[1]);
    let body;
    try { body = await readJsonBody(req); } catch (_) {
      sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
      return true;
    }
    try {
      const curRes = await db.query('SELECT stock_qty FROM products WHERE product_id = :pid', { pid });
      if (!curRes.rows.length) {
        sendJson(res, 404, { ok: false, message: 'Product not found.' });
        return true;
      }
      const currentQty = Number(curRes.rows[0].STOCK_QTY || 0);
      const nextQty = body.stock_qty !== undefined
        ? Math.max(0, Math.round(Number(body.stock_qty)))
        : Math.max(0, currentQty + Math.round(Number(body.delta || 0)));
      const nextInStock = nextQty > 0 ? 1 : 0;

      await db.query(
        'UPDATE products SET stock_qty = :nextQty, in_stock = :nextInStock WHERE product_id = :pid',
        { nextQty, nextInStock, pid },
        { autoCommit: true }
      );
      const summary = await getProductsSummary();
      sendJson(res, 200, {
        ok: true,
        product_id: pid,
        stock_qty: nextQty,
        in_stock: nextInStock,
        summary,
      });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to update stock.' });
    }
    return true;
  }

  // 2d. Edit / Delete product: PUT & DELETE /api/admin/products/:id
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

      const sets = [];
      const binds = { pid };

      if (body.category_id !== undefined && Number(body.category_id)) {
        sets.push('category_id = :categoryId');
        binds.categoryId = Number(body.category_id);
      }
      if (body.slug !== undefined && String(body.slug).trim()) {
        sets.push('slug = :slug');
        binds.slug = slugify(body.slug);
      }
      if (body.title !== undefined && String(body.title).trim()) {
        sets.push('title = :title');
        binds.title = String(body.title).trim();
      }
      if (body.short_desc !== undefined) {
        sets.push('short_desc = :shortDesc');
        binds.shortDesc = String(body.short_desc).trim() || null;
      }
      if (body.how_to_use !== undefined) {
        sets.push('how_to_use = :howToUse');
        binds.howToUse = String(body.how_to_use).trim() || null;
      }
      if (body.price_bdt !== undefined && Number.isFinite(Number(body.price_bdt))) {
        sets.push('price_bdt = :priceBdt');
        binds.priceBdt = Math.max(0, Number(body.price_bdt));
      }
      if (body.stock_qty !== undefined && body.stock_qty !== '' && Number.isFinite(Number(body.stock_qty))) {
        const sq = Math.max(0, Math.round(Number(body.stock_qty)));
        sets.push('stock_qty = :stockQty', 'in_stock = :inStock');
        binds.stockQty = sq;
        binds.inStock = sq > 0 ? 1 : 0;
      }
      if (body.skill_level !== undefined && ['beginner', 'intermediate', 'advanced', 'all'].includes(body.skill_level)) {
        sets.push('skill_level = :skillLevel');
        binds.skillLevel = body.skill_level;
      }
      if (body.badge_label !== undefined) {
        sets.push('badge_label = :badgeLabel');
        binds.badgeLabel = String(body.badge_label).trim() || null;
      }
      if (body.image_path !== undefined && String(body.image_path).trim()) {
        sets.push('image_path = :imagePath');
        binds.imagePath = String(body.image_path).trim();
      }
      if (body.cloudinary_id !== undefined) {
        sets.push('cloudinary_id = :cloudinaryId');
        binds.cloudinaryId = String(body.cloudinary_id).trim() || null;
      }
      if (body.image_alt !== undefined) {
        sets.push('image_alt = :imageAlt');
        binds.imageAlt = String(body.image_alt).trim() || null;
      }
      if (body.is_featured !== undefined) {
        sets.push('is_featured = :isFeatured');
        binds.isFeatured = body.is_featured ? 1 : 0;
      }

      if (!sets.length) {
        sendJson(res, 400, { ok: false, message: 'No valid fields provided to update.' });
        return true;
      }

      try {
        const upd = await db.query(
          `UPDATE products SET ${sets.join(', ')} WHERE product_id = :pid`,
          binds,
          { autoCommit: true }
        );
        const summary = await getProductsSummary();
        sendJson(res, 200, { ok: true, updated: upd.rowsAffected || 0, summary });
      } catch (err) {
        if (err && (err.errorNum === 1 || String(err.message).includes('ORA-00001'))) {
          sendJson(res, 409, { ok: false, message: 'That URL slug is already used by another piece.' });
          return true;
        }
        sendJson(res, 500, { ok: false, message: 'Failed to update product.' });
      }
      return true;
    }
    if (method === 'DELETE') {
      try {
        const del = await db.query('DELETE FROM products WHERE product_id = :pid', { pid }, { autoCommit: true });
        const summary = await getProductsSummary();
        sendJson(res, 200, { ok: true, deleted: del.rowsAffected || 0, summary });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to delete product.' });
      }
      return true;
    }
  }

  // 3. Admin Orders (/api/admin/orders)
  if (method === 'GET' && pathname === '/api/admin/orders') {
    try {
      const payload = await fetchAdminOrdersPayload();
      sendJson(res, 200, { ok: true, ...payload });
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
    if (!Number.isInteger(oid) || oid <= 0 || !['PROCESSING', 'ON_THE_WAY', 'DELIVERED', 'CANCELLED'].includes(status)) {
      sendJson(res, 400, { ok: false, message: 'Valid order_id and order_status are required.' });
      return true;
    }

    const conn = await db.getConnection();
    try {
      const curRes = await conn.execute(
        'SELECT order_id, order_status, coupon_code FROM orders WHERE order_id = :oid FOR UPDATE',
        { oid }
      );
      const cur = curRes.rows[0];
      if (!cur) {
        await conn.rollback();
        sendJson(res, 404, { ok: false, message: 'Order not found.' });
        return true;
      }

      const prevStatus = String(cur.ORDER_STATUS || '').toUpperCase();
      const ordCoupon = cur.COUPON_CODE ? String(cur.COUPON_CODE).trim().toUpperCase() : null;

      if (prevStatus !== 'CANCELLED' && status === 'CANCELLED') {
        const oiRes = await conn.execute(
          'SELECT product_id, quantity FROM order_items WHERE order_id = :oid AND product_id IS NOT NULL',
          { oid }
        );
        for (const item of oiRes.rows) {
          const qty = Number(item.QUANTITY || 0);
          if (qty > 0) {
            await conn.execute(
              `UPDATE products
               SET stock_qty = stock_qty + :qty,
                   in_stock = CASE WHEN stock_qty + :qty > 0 THEN 1 ELSE 0 END
               WHERE product_id = :pid`,
              { qty, pid: item.PRODUCT_ID }
            );
          }
        }
        if (ordCoupon) {
          await conn.execute(
            'UPDATE coupons SET used_count = GREATEST(0, used_count - 1) WHERE UPPER(code) = :code',
            { code: ordCoupon }
          );
        }
      } else if (prevStatus === 'CANCELLED' && status !== 'CANCELLED') {
        const oiRes = await conn.execute(
          `SELECT oi.product_id, oi.quantity, p.title, p.stock_qty
           FROM order_items oi
           JOIN products p ON p.product_id = oi.product_id
           WHERE oi.order_id = :oid`,
          { oid }
        );
        for (const item of oiRes.rows) {
          const qty = Number(item.QUANTITY || 0);
          const avail = Number(item.STOCK_QTY || 0);
          if (avail < qty) {
            await conn.rollback();
            sendJson(res, 409, {
              ok: false,
              message: `Cannot reopen order: insufficient stock for ${item.TITLE} (${avail} left, need ${qty}).`,
            });
            return true;
          }
        }
        for (const item of oiRes.rows) {
          const qty = Number(item.QUANTITY || 0);
          if (qty > 0) {
            await conn.execute(
              `UPDATE products
               SET stock_qty = stock_qty - :qty,
                   in_stock = CASE WHEN stock_qty - :qty > 0 THEN 1 ELSE 0 END
               WHERE product_id = :pid`,
              { qty, pid: item.PRODUCT_ID }
            );
          }
        }
        if (ordCoupon) {
          await conn.execute(
            'UPDATE coupons SET used_count = used_count + 1 WHERE UPPER(code) = :code',
            { code: ordCoupon }
          );
        }
      }

      await conn.execute(
        'UPDATE orders SET order_status = :status WHERE order_id = :oid',
        { status, oid }
      );
      await conn.commit();
    } catch (err) {
      try { await conn.rollback(); } catch (_) {}
      sendJson(res, 500, { ok: false, message: 'Failed to update order status.' });
      return true;
    } finally {
      await conn.close();
    }

    try {
      const payload = await fetchAdminOrdersPayload();
      sendJson(res, 200, { ok: true, order_id: oid, order_status: status, ...payload });
    } catch (err) {
      sendJson(res, 200, { ok: true, order_id: oid, order_status: status });
    }
    return true;
  }

  // 4. Admin Users & Subscribers (/api/admin/users, /api/admin/subscribers)
  const currentAdminEmail = String(session?.admin?.email || '').trim().toLowerCase();

  if (pathname === '/api/admin/users') {
    if (method === 'GET') {
      try {
        const payload = await fetchAdminUsersPayload();
        sendJson(res, 200, { ok: true, ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to load users.' });
      }
      return true;
    }

    if (method === 'POST') {
      let body;
      try { body = await readJsonBody(req, 16384); } catch (_) {
        sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
        return true;
      }
      const fullName = String(body.full_name || '').trim().slice(0, 120);
      const email = String(body.email || '').trim().toLowerCase().slice(0, 160);
      const password = String(body.password || '');
      const phone = String(body.phone || '').trim().slice(0, 30) || null;
      const role = ['CUSTOMER', 'STAFF', 'ADMIN'].includes(String(body.role || '').toUpperCase())
        ? String(body.role).toUpperCase()
        : 'CUSTOMER';
      const skillLevel = ['beginner', 'intermediate', 'advanced'].includes(body.skill_level)
        ? body.skill_level
        : 'beginner';
      const budgetRange = ['under', 'mid', 'high', 'over'].includes(body.budget_range)
        ? body.budget_range
        : null;
      const interests = String(body.interests || '').trim().slice(0, 255) || null;
      const isActive = body.is_active === 0 || body.is_active === false || String(body.is_active) === '0' ? 0 : 1;

      if (fullName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6) {
        sendJson(res, 400, { ok: false, message: 'Full name, valid email, and password (6+ chars) are required.' });
        return true;
      }

      try {
        const dup = await db.query('SELECT user_id FROM users WHERE LOWER(email) = :email', { email });
        if (dup.rows.length) {
          sendJson(res, 409, { ok: false, message: 'An account with this email already exists.' });
          return true;
        }
        const pwHash = hashPassword(password);
        const ins = await db.query(
          `INSERT INTO users (full_name, email, password_hash, phone, role, skill_level, budget_range, interests, is_active)
           VALUES (:fullName, :email, :pwHash, :phone, :role, :skillLevel, :budgetRange, :interests, :isActive)
           RETURNING user_id INTO :newId`,
          {
            fullName,
            email,
            pwHash,
            phone,
            role,
            skillLevel,
            budgetRange,
            interests,
            isActive,
            newId: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
          },
          { autoCommit: true }
        );
        const payload = await fetchAdminUsersPayload();
        sendJson(res, 201, { ok: true, user_id: ins.outBinds.newId[0], ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to create member account.' });
      }
      return true;
    }
  }

  const userStatusMatch = pathname.match(/^\/api\/admin\/users\/(\d+)\/status$/);
  if (method === 'PATCH' && userStatusMatch) {
    const targetId = Number(userStatusMatch[1]);
    let body;
    try { body = await readJsonBody(req); } catch (_) {
      sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
      return true;
    }
    const nextActive = body.is_active === 1 || body.is_active === true || String(body.is_active) === '1' ? 1 : 0;
    try {
      const ex = await db.query('SELECT user_id, email FROM users WHERE user_id = :userId', { userId: targetId });
      if (!ex.rows.length) {
        sendJson(res, 404, { ok: false, message: 'Member not found.' });
        return true;
      }
      if (String(ex.rows[0].EMAIL || '').toLowerCase() === currentAdminEmail && nextActive === 0) {
        sendJson(res, 400, { ok: false, message: 'You cannot suspend your currently signed-in admin account.' });
        return true;
      }
      await db.query('UPDATE users SET is_active = :nextActive WHERE user_id = :userId', { nextActive, userId: targetId }, { autoCommit: true });
      const payload = await fetchAdminUsersPayload();
      sendJson(res, 200, { ok: true, user_id: targetId, is_active: nextActive, ...payload });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to update member status.' });
    }
    return true;
  }

  const userIdMatch = pathname.match(/^\/api\/admin\/users\/(\d+)$/);
  if (userIdMatch) {
    const targetId = Number(userIdMatch[1]);

    if (method === 'PUT') {
      let body;
      try { body = await readJsonBody(req, 16384); } catch (_) {
        sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
        return true;
      }
      try {
        const ex = await db.query('SELECT user_id, email, role, is_active FROM users WHERE user_id = :userId', { userId: targetId });
        if (!ex.rows.length) {
          sendJson(res, 404, { ok: false, message: 'Member not found.' });
          return true;
        }
        const existing = ex.rows[0];
        const isSelf = String(existing.EMAIL || '').toLowerCase() === currentAdminEmail;

        const fullName = body.full_name !== undefined ? String(body.full_name).trim().slice(0, 120) : undefined;
        const email = body.email !== undefined ? String(body.email).trim().toLowerCase().slice(0, 160) : undefined;
        const phone = body.phone !== undefined ? (String(body.phone).trim().slice(0, 30) || null) : undefined;
        const role = body.role !== undefined && ['CUSTOMER', 'STAFF', 'ADMIN'].includes(String(body.role).toUpperCase())
          ? String(body.role).toUpperCase()
          : undefined;
        const skillLevel = body.skill_level !== undefined && ['beginner', 'intermediate', 'advanced'].includes(body.skill_level)
          ? body.skill_level
          : undefined;
        const budgetRange = body.budget_range !== undefined
          ? (['under', 'mid', 'high', 'over'].includes(body.budget_range) ? body.budget_range : null)
          : undefined;
        const interests = body.interests !== undefined ? (String(body.interests).trim().slice(0, 255) || null) : undefined;
        const isActive = body.is_active !== undefined
          ? (body.is_active === 0 || body.is_active === false || String(body.is_active) === '0' ? 0 : 1)
          : undefined;
        const newPassword = body.password !== undefined ? String(body.password) : '';

        if (isSelf && (isActive === 0 || (role && role !== 'ADMIN'))) {
          sendJson(res, 400, { ok: false, message: 'You cannot suspend or remove admin privileges from your currently signed-in account.' });
          return true;
        }
        if (fullName !== undefined && fullName.length < 2) {
          sendJson(res, 400, { ok: false, message: 'Full name must be at least 2 characters.' });
          return true;
        }
        if (email !== undefined && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          sendJson(res, 400, { ok: false, message: 'Please enter a valid email address.' });
          return true;
        }
        if (newPassword && newPassword.length < 6) {
          sendJson(res, 400, { ok: false, message: 'New password must be at least 6 characters.' });
          return true;
        }
        if (email && email !== String(existing.EMAIL || '').toLowerCase()) {
          const dup = await db.query('SELECT user_id FROM users WHERE LOWER(email) = :email AND user_id <> :userId', { email, userId: targetId });
          if (dup.rows.length) {
            sendJson(res, 409, { ok: false, message: 'That email is already used by another account.' });
            return true;
          }
        }

        const sets = [];
        const binds = { userId: targetId };
        if (fullName !== undefined) { sets.push('full_name = :fullName'); binds.fullName = fullName; }
        if (email !== undefined) { sets.push('email = :email'); binds.email = email; }
        if (phone !== undefined) { sets.push('phone = :phone'); binds.phone = phone; }
        if (role !== undefined) { sets.push('role = :role'); binds.role = role; }
        if (skillLevel !== undefined) { sets.push('skill_level = :skillLevel'); binds.skillLevel = skillLevel; }
        if (budgetRange !== undefined) { sets.push('budget_range = :budgetRange'); binds.budgetRange = budgetRange; }
        if (interests !== undefined) { sets.push('interests = :interests'); binds.interests = interests; }
        if (isActive !== undefined) { sets.push('is_active = :isActive'); binds.isActive = isActive; }
        if (newPassword) { sets.push('password_hash = :pwHash'); binds.pwHash = hashPassword(newPassword); }

        if (sets.length) {
          await db.query(`UPDATE users SET ${sets.join(', ')} WHERE user_id = :userId`, binds, { autoCommit: true });
        }
        const payload = await fetchAdminUsersPayload();
        sendJson(res, 200, { ok: true, user_id: targetId, ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to update member account.' });
      }
      return true;
    }

    if (method === 'DELETE') {
      try {
        const ex = await db.query('SELECT user_id, email FROM users WHERE user_id = :userId', { userId: targetId });
        if (!ex.rows.length) {
          sendJson(res, 404, { ok: false, message: 'Member not found.' });
          return true;
        }
        if (String(ex.rows[0].EMAIL || '').toLowerCase() === currentAdminEmail) {
          sendJson(res, 400, { ok: false, message: 'You cannot delete your currently signed-in admin account.' });
          return true;
        }
        await db.query('DELETE FROM users WHERE user_id = :userId', { userId: targetId }, { autoCommit: true });
        const payload = await fetchAdminUsersPayload();
        sendJson(res, 200, { ok: true, deleted_id: targetId, ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to delete member account.' });
      }
      return true;
    }
  }

  if (method === 'POST' && pathname === '/api/admin/subscribers') {
    let body;
    try { body = await readJsonBody(req); } catch (_) {
      sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
      return true;
    }
    const email = String(body.email || '').trim().toLowerCase().slice(0, 160);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      sendJson(res, 400, { ok: false, message: 'Please enter a valid subscriber email address.' });
      return true;
    }
    try {
      await db.query(
        `MERGE INTO newsletter_subscribers ns
         USING (SELECT :email AS email FROM DUAL) src
         ON (LOWER(ns.email) = LOWER(src.email))
         WHEN NOT MATCHED THEN INSERT (email) VALUES (:email)`,
        { email },
        { autoCommit: true }
      );
      const payload = await fetchAdminUsersPayload();
      sendJson(res, 201, { ok: true, ...payload });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to add subscriber.' });
    }
    return true;
  }

  const subIdMatch = pathname.match(/^\/api\/admin\/subscribers\/(\d+)$/);
  if (method === 'DELETE' && subIdMatch) {
    const sid = Number(subIdMatch[1]);
    try {
      await db.query('DELETE FROM newsletter_subscribers WHERE subscriber_id = :sid', { sid }, { autoCommit: true });
      const payload = await fetchAdminUsersPayload();
      sendJson(res, 200, { ok: true, ...payload });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to remove subscriber.' });
    }
    return true;
  }

  // 4b. Admin Coupons & Promos (/api/admin/coupons)
  if (pathname === '/api/admin/coupons') {
    if (method === 'GET') {
      try {
        const payload = await fetchAdminCouponsPayload();
        sendJson(res, 200, { ok: true, ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to load coupons.' });
      }
      return true;
    }

    if (method === 'POST') {
      let body;
      try { body = await readJsonBody(req, 16384); } catch (_) {
        sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
        return true;
      }
      const code = normalizeCouponCode(body.code);
      const title = String(body.title || '').trim().slice(0, 140);
      const description = String(body.description || '').trim().slice(0, 300) || null;
      const dtype = ['PERCENT', 'FIXED', 'FREE_DELIVERY'].includes(String(body.discount_type || '').toUpperCase())
        ? String(body.discount_type).toUpperCase()
        : 'PERCENT';
      const dval = dtype === 'FREE_DELIVERY' ? 0 : Number(body.discount_value);
      const minOrd = Math.max(0, Number(body.min_order_bdt) || 0);
      const rawMax = body.max_discount_bdt;
      const maxDisc = dtype === 'PERCENT' && rawMax !== '' && rawMax != null && Number.isFinite(Number(rawMax))
        ? Math.max(0, Number(rawMax))
        : null;
      const rawLimit = body.usage_limit;
      const usageLimit = rawLimit !== '' && rawLimit != null && Number.isFinite(Number(rawLimit))
        ? Math.max(1, Math.floor(Number(rawLimit)))
        : null;
      const startsAt = parseOptionalDate(body.starts_at);
      const expiresAt = parseOptionalDate(body.expires_at);
      const isActive = body.is_active === 0 || body.is_active === false || String(body.is_active) === '0' ? 0 : 1;

      if (code.length < 2 || !title) {
        sendJson(res, 400, { ok: false, message: 'Promo code (2+ chars) and title are required.' });
        return true;
      }
      if (dtype === 'PERCENT' && (!Number.isFinite(dval) || dval <= 0 || dval > 95)) {
        sendJson(res, 400, { ok: false, message: 'Percentage discount must be between 1 and 95.' });
        return true;
      }
      if (dtype === 'FIXED' && (!Number.isFinite(dval) || dval <= 0)) {
        sendJson(res, 400, { ok: false, message: 'Fixed discount amount must be greater than 0.' });
        return true;
      }
      if (startsAt && expiresAt && expiresAt.getTime() < startsAt.getTime()) {
        sendJson(res, 400, { ok: false, message: 'Expiry date cannot be before start date.' });
        return true;
      }

      try {
        const dup = await db.query('SELECT coupon_id FROM coupons WHERE UPPER(code) = :code', { code });
        if (dup.rows.length) {
          sendJson(res, 409, { ok: false, message: `Promo code ${code} already exists.` });
          return true;
        }
        const ins = await db.query(
          `INSERT INTO coupons (
             code, title, description, discount_type, discount_value,
             min_order_bdt, max_discount_bdt, usage_limit, starts_at, expires_at, is_active
           ) VALUES (
             :code, :title, :description, :dtype, :dval,
             :minOrd, :maxDisc, :usageLimit, :startsAt, :expiresAt, :isActive
           ) RETURNING coupon_id INTO :cid`,
          {
            code, title, description, dtype, dval,
            minOrd, maxDisc, usageLimit, startsAt, expiresAt, isActive,
            cid: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
          },
          { autoCommit: true }
        );
        const payload = await fetchAdminCouponsPayload();
        sendJson(res, 201, { ok: true, coupon_id: ins.outBinds.cid[0], ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to create promo code.' });
      }
      return true;
    }
  }

  const cpnStatusMatch = pathname.match(/^\/api\/admin\/coupons\/(\d+)\/status$/);
  if (method === 'PATCH' && cpnStatusMatch) {
    const cid = Number(cpnStatusMatch[1]);
    let body;
    try { body = await readJsonBody(req); } catch (_) {
      sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
      return true;
    }
    const nextActive = body.is_active === 1 || body.is_active === true || String(body.is_active) === '1' ? 1 : 0;
    try {
      await db.query('UPDATE coupons SET is_active = :nextActive WHERE coupon_id = :cid', { nextActive, cid }, { autoCommit: true });
      const payload = await fetchAdminCouponsPayload();
      sendJson(res, 200, { ok: true, coupon_id: cid, is_active: nextActive, ...payload });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to toggle coupon status.' });
    }
    return true;
  }

  const cpnIdMatch = pathname.match(/^\/api\/admin\/coupons\/(\d+)$/);
  if (cpnIdMatch) {
    const cid = Number(cpnIdMatch[1]);
    if (method === 'PUT') {
      let body;
      try { body = await readJsonBody(req, 16384); } catch (_) {
        sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
        return true;
      }
      try {
        const ex = await db.query('SELECT coupon_id, code FROM coupons WHERE coupon_id = :cid', { cid });
        if (!ex.rows.length) {
          sendJson(res, 404, { ok: false, message: 'Coupon not found.' });
          return true;
        }
        const code = normalizeCouponCode(body.code || ex.rows[0].CODE);
        const title = String(body.title || '').trim().slice(0, 140);
        const description = String(body.description || '').trim().slice(0, 300) || null;
        const dtype = ['PERCENT', 'FIXED', 'FREE_DELIVERY'].includes(String(body.discount_type || '').toUpperCase())
          ? String(body.discount_type).toUpperCase()
          : 'PERCENT';
        const dval = dtype === 'FREE_DELIVERY' ? 0 : Number(body.discount_value);
        const minOrd = Math.max(0, Number(body.min_order_bdt) || 0);
        const rawMax = body.max_discount_bdt;
        const maxDisc = dtype === 'PERCENT' && rawMax !== '' && rawMax != null && Number.isFinite(Number(rawMax))
          ? Math.max(0, Number(rawMax))
          : null;
        const rawLimit = body.usage_limit;
        const usageLimit = rawLimit !== '' && rawLimit != null && Number.isFinite(Number(rawLimit))
          ? Math.max(1, Math.floor(Number(rawLimit)))
          : null;
        const startsAt = parseOptionalDate(body.starts_at);
        const expiresAt = parseOptionalDate(body.expires_at);
        const isActive = body.is_active === 0 || body.is_active === false || String(body.is_active) === '0' ? 0 : 1;

        if (code.length < 2 || !title) {
          sendJson(res, 400, { ok: false, message: 'Promo code (2+ chars) and title are required.' });
          return true;
        }
        if (dtype === 'PERCENT' && (!Number.isFinite(dval) || dval <= 0 || dval > 95)) {
          sendJson(res, 400, { ok: false, message: 'Percentage discount must be between 1 and 95.' });
          return true;
        }
        if (dtype === 'FIXED' && (!Number.isFinite(dval) || dval <= 0)) {
          sendJson(res, 400, { ok: false, message: 'Fixed discount amount must be greater than 0.' });
          return true;
        }
        if (startsAt && expiresAt && expiresAt.getTime() < startsAt.getTime()) {
          sendJson(res, 400, { ok: false, message: 'Expiry date cannot be before start date.' });
          return true;
        }
        if (code !== String(ex.rows[0].CODE || '').toUpperCase()) {
          const dup = await db.query('SELECT coupon_id FROM coupons WHERE UPPER(code) = :code AND coupon_id <> :cid', { code, cid });
          if (dup.rows.length) {
            sendJson(res, 409, { ok: false, message: `Promo code ${code} is already in use.` });
            return true;
          }
        }

        await db.query(
          `UPDATE coupons
           SET code = :code, title = :title, description = :description,
               discount_type = :dtype, discount_value = :dval, min_order_bdt = :minOrd,
               max_discount_bdt = :maxDisc, usage_limit = :usageLimit,
               starts_at = :startsAt, expires_at = :expiresAt, is_active = :isActive
           WHERE coupon_id = :cid`,
          { code, title, description, dtype, dval, minOrd, maxDisc, usageLimit, startsAt, expiresAt, isActive, cid },
          { autoCommit: true }
        );
        const payload = await fetchAdminCouponsPayload();
        sendJson(res, 200, { ok: true, coupon_id: cid, ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to update promo code.' });
      }
      return true;
    }

    if (method === 'DELETE') {
      try {
        await db.query('DELETE FROM coupons WHERE coupon_id = :cid', { cid }, { autoCommit: true });
        const payload = await fetchAdminCouponsPayload();
        sendJson(res, 200, { ok: true, deleted_id: cid, ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to delete promo code.' });
      }
      return true;
    }
  }

  // 5. Admin Contact Feedback (/api/admin/feedback)
  async function fetchAdminJournalPayload() {
    const r = await db.query(`
      SELECT article_id, slug, category_tag, title, excerpt, body_text,
             read_minutes, cover_image, is_published, published_at
      FROM journal_articles
      ORDER BY published_at DESC, article_id DESC
    `);

    const items = r.rows.map((row) => {
      const bodyStr = row.BODY_TEXT == null ? '' : String(row.BODY_TEXT);
      const words = bodyStr.trim() ? bodyStr.trim().split(/\s+/).length : 0;
      return {
        article_id: Number(row.ARTICLE_ID),
        slug: row.SLUG,
        category_tag: row.CATEGORY_TAG,
        title: row.TITLE,
        excerpt: row.EXCERPT || '',
        body_text: bodyStr,
        read_minutes: Number(row.READ_MINUTES || Math.max(1, Math.round(words / 180))),
        word_count: words,
        cover_image: row.COVER_IMAGE || '',
        is_published: Number(row.IS_PUBLISHED) === 0 ? 0 : 1,
        published_at: row.PUBLISHED_AT,
      };
    });

    const published = items.filter((a) => a.is_published === 1).length;
    const drafts = items.length - published;
    const totalReadMin = items.reduce((s, a) => s + Number(a.read_minutes || 0), 0);
    const avgReadMin = items.length ? Math.round((totalReadMin / items.length) * 10) / 10 : 0;
    const catSet = [...new Set(items.map((a) => a.category_tag).filter(Boolean))].sort();

    return {
      items,
      summary: {
        total: items.length,
        published,
        drafts,
        avgReadMin,
        totalReadMin,
        categoryCount: catSet.length,
        categories: catSet,
      },
    };
  }

  // 4c. Admin Journal & Guides CRUD (/api/admin/journal)
  if (pathname === '/api/admin/journal') {
    if (method === 'GET') {
      try {
        const payload = await fetchAdminJournalPayload();
        sendJson(res, 200, { ok: true, ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to load journal articles.' });
      }
      return true;
    }

    if (method === 'POST') {
      let body;
      try { body = await readJsonBody(req, 128 * 1024); } catch (_) {
        sendJson(res, 400, { ok: false, message: 'Invalid JSON payload.' });
        return true;
      }
      const title = String(body.title || '').trim().slice(0, 220);
      const catTag = String(body.category_tag || 'Studio Guide').trim().slice(0, 60) || 'Studio Guide';
      const rawSlug = body.slug !== undefined ? String(body.slug).trim() : '';
      let slug = slugify(rawSlug || title).slice(0, 110);
      const excerpt = String(body.excerpt || '').trim().slice(0, 500) || null;
      const bodyText = String(body.body_text || '').trim() || null;
      const coverImg = String(body.cover_image || '').trim().slice(0, 255) || null;
      const isPub = Number(body.is_published) === 0 ? 0 : 1;
      const words = bodyText ? bodyText.split(/\s+/).length : 0;
      const rawRead = Number(body.read_minutes);
      const readMin = Number.isFinite(rawRead) && rawRead >= 1
        ? Math.min(60, Math.round(rawRead))
        : Math.max(1, Math.round(words / 180));

      if (!title || !slug) {
        sendJson(res, 400, { ok: false, message: 'Article title is required.' });
        return true;
      }

      try {
        const dup = await db.query('SELECT article_id FROM journal_articles WHERE LOWER(slug) = :slug', { slug: slug.toLowerCase() });
        if (dup.rows.length) {
          if (rawSlug) {
            sendJson(res, 409, { ok: false, message: `Slug "${slug}" is already in use.` });
            return true;
          }
          slug = `${slug.slice(0, 102)}-${Date.now().toString().slice(-4)}`;
        }

        const ins = await db.query(
          `INSERT INTO journal_articles (slug, category_tag, title, excerpt, body_text, read_minutes, cover_image, is_published, published_at)
           VALUES (:slug, :catTag, :title, :excerpt, :bodyText, :readMin, :coverImg, :isPub, CURRENT_TIMESTAMP)
           RETURNING article_id INTO :aid`,
          {
            slug,
            catTag,
            title,
            excerpt,
            bodyText,
            readMin,
            coverImg,
            isPub,
            aid: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
          },
          { autoCommit: true }
        );
        const newId = ins.outBinds.aid[0];
        const payload = await fetchAdminJournalPayload();
        sendJson(res, 201, { ok: true, article_id: newId, ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to create journal article.' });
      }
      return true;
    }
  }

  const journalStatusMatch = pathname.match(/^\/api\/admin\/journal\/(\d+)\/status$/);
  if (method === 'PATCH' && journalStatusMatch) {
    const aid = Number(journalStatusMatch[1]);
    let body;
    try { body = await readJsonBody(req); } catch (_) {
      sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
      return true;
    }
    const isPub = Number(body.is_published) === 1 ? 1 : 0;
    try {
      const updSql = isPub === 1
        ? 'UPDATE journal_articles SET is_published = :isPub, published_at = CURRENT_TIMESTAMP WHERE article_id = :aid'
        : 'UPDATE journal_articles SET is_published = :isPub WHERE article_id = :aid';
      const upd = await db.query(updSql, { isPub, aid }, { autoCommit: true });
      if (!upd.rowsAffected) {
        sendJson(res, 404, { ok: false, message: 'Article not found.' });
        return true;
      }
      const payload = await fetchAdminJournalPayload();
      sendJson(res, 200, { ok: true, article_id: aid, ...payload });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to update article status.' });
    }
    return true;
  }

  const journalIdMatch = pathname.match(/^\/api\/admin\/journal\/(\d+)$/);
  if (journalIdMatch) {
    const aid = Number(journalIdMatch[1]);
    if (method === 'PUT') {
      let body;
      try { body = await readJsonBody(req, 128 * 1024); } catch (_) {
        sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
        return true;
      }
      const title = String(body.title || '').trim().slice(0, 220);
      const catTag = String(body.category_tag || 'Studio Guide').trim().slice(0, 60) || 'Studio Guide';
      const slug = slugify(body.slug || title).slice(0, 110);
      const excerpt = String(body.excerpt || '').trim().slice(0, 500) || null;
      const bodyText = String(body.body_text || '').trim() || null;
      const coverImg = String(body.cover_image || '').trim().slice(0, 255) || null;
      const isPub = Number(body.is_published) === 0 ? 0 : 1;
      const words = bodyText ? bodyText.split(/\s+/).length : 0;
      const rawRead = Number(body.read_minutes);
      const readMin = Number.isFinite(rawRead) && rawRead >= 1
        ? Math.min(60, Math.round(rawRead))
        : Math.max(1, Math.round(words / 180));

      if (!title || !slug) {
        sendJson(res, 400, { ok: false, message: 'Article title and slug are required.' });
        return true;
      }

      try {
        const dup = await db.query(
          'SELECT article_id FROM journal_articles WHERE LOWER(slug) = :slug AND article_id <> :aid',
          { slug: slug.toLowerCase(), aid }
        );
        if (dup.rows.length) {
          sendJson(res, 409, { ok: false, message: `Slug "${slug}" is already used by another article.` });
          return true;
        }
        const upd = await db.query(
          `UPDATE journal_articles
           SET slug = :slug, category_tag = :catTag, title = :title,
               excerpt = :excerpt, body_text = :bodyText, read_minutes = :readMin,
               cover_image = :coverImg, is_published = :isPub
           WHERE article_id = :aid`,
          { slug, catTag, title, excerpt, bodyText, readMin, coverImg, isPub, aid },
          { autoCommit: true }
        );
        if (!upd.rowsAffected) {
          sendJson(res, 404, { ok: false, message: 'Article not found.' });
          return true;
        }
        const payload = await fetchAdminJournalPayload();
        sendJson(res, 200, { ok: true, article_id: aid, ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to update journal article.' });
      }
      return true;
    }

    if (method === 'DELETE') {
      try {
        const del = await db.query('DELETE FROM journal_articles WHERE article_id = :aid', { aid }, { autoCommit: true });
        if (!del.rowsAffected) {
          sendJson(res, 404, { ok: false, message: 'Article not found.' });
          return true;
        }
        const payload = await fetchAdminJournalPayload();
        sendJson(res, 200, { ok: true, deleted_id: aid, ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to delete journal article.' });
      }
      return true;
    }
  }

  // 4d. Admin Reviews & Q&A Helpers & Routes
  async function recalculateProductRating(productId) {
    if (!productId) return;
    const r = await db.query(
      'SELECT COUNT(*) AS cnt, ROUND(AVG(rating), 1) AS avg_r FROM product_reviews WHERE product_id = :pid AND is_approved = 1',
      { pid: productId }
    );
    const cnt = Number(r.rows[0]?.CNT || 0);
    if (cnt > 0 && r.rows[0]?.AVG_R != null) {
      await db.query(
        'UPDATE products SET rating = :avgR WHERE product_id = :pid',
        { avgR: Number(r.rows[0].AVG_R), pid: productId },
        { autoCommit: true }
      );
    }
  }

  async function fetchAdminReviewsQnaPayload() {
    const [revRes, qRes, catRes] = await Promise.all([
      db.query(`
        SELECT pr.review_id, pr.product_id, pr.user_id,
               COALESCE(pr.author_name, u.full_name, 'Artist') AS author_name,
               COALESCE(u.skill_level, 'Artist') AS skill_level,
               COALESCE(pr.surface_tag, 'Sketchbook') AS surface_tag,
               pr.rating, pr.review_text, pr.is_approved,
               pr.admin_reply, pr.replied_at, pr.helpful_count, pr.created_at,
               p.title AS product_title, p.slug AS product_slug,
               p.image_path AS product_image, c.display_name AS category_name
        FROM product_reviews pr
        JOIN products p ON p.product_id = pr.product_id
        JOIN categories c ON c.category_id = p.category_id
        LEFT JOIN users u ON u.user_id = pr.user_id
        ORDER BY pr.is_approved ASC, pr.created_at DESC, pr.review_id DESC
      `),
      db.query(`
        SELECT pq.question_id, pq.product_id, pq.user_id,
               pq.asker_name, pq.asker_email, pq.question_text,
               pq.answer_text, pq.answered_by, pq.is_published,
               pq.created_at, pq.answered_at,
               p.title AS product_title, p.slug AS product_slug,
               p.image_path AS product_image, c.display_name AS category_name
        FROM product_questions pq
        JOIN products p ON p.product_id = pq.product_id
        JOIN categories c ON c.category_id = p.category_id
        ORDER BY CASE WHEN pq.answer_text IS NULL THEN 0 ELSE 1 END ASC, pq.created_at DESC, pq.question_id DESC
      `),
      db.query(`
        SELECT p.product_id, p.title, p.slug, c.display_name AS category_name
        FROM products p
        JOIN categories c ON c.category_id = p.category_id
        ORDER BY LOWER(p.title) ASC
      `),
    ]);

    const reviews = revRes.rows.map((r) => ({
      review_id: r.REVIEW_ID,
      product_id: r.PRODUCT_ID,
      user_id: r.USER_ID || null,
      author_name: r.AUTHOR_NAME || 'Artist',
      skill_level: r.SKILL_LEVEL || 'Artist',
      surface_tag: r.SURFACE_TAG || 'Sketchbook',
      rating: Number(r.RATING || 5),
      review_text: r.REVIEW_TEXT || '',
      is_approved: Number(r.IS_APPROVED) === 1 ? 1 : 0,
      admin_reply: r.ADMIN_REPLY || '',
      replied_at: r.REPLIED_AT ? new Date(r.REPLIED_AT).toISOString() : null,
      helpful_count: Number(r.HELPFUL_COUNT || 0),
      created_at: r.CREATED_AT ? new Date(r.CREATED_AT).toISOString() : null,
      product_title: r.PRODUCT_TITLE || '',
      product_slug: r.PRODUCT_SLUG || '',
      product_image: r.PRODUCT_IMAGE || '',
      category_name: r.CATEGORY_NAME || '',
    }));

    const questions = qRes.rows.map((q) => ({
      question_id: q.QUESTION_ID,
      product_id: q.PRODUCT_ID,
      user_id: q.USER_ID || null,
      asker_name: q.ASKER_NAME || 'Reader',
      asker_email: q.ASKER_EMAIL || '',
      question_text: q.QUESTION_TEXT || '',
      answer_text: q.ANSWER_TEXT || '',
      answered_by: q.ANSWERED_BY || '',
      is_published: Number(q.IS_PUBLISHED) === 1 ? 1 : 0,
      created_at: q.CREATED_AT ? new Date(q.CREATED_AT).toISOString() : null,
      answered_at: q.ANSWERED_AT ? new Date(q.ANSWERED_AT).toISOString() : null,
      product_title: q.PRODUCT_TITLE || '',
      product_slug: q.PRODUCT_SLUG || '',
      product_image: q.PRODUCT_IMAGE || '',
      category_name: q.CATEGORY_NAME || '',
    }));

    const starDist = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let starSum = 0;
    let reviewsPending = 0;
    let reviewsApproved = 0;
    const prodAgg = new Map();

    const ensureProdAgg = (item) => {
      if (!prodAgg.has(item.product_id)) {
        prodAgg.set(item.product_id, {
          product_id: item.product_id,
          slug: item.product_slug,
          title: item.product_title,
          image_path: item.product_image,
          category_name: item.category_name,
          reviewCount: 0,
          questionCount: 0,
          pendingCount: 0,
          ratingSum: 0,
        });
      }
      return prodAgg.get(item.product_id);
    };

    for (const r of reviews) {
      const k = Math.max(1, Math.min(5, Math.round(r.rating)));
      starDist[k] += 1;
      starSum += r.rating;
      if (r.is_approved === 1) reviewsApproved += 1;
      else reviewsPending += 1;
      const agg = ensureProdAgg(r);
      agg.reviewCount += 1;
      agg.ratingSum += r.rating;
      if (r.is_approved === 0) agg.pendingCount += 1;
    }

    let questionsUnanswered = 0;
    let questionsAnswered = 0;
    let questionsPublishedLive = 0;
    for (const q of questions) {
      const answered = q.answer_text.trim().length > 0;
      if (answered) {
        questionsAnswered += 1;
        if (q.is_published === 1) questionsPublishedLive += 1;
      } else {
        questionsUnanswered += 1;
      }
      const agg = ensureProdAgg(q);
      agg.questionCount += 1;
      if (!answered) agg.pendingCount += 1;
    }

    const discussedProducts = [...prodAgg.values()]
      .map((p) => ({
        product_id: p.product_id,
        slug: p.slug,
        title: p.title,
        image_path: p.image_path,
        category_name: p.category_name,
        reviewCount: p.reviewCount,
        questionCount: p.questionCount,
        pendingCount: p.pendingCount,
        avgRating: p.reviewCount ? Number((p.ratingSum / p.reviewCount).toFixed(1)) : 0,
      }))
      .sort((a, b) => (b.reviewCount + b.questionCount) - (a.reviewCount + a.questionCount) || b.pendingCount - a.pendingCount)
      .slice(0, 8);

    const summary = {
      reviewsTotal: reviews.length,
      reviewsPending,
      reviewsApproved,
      avgRating: reviews.length ? Number((starSum / reviews.length).toFixed(1)) : 0,
      starDist,
      questionsTotal: questions.length,
      questionsUnanswered,
      questionsAnswered,
      answeredRatePct: questions.length ? Math.round((questionsAnswered / questions.length) * 100) : 100,
      livePublishedCount: reviewsApproved + questionsPublishedLive,
      actionQueueCount: reviewsPending + questionsUnanswered,
    };

    const productsCatalog = catRes.rows.map((p) => ({
      product_id: p.PRODUCT_ID,
      title: p.TITLE,
      slug: p.SLUG,
      category_name: p.CATEGORY_NAME,
    }));

    return { summary, reviews, questions, discussedProducts, productsCatalog };
  }

  if (method === 'GET' && pathname === '/api/admin/reviews-qna') {
    try {
      const payload = await fetchAdminReviewsQnaPayload();
      sendJson(res, 200, { ok: true, ...payload });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to load reviews & Q&A.' });
    }
    return true;
  }

  const revStatusMatch = pathname.match(/^\/api\/admin\/reviews\/(\d+)\/status$/);
  if (method === 'PATCH' && revStatusMatch) {
    const rid = Number(revStatusMatch[1]);
    let body;
    try { body = await readJsonBody(req); } catch (_) {
      sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
      return true;
    }
    const isApproved = Number(body.is_approved);
    if (![0, 1].includes(isApproved)) {
      sendJson(res, 400, { ok: false, message: 'is_approved must be 0 or 1.' });
      return true;
    }
    try {
      const cur = await db.query('SELECT product_id FROM product_reviews WHERE review_id = :rid', { rid });
      if (!cur.rows.length) {
        sendJson(res, 404, { ok: false, message: 'Review not found.' });
        return true;
      }
      await db.query(
        'UPDATE product_reviews SET is_approved = :isApproved WHERE review_id = :rid',
        { isApproved, rid },
        { autoCommit: true }
      );
      await recalculateProductRating(cur.rows[0].PRODUCT_ID);
      const payload = await fetchAdminReviewsQnaPayload();
      sendJson(res, 200, { ok: true, review_id: rid, ...payload });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to update review status.' });
    }
    return true;
  }

  const revReplyMatch = pathname.match(/^\/api\/admin\/reviews\/(\d+)\/reply$/);
  if (method === 'PATCH' && revReplyMatch) {
    const rid = Number(revReplyMatch[1]);
    let body;
    try { body = await readJsonBody(req, 16384); } catch (_) {
      sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
      return true;
    }
    const reply = String(body.admin_reply ?? '').trim().slice(0, 1000);
    const approve = body.approve === true;
    try {
      const cur = await db.query('SELECT product_id FROM product_reviews WHERE review_id = :rid', { rid });
      if (!cur.rows.length) {
        sendJson(res, 404, { ok: false, message: 'Review not found.' });
        return true;
      }
      if (reply) {
        await db.query(
          approve
            ? 'UPDATE product_reviews SET admin_reply = :reply, replied_at = CURRENT_TIMESTAMP, is_approved = 1 WHERE review_id = :rid'
            : 'UPDATE product_reviews SET admin_reply = :reply, replied_at = CURRENT_TIMESTAMP WHERE review_id = :rid',
          { reply, rid },
          { autoCommit: true }
        );
      } else {
        await db.query(
          approve
            ? 'UPDATE product_reviews SET admin_reply = NULL, replied_at = NULL, is_approved = 1 WHERE review_id = :rid'
            : 'UPDATE product_reviews SET admin_reply = NULL, replied_at = NULL WHERE review_id = :rid',
          { rid },
          { autoCommit: true }
        );
      }
      if (approve) await recalculateProductRating(cur.rows[0].PRODUCT_ID);
      const payload = await fetchAdminReviewsQnaPayload();
      sendJson(res, 200, { ok: true, review_id: rid, ...payload });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to save studio reply.' });
    }
    return true;
  }

  const revIdMatch = pathname.match(/^\/api\/admin\/reviews\/(\d+)$/);
  if (method === 'DELETE' && revIdMatch) {
    const rid = Number(revIdMatch[1]);
    try {
      const cur = await db.query('SELECT product_id FROM product_reviews WHERE review_id = :rid', { rid });
      if (!cur.rows.length) {
        sendJson(res, 404, { ok: false, message: 'Review not found.' });
        return true;
      }
      await db.query('DELETE FROM product_reviews WHERE review_id = :rid', { rid }, { autoCommit: true });
      await recalculateProductRating(cur.rows[0].PRODUCT_ID);
      const payload = await fetchAdminReviewsQnaPayload();
      sendJson(res, 200, { ok: true, deleted_id: rid, ...payload });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to delete review.' });
    }
    return true;
  }

  if (method === 'POST' && pathname === '/api/admin/questions') {
    let body;
    try { body = await readJsonBody(req, 16384); } catch (_) {
      sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
      return true;
    }
    const productId = Number(body.product_id);
    const questionText = String(body.question_text || '').trim().slice(0, 1000);
    const askerName = String(body.asker_name || 'Studio FAQ').trim().slice(0, 120) || 'Studio FAQ';
    const askerEmail = String(body.asker_email || '').trim().slice(0, 160) || null;
    const answerText = String(body.answer_text || '').trim().slice(0, 1500) || null;
    const isPublished = Number(body.is_published) === 0 ? 0 : 1;

    if (!Number.isInteger(productId) || productId <= 0 || !questionText) {
      sendJson(res, 400, { ok: false, message: 'Select a valid product and enter the question text.' });
      return true;
    }

    try {
      const pCheck = await db.query('SELECT product_id FROM products WHERE product_id = :pid', { pid: productId });
      if (!pCheck.rows.length) {
        sendJson(res, 404, { ok: false, message: 'Selected product was not found.' });
        return true;
      }
      const adminName = (session?.admin?.fullName || 'Sketchify Studio').slice(0, 120);
      const ins = await db.query(
        `INSERT INTO product_questions (
           product_id, user_id, asker_name, asker_email, question_text,
           answer_text, answered_by, is_published, created_at, answered_at
         ) VALUES (
           :productId, NULL, :askerName, :askerEmail, :questionText,
           :answerText, :answeredBy, :isPublished, CURRENT_TIMESTAMP,
           ${answerText ? 'CURRENT_TIMESTAMP' : 'NULL'}
         ) RETURNING question_id INTO :qid`,
        {
          productId,
          askerName,
          askerEmail,
          questionText,
          answerText,
          answeredBy: answerText ? adminName : null,
          isPublished,
          qid: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
        },
        { autoCommit: true }
      );
      const qid = ins.outBinds.qid[0];
      const payload = await fetchAdminReviewsQnaPayload();
      sendJson(res, 201, { ok: true, question_id: qid, ...payload });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to create FAQ question.' });
    }
    return true;
  }

  const qIdMatch = pathname.match(/^\/api\/admin\/questions\/(\d+)$/);
  if (qIdMatch) {
    const qid = Number(qIdMatch[1]);
    if (method === 'PATCH') {
      let body;
      try { body = await readJsonBody(req, 16384); } catch (_) {
        sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
        return true;
      }
      try {
        const cur = await db.query('SELECT question_id FROM product_questions WHERE question_id = :qid', { qid });
        if (!cur.rows.length) {
          sendJson(res, 404, { ok: false, message: 'Question not found.' });
          return true;
        }
        const sets = [];
        const binds = { qid };
        if (body.answer_text !== undefined) {
          const ans = String(body.answer_text || '').trim().slice(0, 1500);
          if (ans) {
            sets.push('answer_text = :ans', 'answered_by = :ansBy', 'answered_at = CURRENT_TIMESTAMP');
            binds.ans = ans;
            binds.ansBy = (session?.admin?.fullName || 'Sketchify Studio').slice(0, 120);
          } else {
            sets.push('answer_text = NULL', 'answered_by = NULL', 'answered_at = NULL');
          }
        }
        if (body.is_published !== undefined) {
          const pub = Number(body.is_published) === 0 ? 0 : 1;
          sets.push('is_published = :pub');
          binds.pub = pub;
        }
        if (body.question_text !== undefined) {
          const qt = String(body.question_text || '').trim().slice(0, 1000);
          if (!qt) {
            sendJson(res, 400, { ok: false, message: 'Question text cannot be empty.' });
            return true;
          }
          sets.push('question_text = :qt');
          binds.qt = qt;
        }
        if (!sets.length) {
          sendJson(res, 400, { ok: false, message: 'No updates provided.' });
          return true;
        }
        await db.query(
          `UPDATE product_questions SET ${sets.join(', ')} WHERE question_id = :qid`,
          binds,
          { autoCommit: true }
        );
        const payload = await fetchAdminReviewsQnaPayload();
        sendJson(res, 200, { ok: true, question_id: qid, ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to update question.' });
      }
      return true;
    }

    if (method === 'DELETE') {
      try {
        const del = await db.query('DELETE FROM product_questions WHERE question_id = :qid', { qid }, { autoCommit: true });
        if (!del.rowsAffected) {
          sendJson(res, 404, { ok: false, message: 'Question not found.' });
          return true;
        }
        const payload = await fetchAdminReviewsQnaPayload();
        sendJson(res, 200, { ok: true, deleted_id: qid, ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to delete question.' });
      }
      return true;
    }
  }

  // 5. Admin Contact Feedback (/api/admin/feedback)
  const VALID_FB_STATUS = ['OPEN', 'REPLIED', 'CLOSED'];
  const VALID_FB_TOPICS = ['GIFTING', 'RESTOCK', 'ORDER_HELP', 'STUDIO'];

  async function fetchAdminFeedbackPayload() {
    const r = await db.query(`
      SELECT cf.feedback_id, cf.user_id, cf.sender_name, cf.sender_email,
             cf.subject, cf.message, cf.status, cf.category_tag, cf.is_starred,
             cf.reply_text, cf.replied_by, cf.replied_at, cf.internal_note, cf.created_at,
             u.user_id AS matched_user_id, u.full_name AS member_name,
             u.skill_level AS member_skill, u.role AS member_role
      FROM contact_feedback cf
      LEFT JOIN users u
        ON u.user_id = COALESCE(
          cf.user_id,
          (SELECT MIN(u2.user_id) FROM users u2 WHERE LOWER(u2.email) = LOWER(cf.sender_email))
        )
      ORDER BY CASE cf.status WHEN 'OPEN' THEN 0 WHEN 'REPLIED' THEN 1 ELSE 2 END ASC,
               cf.is_starred DESC,
               cf.created_at DESC,
               cf.feedback_id DESC
    `);

    const items = r.rows.map((row) => ({
      feedback_id: Number(row.FEEDBACK_ID),
      user_id: row.USER_ID || null,
      matched_user_id: row.MATCHED_USER_ID || null,
      member_name: row.MEMBER_NAME || '',
      member_skill: row.MEMBER_SKILL || '',
      member_role: row.MEMBER_ROLE || '',
      sender_name: row.SENDER_NAME || '',
      sender_email: row.SENDER_EMAIL || '',
      subject: row.SUBJECT || 'General inquiry',
      message: row.MESSAGE || '',
      status: VALID_FB_STATUS.includes(String(row.STATUS || '').toUpperCase())
        ? String(row.STATUS).toUpperCase()
        : 'OPEN',
      category_tag: VALID_FB_TOPICS.includes(String(row.CATEGORY_TAG || '').toUpperCase())
        ? String(row.CATEGORY_TAG).toUpperCase()
        : 'STUDIO',
      is_starred: Number(row.IS_STARRED) === 1 ? 1 : 0,
      reply_text: row.REPLY_TEXT || '',
      replied_by: row.REPLIED_BY || '',
      replied_at: row.REPLIED_AT ? new Date(row.REPLIED_AT).toISOString() : null,
      internal_note: row.INTERNAL_NOTE || '',
      created_at: row.CREATED_AT ? new Date(row.CREATED_AT).toISOString() : null,
    }));

    const byTopic = { GIFTING: 0, RESTOCK: 0, ORDER_HELP: 0, STUDIO: 0 };
    let open = 0;
    let replied = 0;
    let closed = 0;
    let starred = 0;

    for (const it of items) {
      if (it.status === 'OPEN') open += 1;
      else if (it.status === 'REPLIED') replied += 1;
      else closed += 1;
      if (it.is_starred === 1) starred += 1;
      if (byTopic[it.category_tag] !== undefined) byTopic[it.category_tag] += 1;
    }

    const total = items.length;
    const handledPct = total ? Math.round(((replied + closed) / total) * 100) : 100;

    return {
      summary: { total, open, replied, closed, starred, handledPct, byTopic },
      items,
    };
  }

  if (pathname === '/api/admin/feedback') {
    if (method === 'GET') {
      try {
        const payload = await fetchAdminFeedbackPayload();
        sendJson(res, 200, { ok: true, ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to load feedback inbox.' });
      }
      return true;
    }

    if (method === 'POST') {
      let body;
      try { body = await readJsonBody(req, 16384); } catch (_) {
        sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
        return true;
      }
      const senderName = String(body.sender_name || '').trim().slice(0, 120);
      const senderEmail = String(body.sender_email || '').trim().toLowerCase().slice(0, 160);
      const subject = String(body.subject || '').trim().slice(0, 180) || 'Studio inquiry';
      const message = String(body.message || '').trim().slice(0, 2000);
      const rawTopic = String(body.category_tag || 'STUDIO').trim().toUpperCase();
      const categoryTag = VALID_FB_TOPICS.includes(rawTopic) ? rawTopic : 'STUDIO';
      const isStarred = Number(body.is_starred) === 1 ? 1 : 0;
      const internalNote = String(body.internal_note || '').trim().slice(0, 600) || null;
      const replyText = String(body.reply_text || '').trim().slice(0, 2000) || null;

      if (!senderName || !senderEmail || !senderEmail.includes('@') || !message) {
        sendJson(res, 400, { ok: false, message: 'Sender name, valid email, and message are required.' });
        return true;
      }

      const status = replyText ? 'REPLIED' : 'OPEN';
      const adminName = (session?.admin?.fullName || 'Sketchify Studio').slice(0, 120);

      try {
        const uRes = await db.query(
          'SELECT user_id FROM users WHERE LOWER(email) = :senderEmail FETCH NEXT 1 ROWS ONLY',
          { senderEmail }
        );
        const userId = uRes.rows[0]?.USER_ID || null;
        const ins = await db.query(
          `INSERT INTO contact_feedback (
             user_id, sender_name, sender_email, subject, message, status,
             category_tag, is_starred, reply_text, replied_by, replied_at, internal_note
           ) VALUES (
             :userId, :senderName, :senderEmail, :subject, :message, :status,
             :categoryTag, :isStarred, :replyText, :repliedBy,
             ${replyText ? 'CURRENT_TIMESTAMP' : 'NULL'}, :internalNote
           ) RETURNING feedback_id INTO :fid`,
          {
            userId,
            senderName,
            senderEmail,
            subject,
            message,
            status,
            categoryTag,
            isStarred,
            replyText,
            repliedBy: replyText ? adminName : null,
            internalNote,
            fid: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
          },
          { autoCommit: true }
        );
        const fid = ins.outBinds.fid[0];
        const payload = await fetchAdminFeedbackPayload();
        sendJson(res, 201, { ok: true, feedback_id: fid, ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to log inquiry.' });
      }
      return true;
    }
  }

  const fbIdMatch = pathname.match(/^\/api\/admin\/feedback\/(\d+)$/);
  if (fbIdMatch) {
    const fid = Number(fbIdMatch[1]);
    if (method === 'PATCH') {
      let body;
      try { body = await readJsonBody(req, 16384); } catch (_) {
        sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
        return true;
      }
      try {
        const cur = await db.query('SELECT feedback_id FROM contact_feedback WHERE feedback_id = :fid', { fid });
        if (!cur.rows.length) {
          sendJson(res, 404, { ok: false, message: 'Inquiry not found.' });
          return true;
        }
        const sets = [];
        const binds = { fid };
        let explicitStatus = false;

        if (body.status !== undefined) {
          const st = String(body.status || '').trim().toUpperCase();
          if (!VALID_FB_STATUS.includes(st)) {
            sendJson(res, 400, { ok: false, message: 'Invalid status value.' });
            return true;
          }
          sets.push('status = :status');
          binds.status = st;
          explicitStatus = true;
        }
        if (body.is_starred !== undefined) {
          sets.push('is_starred = :isStarred');
          binds.isStarred = Number(body.is_starred) === 1 ? 1 : 0;
        }
        if (body.category_tag !== undefined) {
          const tag = String(body.category_tag || '').trim().toUpperCase();
          if (!VALID_FB_TOPICS.includes(tag)) {
            sendJson(res, 400, { ok: false, message: 'Invalid topic tag.' });
            return true;
          }
          sets.push('category_tag = :categoryTag');
          binds.categoryTag = tag;
        }
        if (body.internal_note !== undefined) {
          const note = String(body.internal_note || '').trim().slice(0, 600);
          sets.push('internal_note = :internalNote');
          binds.internalNote = note || null;
        }
        if (body.reply_text !== undefined) {
          const reply = String(body.reply_text || '').trim().slice(0, 2000);
          if (reply) {
            sets.push('reply_text = :replyText', 'replied_by = :repliedBy', 'replied_at = CURRENT_TIMESTAMP');
            binds.replyText = reply;
            binds.repliedBy = (session?.admin?.fullName || 'Sketchify Studio').slice(0, 120);
            if (!explicitStatus) {
              sets.push("status = 'REPLIED'");
            }
          } else {
            sets.push('reply_text = NULL', 'replied_by = NULL', 'replied_at = NULL');
          }
        }

        if (!sets.length) {
          sendJson(res, 400, { ok: false, message: 'No updates provided.' });
          return true;
        }

        await db.query(
          `UPDATE contact_feedback SET ${sets.join(', ')} WHERE feedback_id = :fid`,
          binds,
          { autoCommit: true }
        );
        const payload = await fetchAdminFeedbackPayload();
        sendJson(res, 200, { ok: true, feedback_id: fid, ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to update feedback.' });
      }
      return true;
    }

    if (method === 'DELETE') {
      try {
        const del = await db.query('DELETE FROM contact_feedback WHERE feedback_id = :fid', { fid }, { autoCommit: true });
        if (!del.rowsAffected) {
          sendJson(res, 404, { ok: false, message: 'Inquiry not found.' });
          return true;
        }
        const payload = await fetchAdminFeedbackPayload();
        sendJson(res, 200, { ok: true, deleted_id: fid, ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to delete inquiry.' });
      }
      return true;
    }
  }

  // 6. Admin Starter Bundles CRUD (/api/admin/bundles)
  if (pathname === '/api/admin/bundles') {
    if (method === 'GET') {
      try {
        const payload = await fetchBundlesPayload();
        sendJson(res, 200, { ok: true, ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to load starter bundles.' });
      }
      return true;
    }

    if (method === 'POST') {
      let body;
      try { body = await readJsonBody(req, 16384); } catch (_) {
        sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
        return true;
      }
      const title = String(body.title || '').trim().slice(0, 160);
      const tierLabel = String(body.tier_label || '').trim().slice(0, 80);
      const description = String(body.description || '').trim().slice(0, 400) || null;
      const targetBudget = Number(body.target_budget);
      const rawSlug = body.slug !== undefined ? String(body.slug).trim() : '';
      let slug = slugify(rawSlug || title).slice(0, 80);
      const productIds = Array.isArray(body.product_ids)
        ? [...new Set(body.product_ids.map((n) => Number(n)).filter((n) => Number.isInteger(n) && n > 0))]
        : [];

      if (!title || !tierLabel || !Number.isFinite(targetBudget) || targetBudget < 0 || !slug) {
        sendJson(res, 400, { ok: false, message: 'Title, tier label, and a valid target budget are required.' });
        return true;
      }

      const conn = await db.getConnection();
      let newBid = null;
      try {
        const dup = await conn.execute('SELECT bundle_id FROM starter_bundles WHERE LOWER(slug) = :slug', { slug });
        if (dup.rows.length) {
          if (rawSlug) {
            sendJson(res, 409, { ok: false, message: 'That bundle slug is already in use.' });
            return true;
          }
          slug = `${slug.slice(0, 74)}-${Date.now().toString().slice(-4)}`;
        }

        const ins = await conn.execute(
          `INSERT INTO starter_bundles (slug, tier_label, title, description, target_budget)
           VALUES (:slug, :tierLabel, :title, :description, :targetBudget)
           RETURNING bundle_id INTO :bid`,
          {
            slug,
            tierLabel,
            title,
            description,
            targetBudget,
            bid: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
          }
        );
        newBid = ins.outBinds.bid[0];

        for (let i = 0; i < productIds.length; i += 1) {
          await conn.execute(
            `INSERT INTO starter_bundle_items (bundle_id, product_id, sort_order)
             VALUES (:bid, :pid, :ord)`,
            { bid: newBid, pid: productIds[i], ord: i + 1 }
          );
        }
        await conn.commit();
      } catch (err) {
        try { await conn.rollback(); } catch (_) {}
        if (err && (err.errorNum === 1 || String(err.message).includes('ORA-00001'))) {
          sendJson(res, 409, { ok: false, message: 'A bundle with that slug already exists.' });
          return true;
        }
        sendJson(res, 500, { ok: false, message: 'Failed to create starter bundle.' });
        return true;
      } finally {
        await conn.close();
      }

      try {
        const payload = await fetchBundlesPayload();
        sendJson(res, 201, { ok: true, bundle_id: newBid, ...payload });
      } catch (_) {
        sendJson(res, 201, { ok: true, bundle_id: newBid });
      }
      return true;
    }
  }

  const bundleItemMatch = pathname.match(/^\/api\/admin\/bundles\/(\d+)\/items\/(\d+)$/);
  if (method === 'DELETE' && bundleItemMatch) {
    const bid = Number(bundleItemMatch[1]);
    const pid = Number(bundleItemMatch[2]);
    try {
      await db.query(
        'DELETE FROM starter_bundle_items WHERE bundle_id = :bid AND product_id = :pid',
        { bid, pid },
        { autoCommit: true }
      );
      const payload = await fetchBundlesPayload();
      sendJson(res, 200, { ok: true, ...payload });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: 'Failed to remove piece from bundle.' });
    }
    return true;
  }

  const bundleIdMatch = pathname.match(/^\/api\/admin\/bundles\/(\d+)$/);
  if (bundleIdMatch) {
    const bid = Number(bundleIdMatch[1]);
    if (method === 'PUT') {
      let body;
      try { body = await readJsonBody(req, 16384); } catch (_) {
        sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
        return true;
      }
      const title = String(body.title || '').trim().slice(0, 160);
      const tierLabel = String(body.tier_label || '').trim().slice(0, 80);
      const description = String(body.description || '').trim().slice(0, 400) || null;
      const targetBudget = Number(body.target_budget);
      const slug = slugify(body.slug || title).slice(0, 80);
      const hasItems = Array.isArray(body.product_ids);
      const productIds = hasItems
        ? [...new Set(body.product_ids.map((n) => Number(n)).filter((n) => Number.isInteger(n) && n > 0))]
        : [];

      if (!title || !tierLabel || !Number.isFinite(targetBudget) || targetBudget < 0 || !slug) {
        sendJson(res, 400, { ok: false, message: 'Title, tier label, and valid target budget are required.' });
        return true;
      }

      const conn = await db.getConnection();
      try {
        await conn.execute(
          `UPDATE starter_bundles
           SET slug = :slug,
               tier_label = :tierLabel,
               title = :title,
               description = :description,
               target_budget = :targetBudget
           WHERE bundle_id = :bid`,
          { bid, slug, tierLabel, title, description, targetBudget }
        );
        if (hasItems) {
          await conn.execute('DELETE FROM starter_bundle_items WHERE bundle_id = :bid', { bid });
          for (let i = 0; i < productIds.length; i += 1) {
            await conn.execute(
              `INSERT INTO starter_bundle_items (bundle_id, product_id, sort_order)
               VALUES (:bid, :pid, :ord)`,
              { bid, pid: productIds[i], ord: i + 1 }
            );
          }
        }
        await conn.commit();
      } catch (err) {
        try { await conn.rollback(); } catch (_) {}
        if (err && (err.errorNum === 1 || String(err.message).includes('ORA-00001'))) {
          sendJson(res, 409, { ok: false, message: 'That bundle slug is already in use.' });
          return true;
        }
        sendJson(res, 500, { ok: false, message: 'Failed to update starter bundle.' });
        return true;
      } finally {
        await conn.close();
      }

      const payload = await fetchBundlesPayload();
      sendJson(res, 200, { ok: true, ...payload });
      return true;
    }

    if (method === 'DELETE') {
      try {
        const del = await db.query('DELETE FROM starter_bundles WHERE bundle_id = :bid', { bid }, { autoCommit: true });
        const payload = await fetchBundlesPayload();
        sendJson(res, 200, { ok: true, deleted: del.rowsAffected || 0, ...payload });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: 'Failed to delete starter bundle.' });
      }
      return true;
    }
  }

  return false;
}

module.exports = { handleAdminApi };
