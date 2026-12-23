'use strict';

const fs = require('fs');
const path = require('path');

const COLLECTION_HTML_PATH = path.resolve(
  __dirname,
  '..',
  'src',
  'main',
  'webapp',
  'collection.html'
);

const CATEGORY_META = {
  sketching: { label: 'Pencils & Sketching', group: 'Art & Stationery' },
  painting: { label: 'Painting', group: 'Art & Stationery' },
  pens: { label: 'Pens & Markers', group: 'Art & Stationery' },
  notebooks: { label: 'Notebooks & Journals', group: 'Art & Stationery' },
  'art-paper': { label: 'Sketchbooks & Paper', group: 'Art & Stationery' },
  'notes-cards': { label: 'Memos & Cards', group: 'Art & Stationery' },
  kits: { label: 'Studio Kits', group: 'Art & Stationery' },
  'craft-tools': { label: 'Craft Tools', group: 'Desk & Lifestyle' },
  'desk-storage': { label: 'Desk & Storage', group: 'Desk & Lifestyle' },
  cameras: { label: 'Cameras & Tech', group: 'Desk & Lifestyle' },
  bags: { label: 'Bags & Pouches', group: 'Desk & Lifestyle' },
  'cups-decor': { label: 'Cups & Bottles', group: 'Desk & Lifestyle' },
  'plush-gifts': { label: 'Plush & Decor', group: 'Desk & Lifestyle' },
  others: { label: 'Other Finds', group: 'Desk & Lifestyle' },
};

function decodeHtmlEntities(str) {
  if (!str) return '';
  return str
    .replace(/&amp;/g, '&')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&rsquo;/g, '’')
    .replace(/&lsquo;/g, '‘')
    .replace(/&ldquo;/g, '“')
    .replace(/&rdquo;/g, '”')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

let cachedCatalogue = null;
let cachedMtimeMs = 0;

function loadLiveCatalogue() {
  try {
    const stat = fs.statSync(COLLECTION_HTML_PATH);
    if (cachedCatalogue && stat.mtimeMs === cachedMtimeMs) {
      return cachedCatalogue;
    }

    const html = fs.readFileSync(COLLECTION_HTML_PATH, 'utf8');
    const articleRegex = /<article\s+class="product-card"([^>]*)>([\s\S]*?)<\/article>/g;
    const attrRegex = /data-([a-z-]+)="([^"]*)"/g;

    const products = [];
    const catStats = {};
    const levelCounts = { beginner: 0, intermediate: 0, advanced: 0 };

    Object.keys(CATEGORY_META).forEach((slug) => {
      catStats[slug] = {
        slug,
        label: CATEGORY_META[slug].label,
        group: CATEGORY_META[slug].group,
        count: 0,
        totalPrice: 0,
      };
    });

    let match;
    while ((match = articleRegex.exec(html)) !== null) {
      const attrsRaw = match[1];
      const inner = match[2];
      const attrs = {};
      let a;
      while ((a = attrRegex.exec(attrsRaw)) !== null) {
        attrs[a[1]] = a[2];
      }

      const titleMatch = inner.match(/<h3>\s*<a[^>]*>([\s\S]*?)<\/a>\s*<\/h3>/i);
      const badgeMatch = inner.match(/<span\s+class="badge">([\s\S]*?)<\/span>/i);

      const slug = attrs.category || 'others';
      const price = Number(attrs.price) || 0;
      const rating = Number(attrs.rating) || 4.8;
      const inStock = attrs.stock !== 'false';
      const level = attrs.level || 'beginner';
      const title = decodeHtmlEntities(titleMatch ? titleMatch[1].trim() : 'Untitled Piece');
      const badge = badgeMatch ? decodeHtmlEntities(badgeMatch[1].trim()) : null;

      if (!catStats[slug]) {
        catStats[slug] = {
          slug,
          label: slug,
          group: 'Catalogue',
          count: 0,
          totalPrice: 0,
        };
      }
      catStats[slug].count += 1;
      catStats[slug].totalPrice += price;

      if (levelCounts[level] !== undefined) {
        levelCounts[level] += 1;
      }

      products.push({
        id: Number(attrs.index) || products.length + 1,
        title,
        category: slug,
        categoryLabel: catStats[slug].label,
        price,
        level,
        rating,
        inStock,
        badge,
      });
    }

    const totalProducts = products.length;
    const inStockCount = products.filter((p) => p.inStock).length;
    const prices = products.map((p) => p.price).filter((p) => p > 0);
    const minPrice = prices.length ? Math.min(...prices) : 0;
    const maxPrice = prices.length ? Math.max(...prices) : 0;
    const avgPrice = prices.length
      ? Math.round(prices.reduce((s, v) => s + v, 0) / prices.length)
      : 0;

    const categories = Object.values(catStats)
      .map((c) => ({
        slug: c.slug,
        label: c.label,
        group: c.group,
        count: c.count,
        avgPrice: c.count ? Math.round(c.totalPrice / c.count) : 0,
        sharePct: totalProducts ? Number(((c.count / totalProducts) * 100).toFixed(1)) : 0,
      }))
      .sort((a, b) => b.count - a.count);

    cachedMtimeMs = stat.mtimeMs;
    cachedCatalogue = {
      totalProducts,
      inStockCount,
      outOfStockCount: totalProducts - inStockCount,
      totalCategories: categories.length,
      starterBundlesCount: 3,
      priceRange: { min: minPrice, max: maxPrice, avg: avgPrice },
      levelCounts,
      categories,
      products,
    };
    return cachedCatalogue;
  } catch (_) {
    return {
      totalProducts: 360,
      inStockCount: 356,
      outOfStockCount: 4,
      totalCategories: 14,
      starterBundlesCount: 3,
      priceRange: { min: 120, max: 32500, avg: 860 },
      levelCounts: { beginner: 254, intermediate: 82, advanced: 24 },
      categories: [],
      products: [],
    };
  }
}

function pickProduct(products, fallbackTitle, fallbackCat, fallbackPrice) {
  const found = products.find(
    (p) => p.title.toLowerCase().includes(fallbackTitle.toLowerCase())
  );
  if (found) return found;
  return {
    id: 0,
    title: fallbackTitle,
    categoryLabel: fallbackCat,
    price: fallbackPrice,
  };
}

function buildOverviewPayload() {
  const cat = loadLiveCatalogue();
  const prods = cat.products;

  // Pick real products from collection.html for low-stock & top-sellers
  const lowStockSeeds = [
    { q: 'Castle Arts Harmonious Colour Pencils', stockLeft: 2, threshold: 5 },
    { q: 'Lamy Safari Fountain Pen', stockLeft: 3, threshold: 6 },
    { q: 'MTN 94 Matte Spray Paints', stockLeft: 3, threshold: 6 },
    { q: 'Stojo Collapsible Silicone Travel Cup', stockLeft: 4, threshold: 8 },
    { q: 'Tabletop Easel, Canvas, Acrylics', stockLeft: 4, threshold: 6 },
    { q: 'Mont Marte Signature Acrylics', stockLeft: 5, threshold: 8 },
  ];

  const lowStock = lowStockSeeds.map((seed) => {
    const p = pickProduct(prods, seed.q, 'Art & Stationery', 1250);
    return {
      id: p.id,
      title: p.title,
      categoryLabel: p.categoryLabel,
      price: p.price,
      stockLeft: seed.stockLeft,
      severity: seed.stockLeft <= 3 ? 'critical' : 'low',
    };
  });

  const topSellerSeeds = [
    { q: 'Gingham Bear Tote & Pouch Trio', sold: 34 },
    { q: 'Faber-Castell Sketch & Drawing Studio Bundle', sold: 29 },
    { q: 'Sculpted Blue-Flower Ceramic Mug', sold: 27 },
    { q: 'Mont Marte Signature Acrylics', sold: 24 },
    { q: 'Pressed Real Flowers Craft Grid Box', sold: 22 },
  ];

  const topSellers = topSellerSeeds.map((seed) => {
    const p = pickProduct(prods, seed.q, 'Studio Picks', 950);
    return {
      id: p.id,
      title: p.title,
      categoryLabel: p.categoryLabel,
      unitPrice: p.price,
      unitsSold: seed.sold,
      revenueBdt: p.price * seed.sold,
    };
  });

  const recentOrders = [
    {
      orderRef: 'SK-2612-094',
      customer: 'Anika Rahman',
      email: 'anika@sketchify.local',
      phone: '01711-482910',
      zone: 'Inside Dhaka',
      area: 'Dhanmondi 9/A, Dhaka',
      parcelType: 'Gift',
      note: 'Ribbon wrap please — birthday note: “For quiet Sunday sketches.”',
      paymentMethod: 'bKash / Nagad',
      status: 'PROCESSING',
      placedAt: 'Today, 06:42 PM',
      deliveryFee: 0,
      items: [
        { title: 'Castle Arts Harmonious Colour Pencils — Set of 72', qty: 1, price: 1850 },
        { title: 'Sky-Swirl Matte Porcelain Tea Cup', qty: 1, price: 520 },
      ],
    },
    {
      orderRef: 'SK-2612-093',
      customer: 'Tanvir Alam',
      email: 'tanvir.alam@ studio-mail.com'.replace(' ', ''),
      phone: '01819-330412',
      zone: 'Inside Dhaka',
      area: 'Uttara Sector 7, Dhaka',
      parcelType: 'Personal',
      note: 'Call before doorstep delivery.',
      paymentMethod: 'Cash on Delivery',
      status: 'PROCESSING',
      placedAt: 'Today, 04:15 PM',
      deliveryFee: 70,
      items: [
        { title: 'Mont Marte Signature Acrylics — 36 ml Set', qty: 1, price: 1350 },
      ],
    },
    {
      orderRef: 'SK-2612-092',
      customer: 'Nusrat Jahan',
      email: 'nusrat.j@outlook.com',
      phone: '01675-882104',
      zone: 'Outside Dhaka',
      area: 'Agrabad C/A, Chattogram',
      parcelType: 'Gift',
      note: 'Kraft paper wrap + wax seal, hide price tag on slip.',
      paymentMethod: 'bKash / Nagad',
      status: 'ON_THE_WAY',
      placedAt: 'Yesterday, 08:20 PM',
      deliveryFee: 0,
      items: [
        { title: 'Gingham Bear Tote & Pouch Trio', qty: 1, price: 1450 },
        { title: 'Pressed Dried Botanicals Organiser Box', qty: 1, price: 720 },
      ],
    },
    {
      orderRef: 'SK-2612-091',
      customer: 'Farhan Kabir',
      email: 'fkabir.arch@gmail.com',
      phone: '01912-605739',
      zone: 'Inside Dhaka',
      area: 'Banani Road 11, Dhaka',
      parcelType: 'Personal',
      note: 'Leave at studio reception desk.',
      paymentMethod: 'Card',
      status: 'ON_THE_WAY',
      placedAt: 'Yesterday, 02:50 PM',
      deliveryFee: 0,
      items: [
        { title: 'Lamy Safari Fountain Pen', qty: 1, price: 2650 },
        { title: 'Stojo Collapsible Silicone Travel Cup', qty: 1, price: 780 },
      ],
    },
    {
      orderRef: 'SK-2612-090',
      customer: 'Maliha Tasnim',
      email: 'maliha.tasnim@gmail.com',
      phone: '01754-910283',
      zone: 'Outside Dhaka',
      area: 'Zindabazar, Sylhet',
      parcelType: 'Personal',
      note: 'Pack paint bottles upright with extra bubble sleeve.',
      paymentMethod: 'bKash / Nagad',
      status: 'DELIVERED',
      placedAt: '21 Dec, 07:10 PM',
      deliveryFee: 130,
      items: [
        { title: 'Viswin Fluid Acrylic Pouring Paints — Set of 4', qty: 1, price: 980 },
        { title: 'Gamma Studio Heavy-Body Acrylics — Set of 3', qty: 1, price: 690 },
      ],
    },
    {
      orderRef: 'SK-2612-089',
      customer: 'Sadia Afrin',
      email: 'sadia.journal@gmail.com',
      phone: '01521-409182',
      zone: 'Inside Dhaka',
      area: 'Gulshan 2, Dhaka',
      parcelType: 'Gift',
      note: 'Include handwritten thank-you card.',
      paymentMethod: 'Card',
      status: 'DELIVERED',
      placedAt: '21 Dec, 11:35 AM',
      deliveryFee: 0,
      items: [
        { title: 'Faber-Castell Sketch & Drawing Studio Bundle', qty: 1, price: 1950 },
        { title: 'Dried Flower Wish Bottle with Cork', qty: 2, price: 380 },
      ],
    },
    {
      orderRef: 'SK-2612-088',
      customer: 'Rafiul Islam',
      email: 'rafiul.sketch@yahoo.com',
      phone: '01716-772391',
      zone: 'Inside Dhaka',
      area: 'Mirpur DOHS, Dhaka',
      parcelType: 'Personal',
      note: '',
      paymentMethod: 'Cash on Delivery',
      status: 'DELIVERED',
      placedAt: '20 Dec, 05:05 PM',
      deliveryFee: 0,
      items: [
        { title: 'MTN 94 Matte Spray Paints — Trio', qty: 1, price: 1450 },
        { title: 'Frosted Daisy Pocket Bottle with Strap', qty: 1, price: 420 },
      ],
    },
    {
      orderRef: 'SK-2612-087',
      customer: 'Meherab Hossain',
      email: 'meherab.h@gmail.com',
      phone: '01841-552019',
      zone: 'Outside Dhaka',
      area: 'Shaheb Bazar, Rajshahi',
      parcelType: 'Personal',
      note: 'Customer requested cancellation before dispatch.',
      paymentMethod: 'Cash on Delivery',
      status: 'CANCELLED',
      placedAt: '19 Dec, 09:18 PM',
      deliveryFee: 130,
      items: [
        { title: 'Starry Night 1000-Piece Art Puzzle', qty: 1, price: 1150 },
      ],
    },
  ].map((ord) => {
    const subtotal = ord.items.reduce((sum, it) => sum + it.price * it.qty, 0);
    return {
      ...ord,
      itemCount: ord.items.reduce((sum, it) => sum + it.qty, 0),
      subtotalBdt: subtotal,
      totalBdt: subtotal + ord.deliveryFee,
    };
  });

  const ranges = {
    '7d': {
      label: 'Last 7 days',
      ordersPlaced: 24,
      ordersSub: '9 processing · 6 on the way · 9 delivered',
      revenueBdt: 41850,
      avgOrderBdt: 1744,
      growthText: '+16.4% vs prior 7 days',
      usersTotal: 418,
      usersNew: 11,
      usersSub: '+11 new signups this week',
      fulfilment: { processing: 9, onTheWay: 6, delivered: 8, cancelled: 1 },
      chart: [
        { label: 'Thu', orders: 2, revenue: 3420 },
        { label: 'Fri', orders: 4, revenue: 7180 },
        { label: 'Sat', orders: 5, revenue: 8950 },
        { label: 'Sun', orders: 3, revenue: 5120 },
        { label: 'Mon', orders: 3, revenue: 4980 },
        { label: 'Tue', orders: 4, revenue: 6840 },
        { label: 'Wed', orders: 3, revenue: 5360 },
      ],
    },
    '30d': {
      label: 'Last 30 days',
      ordersPlaced: 72,
      ordersSub: '14 processing · 11 on the way · 45 delivered',
      revenueBdt: 124680,
      avgOrderBdt: 1732,
      growthText: '+14.8% vs previous 30 days',
      usersTotal: 418,
      usersNew: 34,
      usersSub: '+34 new accounts · 196 subscribers',
      fulfilment: { processing: 14, onTheWay: 11, delivered: 45, cancelled: 2 },
      chart: [
        { label: 'W1', orders: 14, revenue: 23800 },
        { label: 'W2', orders: 17, revenue: 29450 },
        { label: 'W3', orders: 19, revenue: 33120 },
        { label: 'W4', orders: 22, revenue: 38310 },
      ],
    },
    all: {
      label: 'All time',
      ordersPlaced: 168,
      ordersSub: '14 processing · 11 on the way · 138 delivered',
      revenueBdt: 286450,
      avgOrderBdt: 1705,
      growthText: '97.0% fulfilment completion',
      usersTotal: 418,
      usersNew: 418,
      usersSub: '414 customers · 3 staff · 1 admin',
      fulfilment: { processing: 14, onTheWay: 11, delivered: 138, cancelled: 5 },
      chart: [
        { label: 'Jul', orders: 18, revenue: 29400 },
        { label: 'Aug', orders: 22, revenue: 36800 },
        { label: 'Sep', orders: 25, revenue: 42150 },
        { label: 'Oct', orders: 29, revenue: 49820 },
        { label: 'Nov', orders: 34, revenue: 59100 },
        { label: 'Dec', orders: 40, revenue: 69180 },
      ],
    },
  };

  const recentCustomers = [
    { name: 'Anika Rahman', email: 'anika@sketchify.local', level: 'Beginner', interests: 'Sketching, Watercolour', joined: '2 hours ago' },
    { name: 'Farhan Kabir', email: 'fkabir.arch@gmail.com', level: 'Advanced', interests: 'Pens, Drafting', joined: 'Yesterday' },
    { name: 'Nusrat Jahan', email: 'nusrat.j@outlook.com', level: 'Intermediate', interests: 'Studio Kits, Journaling', joined: '2 days ago' },
    { name: 'Sadia Afrin', email: 'sadia.journal@gmail.com', level: 'Beginner', interests: 'Notebooks, Washi', joined: '3 days ago' },
  ];

  return {
    generatedAt: new Date().toISOString(),
    catalogue: {
      totalProducts: cat.totalProducts,
      inStockCount: cat.inStockCount,
      outOfStockCount: cat.outOfStockCount,
      totalCategories: cat.totalCategories,
      starterBundlesCount: cat.starterBundlesCount,
      priceRange: cat.priceRange,
      levelCounts: cat.levelCounts,
      categories: cat.categories,
      products: cat.products,
    },
    pulse: {
      inStockRatePct: cat.totalProducts
        ? Number(((cat.inStockCount / cat.totalProducts) * 100).toFixed(1))
        : 100,
      lowStockCount: lowStock.length,
      giftParcelPct: 26,
      pendingModerationCount: 5,
      openFeedbackCount: 3,
    },
    channels: {
      payments: [
        { method: 'bKash / Nagad', sharePct: 48, count: 81 },
        { method: 'Cash on Delivery', sharePct: 36, count: 60 },
        { method: 'Card', sharePct: 16, count: 27 },
      ],
      zones: [
        { zone: 'Inside Dhaka', sharePct: 68, note: '1–2 days · Tk. 70 (Free ≥ Tk. 1,600)' },
        { zone: 'Outside Dhaka', sharePct: 32, note: '3–5 days · Tk. 130' },
      ],
    },
    ranges,
    recentOrders,
    lowStock,
    topSellers,
    recentCustomers,
  };
}

module.exports = {
  buildOverviewPayload,
};
