<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Studio Overview — Sketchify Admin</title>
  <link rel="icon" type="image/png" href="/assets/img/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;1,400&amp;family=Source+Sans+3:wght@400;500;600;700&amp;display=swap"
    rel="stylesheet">
  <link rel="stylesheet" href="/assets/css/admin.css">
  <link rel="stylesheet" href="/assets/css/dashboard.css">
  <script src="/assets/js/admin-portal.js" defer></script>
</head>

<body class="admin-body dash-page" data-view="portal">
  <div class="dash-backdrop" data-sidebar-backdrop hidden></div>

  <div class="dash-layout">
    <!-- ==================== LEFT SIDEBAR ==================== -->
    <aside class="dash-sidebar" data-sidebar aria-label="Admin navigation">
      <div class="sb-brand">
        <button type="button" class="sb-close" data-sidebar-close aria-label="Close navigation">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.6"
              stroke-linecap="round" />
          </svg>
        </button>
        <a href="/portal" class="sb-logo-link" aria-label="Sketchify Admin Overview">
          <img class="sb-logo" src="/assets/img/logo.png" alt="Sketchify" width="164" height="68">
        </a>
        <span class="sb-tag">Admin</span>
      </div>

      <nav class="sb-nav">
        <div class="sb-group">
          <p class="sb-group-title">Studio</p>
          <button type="button" class="sb-link is-active" data-nav="overview">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" fill="none" stroke="currentColor"
                stroke-width="1.6" />
              <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" fill="none" stroke="currentColor"
                stroke-width="1.6" />
              <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" fill="none" stroke="currentColor"
                stroke-width="1.6" />
              <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" fill="none" stroke="currentColor"
                stroke-width="1.6" />
            </svg>
            <span>Overview</span>
          </button>
        </div>

        <div class="sb-group">
          <p class="sb-group-title">Catalogue</p>
          <button type="button" class="sb-link" data-nav="products">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3L3.5 7.5 12 12l8.5-4.5L12 3z" fill="none" stroke="currentColor" stroke-width="1.6"
                stroke-linejoin="round" />
              <path d="M3.5 7.5v9L12 21l8.5-4.5v-9M12 12v9" fill="none" stroke="currentColor" stroke-width="1.6"
                stroke-linejoin="round" />
            </svg>
            <span>Products &amp; Stock</span>
            <span class="sb-badge" data-sb-products>0</span>
          </button>
          <button type="button" class="sb-link" data-nav="bundles">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="6.5" width="17" height="13" rx="2" fill="none" stroke="currentColor"
                stroke-width="1.6" />
              <path d="M8.5 6.5V5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5" fill="none" stroke="currentColor"
                stroke-width="1.6" />
            </svg>
            <span>Starter Bundles</span>
            <span class="sb-badge" data-sb-bundles>0</span>
          </button>
        </div>

        <div class="sb-group">
          <p class="sb-group-title">Commerce</p>
          <button type="button" class="sb-link" data-nav="orders">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 4.5h12l1.5 4v11a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-11L6 4.5z" fill="none" stroke="currentColor"
                stroke-width="1.6" stroke-linejoin="round" />
              <path d="M4.5 8.5h15M9.5 12.5h5" fill="none" stroke="currentColor" stroke-width="1.6"
                stroke-linecap="round" />
            </svg>
            <span>Orders &amp; Dispatch</span>
            <span class="sb-badge is-accent" data-sb-orders>0</span>
          </button>
          <button type="button" class="sb-link" data-nav="customers">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="9.5" cy="8.5" r="3.2" fill="none" stroke="currentColor" stroke-width="1.6" />
              <path d="M3.5 19.5c1.2-3.2 3.3-4.8 6-4.8s4.8 1.6 6 4.8" fill="none" stroke="currentColor"
                stroke-width="1.6" stroke-linecap="round" />
              <path d="M16 6.2a2.8 2.8 0 0 1 0 5.2M17.5 15.2c1.4.6 2.5 1.9 3 4.3" fill="none" stroke="currentColor"
                stroke-width="1.6" stroke-linecap="round" />
            </svg>
            <span>Customers</span>
            <span class="sb-badge" data-sb-users>0</span>
          </button>
          <button type="button" class="sb-link" data-nav="coupons">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M4 8.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 3v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-3v-2z"
                fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
            </svg>
            <span>Coupons &amp; Promos</span>
            <span class="sb-badge" data-sb-coupons>0</span>
          </button>
        </div>

        <div class="sb-group">
          <p class="sb-group-title">Editorial &amp; Desk</p>
          <button type="button" class="sb-link" data-nav="journal">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M6 4h11a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 17 20H6.5A1.5 1.5 0 0 1 5 18.5v-13A1.5 1.5 0 0 1 6.5 4z"
                fill="none" stroke="currentColor" stroke-width="1.6" />
              <path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4.5" fill="none" stroke="currentColor" stroke-width="1.6"
                stroke-linecap="round" />
            </svg>
            <span>Journal &amp; Guides</span>
            <span class="sb-badge" data-sb-journal>0</span>
          </button>
          <button type="button" class="sb-link" data-nav="reviews">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3.8l2.4 5 5.5.8-4 3.9.9 5.5-4.8-2.6-4.8 2.6.9-5.5-4-3.9 5.5-.8L12 3.8z" fill="none"
                stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
            </svg>
            <span>Reviews &amp; Q&amp;A</span>
            <span class="sb-badge" data-sb-reviews>0</span>
          </button>
          <button type="button" class="sb-link" data-nav="feedback">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4.5 6.5h15v10a1 1 0 0 1-1 1H8l-3.5 3v-14z" fill="none" stroke="currentColor" stroke-width="1.6"
                stroke-linejoin="round" />
            </svg>
            <span>Feedback Inbox</span>
            <span class="sb-badge" data-sb-feedback>0</span>
          </button>
        </div>
      </nav>

      <div class="sb-footer">
        <div class="sb-admin-card">
          <span class="sb-avatar" data-admin-initial>S</span>
          <div class="sb-admin-meta">
            <strong data-admin-name>Sketchify Admin</strong>
            <span data-admin-email>admin@sketchify.local</span>
          </div>
        </div>
        <button type="button" class="sb-signout" data-logout-btn>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M10 4.5H6a1.5 1.5 0 0 0-1.5 1.5v12A1.5 1.5 0 0 0 6 19.5h4M15 16l4.5-4L15 8M9.5 12h10" fill="none"
              stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Sign out</span>
        </button>
      </div>
    </aside>

    <!-- ==================== MAIN CONTENT ==================== -->
    <div class="dash-workspace">
      <main class="dash-content">
        <div class="dash-meta-row">
          <div class="topbar-left">
            <button type="button" class="menu-btn" data-sidebar-open aria-label="Open navigation">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h11" fill="none" stroke="currentColor" stroke-width="1.7"
                  stroke-linecap="round" />
              </svg>
            </button>
            <p class="topbar-date" data-today-date>Studio Desk</p>
          </div>

          <div class="range-tabs" role="group" aria-label="Reporting timeframe" data-range-group>
            <button type="button" class="range-btn" data-range="7d">7 days</button>
            <button type="button" class="range-btn is-active" data-range="30d">30 days</button>
            <button type="button" class="range-btn" data-range="all">All time</button>
          </div>

          <button type="button" class="prod-primary-btn" data-open-add-product hidden>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
            <span>Add New Product</span>
          </button>

          <button type="button" class="prod-primary-btn" data-open-add-bundle hidden>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
            <span>New Starter Bundle</span>
          </button>

          <button type="button" class="pill-btn ord-top-refresh" data-refresh-orders hidden>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 12a8 8 0 1 1-2.34-5.66L20 8.5M20 4v4.5h-4.5" fill="none" stroke="currentColor"
                stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span>Refresh Desk</span>
          </button>

          <button type="button" class="prod-primary-btn" data-open-add-customer hidden>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
            <span>Add Member</span>
          </button>

          <button type="button" class="prod-primary-btn" data-open-add-coupon hidden>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
            <span>Create Promo</span>
          </button>

          <button type="button" class="prod-primary-btn" data-open-add-journal hidden>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
            <span>New Article</span>
          </button>

          <button type="button" class="prod-primary-btn" data-open-add-faq hidden>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
            <span>Add Studio FAQ</span>
          </button>

          <button type="button" class="prod-primary-btn" data-open-add-feedback hidden>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
            <span>Log Inquiry</span>
          </button>
        </div>

        <!-- ==================== MAIN OVERVIEW PANEL ==================== -->
        <div class="overview-stack" data-view-panel="overview">
          <!-- 1. Primary KPI Cards -->
          <section class="kpi-grid" aria-label="Core studio metrics">
            <article class="dash-card kpi-card">
              <div class="kpi-head">
                <span class="kpi-label">Total Products</span>
                <span class="kpi-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 3L3.5 7.5 12 12l8.5-4.5L12 3zM3.5 7.5v9L12 21l8.5-4.5v-9M12 12v9" fill="none"
                      stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
                  </svg>
                </span>
              </div>
              <strong class="kpi-value" data-kpi-products>0</strong>
              <p class="kpi-sub" data-kpi-products-sub>Connecting to Oracle…</p>
            </article>

            <article class="dash-card kpi-card">
              <div class="kpi-head">
                <span class="kpi-label">Orders Placed</span>
                <span class="kpi-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 4.5h12l1.5 4v11a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-11L6 4.5zM4.5 8.5h15" fill="none"
                      stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
                  </svg>
                </span>
              </div>
              <strong class="kpi-value" data-kpi-orders>0</strong>
              <p class="kpi-sub" data-kpi-orders-sub>0 processing &middot; 0 on the way</p>
            </article>

            <article class="dash-card kpi-card">
              <div class="kpi-head">
                <span class="kpi-label">Registered Users</span>
                <span class="kpi-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="8.2" r="3.6" fill="none" stroke="currentColor" stroke-width="1.6" />
                    <path d="M4.5 19.8c1.5-3.8 4.2-5.6 7.5-5.6s6 1.8 7.5 5.6" fill="none" stroke="currentColor"
                      stroke-width="1.6" stroke-linecap="round" />
                  </svg>
                </span>
              </div>
              <strong class="kpi-value" data-kpi-users>0</strong>
              <p class="kpi-sub" data-kpi-users-sub>0 customers &middot; 0 staff</p>
            </article>

            <article class="dash-card kpi-card">
              <div class="kpi-head">
                <span class="kpi-label">Order Revenue</span>
                <span class="kpi-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 17l5.2-5.2 3.6 3.6L20 8.2M15 8.2h5v5" fill="none" stroke="currentColor"
                      stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
              </div>
              <strong class="kpi-value" data-kpi-revenue>Tk. 0</strong>
              <p class="kpi-sub" data-kpi-revenue-sub>Avg. Tk. 0</p>
            </article>
          </section>

          <!-- 2. Activity Chart & Channel Mix (equal-height cards) -->
          <section class="split-grid">
            <article class="dash-card panel-card panel-card--stretch">
              <div class="panel-head">
                <div>
                  <p class="panel-eyebrow">Sales &amp; Dispatch Rhythm</p>
                  <h2 class="panel-title">Order &amp; Revenue Activity</h2>
                </div>
                <div class="chart-readout" data-chart-readout>
                  <strong data-readout-val>Tk. 0</strong>
                  <span data-readout-sub>Last 30 days</span>
                </div>
              </div>

              <div class="bar-chart" data-bar-chart aria-label="Revenue trend chart"></div>

              <div class="pipeline-box">
                <div class="pipeline-head">
                  <span>Fulfilment Pipeline</span>
                  <span data-pipeline-total>0 orders</span>
                </div>
                <div class="pipeline-bar" data-pipeline-bar></div>
                <div class="pipeline-legend" data-pipeline-legend></div>
              </div>
            </article>

            <article class="dash-card panel-card panel-card--stretch">
              <div class="panel-head">
                <div>
                  <p class="panel-eyebrow">Checkout Split</p>
                  <h2 class="panel-title">Payments &amp; Delivery Zones</h2>
                </div>
              </div>

              <div class="mix-body mix-body--two">
                <div class="mix-section">
                  <h3 class="mix-heading">Payment methods</h3>
                  <div class="mix-list" data-payment-mix></div>
                </div>

                <div class="mix-section">
                  <h3 class="mix-heading">Delivery zones</h3>
                  <div class="mix-list" data-zone-mix></div>
                </div>
              </div>
            </article>
          </section>

          <!-- 4. Catalogue by Collection + Top Moving Pieces -->
          <section class="split-grid">
            <article class="dash-card panel-card panel-card--stretch">
              <div class="panel-head">
                <div>
                  <p class="panel-eyebrow">14 Curated Shelves</p>
                  <h2 class="panel-title">Catalogue by Collection</h2>
                </div>
              </div>
              <div class="collections-grid" data-collections-grid></div>

              <div class="catalogue-skill-bar">
                <h3 class="mix-heading">Catalogue by skill level</h3>
                <div class="skill-chips" data-skill-mix></div>
              </div>
            </article>

            <article class="dash-card panel-card panel-card--stretch">
              <div class="panel-head">
                <div>
                  <p class="panel-eyebrow">Studio Favourites</p>
                  <h2 class="panel-title">Top Moving Pieces</h2>
                </div>
              </div>
              <ul class="compact-list" data-top-sellers-list></ul>
            </article>
          </section>
        </div>

        <!-- ==================== PRODUCTS & STOCK PANEL ==================== -->
        <section class="products-stack" data-view-panel="products" hidden>
          <!-- 4-Card Inventory Summary Row (clickable quick filters) -->
          <div class="kpi-grid prod-kpi-grid" aria-label="Inventory summary filters">
            <button type="button" class="dash-card kpi-card prod-kpi-card is-selected" data-prod-kpi-filter="all">
              <div class="kpi-head">
                <span class="kpi-label">Total Pieces</span>
                <span class="kpi-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 3L3.5 7.5 12 12l8.5-4.5L12 3zM3.5 7.5v9L12 21l8.5-4.5v-9M12 12v9" fill="none"
                      stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
                  </svg>
                </span>
              </div>
              <strong class="kpi-value" data-prod-stat="total">0</strong>
              <p class="kpi-sub">All catalogued items</p>
            </button>

            <button type="button" class="dash-card kpi-card prod-kpi-card" data-prod-kpi-filter="in_stock">
              <div class="kpi-head">
                <span class="kpi-label">In Stock</span>
                <span class="kpi-icon prod-kpi-icon--sage" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="1.9"
                      stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
              </div>
              <strong class="kpi-value" data-prod-stat="inStock">0</strong>
              <p class="kpi-sub">Ready for checkout</p>
            </button>

            <button type="button" class="dash-card kpi-card prod-kpi-card" data-prod-kpi-filter="low_stock">
              <div class="kpi-head">
                <span class="kpi-label">Low Stock</span>
                <span class="kpi-icon prod-kpi-icon--amber" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 4.2L3.5 19h17L12 4.2zM12 10v4.2M12 16.8h.01" fill="none" stroke="currentColor"
                      stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
              </div>
              <strong class="kpi-value" data-prod-stat="lowStock">0</strong>
              <p class="kpi-sub">1–5 units remaining</p>
            </button>

            <button type="button" class="dash-card kpi-card prod-kpi-card" data-prod-kpi-filter="out_of_stock">
              <div class="kpi-head">
                <span class="kpi-label">Out of Stock</span>
                <span class="kpi-icon prod-kpi-icon--rose" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" stroke-width="1.6" />
                    <path d="M8.8 8.8l6.4 6.4" fill="none" stroke="currentColor" stroke-width="1.7"
                      stroke-linecap="round" />
                  </svg>
                </span>
              </div>
              <strong class="kpi-value" data-prod-stat="outOfStock">0</strong>
              <p class="kpi-sub">0 units &middot; Needs restock</p>
            </button>
          </div>

          <!-- Filter Toolbar + Spacious Table Card -->
          <div class="dash-card prod-ledger-card">
            <div class="prod-toolbar">
              <div class="prod-search-wrap">
                <svg class="prod-search-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="6.8" fill="none" stroke="currentColor" stroke-width="1.7" />
                  <path d="M16.2 16.2L20 20" fill="none" stroke="currentColor" stroke-width="1.7"
                    stroke-linecap="round" />
                </svg>
                <input type="search" class="prod-search-input" data-prod-search
                  placeholder="Search by title, slug, or #ID…" aria-label="Search products">
              </div>

              <div class="filter-pills prod-status-pills" role="group" aria-label="Filter by stock status">
                <button type="button" class="pill-btn is-active" data-prod-pill="all">All</button>
                <button type="button" class="pill-btn" data-prod-pill="in_stock">In Stock</button>
                <button type="button" class="pill-btn" data-prod-pill="low_stock">Low Stock</button>
                <button type="button" class="pill-btn" data-prod-pill="out_of_stock">Out of Stock</button>
              </div>

              <div class="prod-select-group">
                <select class="prod-select" data-prod-cat aria-label="Filter by collection">
                  <option value="all">All Collections</option>
                </select>
                <select class="prod-select" data-prod-sort aria-label="Sort products">
                  <option value="newest">Sort: Newest</option>
                  <option value="stock_asc">Stock: Low → High</option>
                  <option value="price_asc">Price: Low → High</option>
                  <option value="price_desc">Price: High → Low</option>
                  <option value="title_asc">Title: A → Z</option>
                </select>
              </div>
            </div>

            <div class="prod-table-wrap">
              <table class="prod-table">
                <thead>
                  <tr>
                    <th>Piece</th>
                    <th>Collection &amp; Level</th>
                    <th>Price</th>
                    <th>Stock Control</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody data-prod-tbody></tbody>
              </table>
            </div>

            <div class="prod-empty" data-prod-empty hidden>
              <h3>No matching pieces found</h3>
              <p>Try clearing your search or switching the stock status filter.</p>
              <button type="button" class="pill-btn is-active" data-prod-reset>Reset filters</button>
            </div>

            <div class="prod-foot">
              <span class="prod-range-label" data-prod-range-label></span>
              <div class="prod-pager" data-prod-pager aria-label="Products pagination"></div>
            </div>
          </div>
        </section>

        <!-- ==================== STARTER BUNDLES CURATION WORKBENCH ==================== -->
        <section class="wb-shell" data-view-panel="bundles" hidden>
          <!-- Left Pane: Tier Folio Rail -->
          <aside class="wb-rail" aria-label="Starter bundle tiers">
            <div class="wb-rail-head">
              <span class="wb-rail-kicker">Curated Baskets</span>
              <span class="wb-rail-meta" data-wb-rail-meta>0 tiers &middot; 0 pieces</span>
            </div>
            <div class="wb-rail-list" data-wb-rail-list></div>
            <button type="button" class="wb-draft-card" data-wb-new-draft>+ Draft a New Bundle Tier</button>
          </aside>

          <!-- Right Pane: Live Bundle Blueprint & Curation Tray -->
          <div class="dash-card wb-canvas" data-wb-canvas>
            <form id="wb-bundle-form" class="wb-form" data-wb-form novalidate>
              <div class="wb-top-bar">
                <div class="wb-top-left">
                  <span class="wb-mode-tag" data-wb-mode-tag>Tier Folio</span>
                  <span class="wb-dirty-pill" data-wb-status-pill hidden>Unsaved edits</span>
                </div>
                <div class="wb-top-actions">
                  <button type="button" class="row-act-btn row-act-btn--danger" data-wb-delete>Delete Tier</button>
                  <button type="button" class="pill-btn" data-wb-reset hidden>Reset</button>
                  <button type="submit" class="prod-primary-btn" data-wb-save>Save Changes</button>
                </div>
              </div>

              <div class="wb-blueprint">
                <div class="wb-spec-fields">
                  <input type="text" class="wb-title-input" name="title" maxlength="160"
                    placeholder="Name this starter bundle…" aria-label="Bundle title" required>

                  <div class="wb-meta-inputs">
                    <label class="drawer-field">
                      <span>Tier Label *</span>
                      <input type="text" class="drawer-input" name="tier_label" maxlength="80"
                        placeholder="Tier 01 · Under Tk. 800" required>
                    </label>
                    <label class="drawer-field">
                      <span>Target Budget (Tk.) *</span>
                      <input type="number" class="drawer-input" name="target_budget" min="0" step="1"
                        placeholder="1500" required>
                    </label>
                    <label class="drawer-field">
                      <span>URL Slug</span>
                      <input type="text" class="drawer-input" name="slug" maxlength="80" placeholder="auto-slug">
                    </label>
                  </div>

                  <label class="drawer-field">
                    <span>Curator Note</span>
                    <textarea class="drawer-input wb-note-input" name="description" rows="2" maxlength="400"
                      placeholder="Who this basket is built for and how the pieces work together."></textarea>
                  </label>
                </div>

                <div class="wb-meter-card">
                  <div>
                    <span class="wb-meter-label">Live Basket Sum</span>
                    <strong class="wb-meter-total" data-wb-sum>Tk. 0</strong>
                  </div>
                  <div class="wb-meter-track" aria-hidden="true">
                    <span class="wb-meter-fill" data-wb-meter-fill></span>
                  </div>
                  <div class="wb-meter-foot">
                    <span data-wb-budget-note>Target Tk. 0</span>
                    <button type="button" class="bnd-sync-btn" data-wb-match-target>Match target</button>
                  </div>
                  <div class="wb-stock-line" data-wb-stock-line>0 pieces</div>
                </div>
              </div>

              <p class="drawer-alert wb-alert" data-wb-alert role="alert" hidden></p>

              <div class="wb-tray">
                <div class="wb-basket-pane">
                  <div class="wb-pane-head">
                    <h3>Inside This Basket</h3>
                    <span class="wb-pane-count" data-wb-basket-count>0 pieces</span>
                  </div>
                  <ul class="wb-basket-list" data-wb-basket-list></ul>
                </div>

                <div class="wb-shelf-pane">
                  <div class="wb-pane-head">
                    <h3>Add From Studio Shelf</h3>
                    <span class="wb-pane-count" data-wb-shelf-count>360 pieces</span>
                  </div>
                  <div class="wb-shelf-filters">
                    <input type="search" class="prod-search-input wb-shelf-search" data-wb-shelf-search
                      placeholder="Search title or #ID…" aria-label="Search studio shelf">
                    <select class="prod-select wb-shelf-cat" data-wb-shelf-cat aria-label="Filter shelf by collection">
                      <option value="all">All Collections</option>
                    </select>
                  </div>
                  <div class="wb-shelf-list" data-wb-shelf-list></div>
                </div>
              </div>
            </form>
          </div>
        </section>

        <!-- ==================== ORDERS & DISPATCH DESK ==================== -->
        <section class="orders-stack" data-view-panel="orders" hidden>
          <!-- A. 5-Stage Connected Fulfilment Ribbon -->
          <div class="dash-card ord-ribbon-card" role="group" aria-label="Filter parcels by fulfilment stage">
            <button type="button" class="ord-stage-btn is-selected" data-ord-stage="ALL">
              <span class="ord-stage-label">All Parcels</span>
              <strong class="ord-stage-num" data-ord-stat="total">0</strong>
              <span class="ord-stage-sub" data-ord-stat="revenue">Tk. 0 net value</span>
            </button>

            <button type="button" class="ord-stage-btn" data-ord-stage="PROCESSING">
              <span class="ord-stage-label"><i class="pipe-dot pipe-seg--processing"></i>Processing</span>
              <strong class="ord-stage-num" data-ord-stat="processing">0</strong>
              <span class="ord-stage-sub">Awaiting wrap &amp; dispatch</span>
            </button>

            <button type="button" class="ord-stage-btn" data-ord-stage="ON_THE_WAY">
              <span class="ord-stage-label"><i class="pipe-dot pipe-seg--way"></i>On the Way</span>
              <strong class="ord-stage-num" data-ord-stat="onTheWay">0</strong>
              <span class="ord-stage-sub">With courier</span>
            </button>

            <button type="button" class="ord-stage-btn" data-ord-stage="DELIVERED">
              <span class="ord-stage-label"><i class="pipe-dot pipe-seg--delivered"></i>Delivered</span>
              <strong class="ord-stage-num" data-ord-stat="delivered">0</strong>
              <span class="ord-stage-sub">Handed over</span>
            </button>

            <button type="button" class="ord-stage-btn" data-ord-stage="CANCELLED">
              <span class="ord-stage-label"><i class="pipe-dot pipe-seg--cancelled"></i>Cancelled</span>
              <strong class="ord-stage-num" data-ord-stat="cancelled">0</strong>
              <span class="ord-stage-sub">Stock restored</span>
            </button>
          </div>

          <!-- B. Master-Detail Split Dispatch Desk -->
          <div class="ord-desk-grid">
            <!-- Left Pane: Filterable Parcel Queue Ledger -->
            <div class="dash-card ord-queue-card">
              <div class="ord-toolbar">
                <div class="prod-search-wrap ord-search-wrap">
                  <svg class="prod-search-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="11" cy="11" r="6.8" fill="none" stroke="currentColor" stroke-width="1.7" />
                    <path d="M16.2 16.2L20 20" fill="none" stroke="currentColor" stroke-width="1.7"
                      stroke-linecap="round" />
                  </svg>
                  <input type="search" class="prod-search-input" data-ord-search
                    placeholder="Search #SK-ref, recipient, phone, or area…" aria-label="Search orders">
                </div>

                <div class="ord-filter-row">
                  <select class="prod-select ord-filter-select" data-ord-zone aria-label="Filter by delivery zone">
                    <option value="all">All Zones</option>
                    <option value="dhaka">Inside Dhaka</option>
                    <option value="outside">Outside Dhaka</option>
                  </select>

                  <select class="prod-select ord-filter-select" data-ord-payment aria-label="Filter by payment method">
                    <option value="all">All Payments</option>
                    <option value="Cash on Delivery">Cash on Delivery</option>
                    <option value="bKash / Nagad">bKash / Nagad</option>
                    <option value="Card">Card</option>
                  </select>

                  <button type="button" class="pill-btn ord-gift-filter-btn" data-ord-gift-only aria-pressed="false">
                    <span>Gift Parcels</span>
                    <span class="ord-gift-filter-count" data-ord-gift-count>0</span>
                  </button>
                </div>
              </div>

              <div class="ord-table-wrap" data-ord-table-wrap>
                <table class="ord-table">
                  <thead>
                    <tr>
                      <th>Parcel Ref</th>
                      <th>Recipient &amp; Area</th>
                      <th>Payment</th>
                      <th>Total</th>
                      <th>Stage</th>
                    </tr>
                  </thead>
                  <tbody data-ord-tbody></tbody>
                </table>
              </div>

              <div class="ord-empty-state" data-ord-zero-state hidden>
                <span class="ord-empty-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 4.5h12l1.5 4v11a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-11L6 4.5z" fill="none"
                      stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
                    <path d="M4.5 8.5h15M9.5 12.5h5" fill="none" stroke="currentColor" stroke-width="1.5"
                      stroke-linecap="round" />
                  </svg>
                </span>
                <h3>No parcels in the dispatch queue yet</h3>
                <p>Orders placed on the storefront checkout arrive here automatically with live Oracle stock updates,
                  gift-wrapping notes, and printable packing slips.</p>
              </div>

              <div class="ord-empty-state ord-empty-state--compact" data-ord-filter-empty hidden>
                <h3>No parcels match these filters</h3>
                <p>Try clearing your search or switching stage, zone, or payment filters.</p>
                <button type="button" class="pill-btn is-active" data-ord-reset>Reset filters</button>
              </div>

              <div class="ord-queue-foot">
                <span data-ord-showing>0 parcels</span>
                <span class="ord-foot-hint">Click any parcel to open its packing slip</span>
              </div>
            </div>

            <!-- Right Pane: Sticky Studio Packing & Dispatch Slip -->
            <aside class="dash-card ord-slip-card" aria-label="Parcel packing and dispatch slip">
              <div class="ord-slip-empty" data-ord-slip-empty>
                <p class="panel-eyebrow">Studio Desk</p>
                <h3>Parcel Packing Slip</h3>
                <p>Select any order on the left — or place an order from the storefront — to inspect recipient details,
                  gift-wrapping notes, line items, and dispatch actions.</p>
              </div>

              <div class="ord-slip-body" data-ord-slip-body hidden>
                <div class="ord-slip-head">
                  <div class="ord-slip-title-block">
                    <p class="panel-eyebrow">Parcel Dispatch Slip</p>
                    <h3 class="ord-slip-ref" data-slip-ref>#SK-0000</h3>
                    <span class="ord-slip-date" data-slip-date></span>
                  </div>
                  <div class="ord-slip-head-right">
                    <span class="status-pill status-pill--PROCESSING" data-slip-status>Processing</span>
                    <button type="button" class="pill-btn ord-print-btn" data-slip-print>Print Slip</button>
                  </div>
                </div>

                <div class="ord-slip-actions-wrap">
                  <div class="ord-slip-actions" data-slip-actions></div>
                  <p class="drawer-alert ord-slip-alert" data-slip-alert role="alert" hidden></p>
                </div>

                <div class="ord-note-box" data-slip-note-box hidden></div>

                <div class="ord-slip-meta" data-slip-meta></div>

                <div class="ord-slip-items-wrap">
                  <div class="ord-slip-sec-head">
                    <h4>Parcel Contents</h4>
                    <span data-slip-item-count>0 pieces</span>
                  </div>
                  <ul class="ord-slip-items" data-slip-items></ul>
                </div>

                <div class="ord-slip-totals">
                  <div class="ord-total-line">
                    <span>Subtotal</span>
                    <strong data-slip-subtotal>Tk. 0</strong>
                  </div>
                  <div class="ord-total-line">
                    <span>Delivery</span>
                    <strong data-slip-delivery>Tk. 0</strong>
                  </div>
                  <div class="ord-total-line ord-total-line--discount" data-slip-discount-row hidden>
                    <span>Promo (<span data-slip-discount-code></span>)</span>
                    <strong data-slip-discount>&minus; Tk. 0</strong>
                  </div>
                  <div class="ord-total-line is-grand">
                    <span>Order Total</span>
                    <strong data-slip-total>Tk. 0</strong>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <!-- ==================== CUSTOMERS & COMMUNITY DIRECTORY ==================== -->
        <section class="customers-stack" data-view-panel="customers" hidden>
          <!-- A. Studio Community Pulse & Skill Composition Card -->
          <div class="dash-card cust-pulse-card">
            <div class="cust-metrics-strip">
              <div class="cust-metric">
                <span class="cust-metric-label">Total Accounts</span>
                <strong class="cust-metric-val" data-cust-stat="total">0</strong>
                <span class="cust-metric-sub" data-cust-stat="split">0 customers &middot; 0 team</span>
              </div>
              <div class="cust-metric">
                <span class="cust-metric-label">Active Accounts</span>
                <strong class="cust-metric-val" data-cust-stat="active">0</strong>
                <span class="cust-metric-sub" data-cust-stat="suspended">0 suspended</span>
              </div>
              <div class="cust-metric">
                <span class="cust-metric-label">Joined (30 Days)</span>
                <strong class="cust-metric-val" data-cust-stat="joined30d">0</strong>
                <span class="cust-metric-sub" data-cust-stat="spend">Tk. 0 member spend</span>
              </div>
              <button type="button" class="cust-metric cust-metric--btn" data-cust-jump-subs>
                <span class="cust-metric-label">Newsletter Desk</span>
                <strong class="cust-metric-val" data-cust-stat="subscribers">0</strong>
                <span class="cust-metric-sub">Email subscribers &rarr;</span>
              </button>
            </div>

            <div class="cust-skill-box">
              <div class="cust-skill-head">
                <span class="cust-metric-label">Member Skill Mix</span>
                <span class="cust-skill-note" data-cust-skill-total>0 profiles</span>
              </div>
              <div class="cust-skill-bar" data-cust-skill-bar aria-label="Skill level distribution"></div>
              <div class="cust-skill-legend" data-cust-skill-legend></div>
            </div>
          </div>

          <!-- B. Unified Single-Line Ledger + Click-to-Open Right Full Overview -->
          <div class="cust-workspace" data-cust-workspace>
            <div class="dash-card prod-ledger-card cust-ledger-card">
              <div class="prod-toolbar cust-toolbar">
                <div class="prod-search-wrap cust-search-wrap">
                  <svg class="prod-search-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="11" cy="11" r="6.8" fill="none" stroke="currentColor" stroke-width="1.7" />
                    <path d="M16.2 16.2L20 20" fill="none" stroke="currentColor" stroke-width="1.7"
                      stroke-linecap="round" />
                  </svg>
                  <input type="search" class="prod-search-input" data-cust-search
                    placeholder="Search name, email, or phone…" aria-label="Search community directory">
                </div>

                <div class="filter-pills" role="tablist" aria-label="Community directory view">
                  <button type="button" role="tab" class="pill-btn cust-seg-btn is-active" data-cust-tab="members"
                    aria-selected="true">
                    <span>Members</span>
                    <span class="cust-tab-cnt" data-cust-tab-members>0</span>
                  </button>
                  <button type="button" role="tab" class="pill-btn cust-seg-btn" data-cust-tab="subscribers"
                    aria-selected="false">
                    <span>Subscribers</span>
                    <span class="cust-tab-cnt" data-cust-tab-subs>0</span>
                  </button>
                </div>

                <div class="prod-select-group" data-cust-member-filters>
                  <select class="prod-select cust-select" data-cust-role aria-label="Filter by role">
                    <option value="all">All Roles</option>
                    <option value="CUSTOMER">Customers</option>
                    <option value="STAFF">Staff</option>
                    <option value="ADMIN">Admins</option>
                  </select>
                  <select class="prod-select cust-select" data-cust-status aria-label="Filter by status">
                    <option value="all">All Statuses</option>
                    <option value="active">Active</option>
                    <option value="suspended">Suspended</option>
                  </select>
                  <select class="prod-select cust-select" data-cust-sort aria-label="Sort members">
                    <option value="newest">Sort: Newest</option>
                    <option value="spend_desc">Highest Spend</option>
                    <option value="orders_desc">Most Orders</option>
                    <option value="name_asc">Name: A &rarr; Z</option>
                  </select>
                </div>

                <form class="cust-sub-form" data-cust-sub-form hidden>
                  <input type="email" class="drawer-input cust-sub-input" data-cust-sub-email
                    placeholder="Add subscriber email…" aria-label="Subscriber email" required>
                  <button type="submit" class="prod-primary-btn cust-sub-btn">Add Email</button>
                </form>
              </div>

              <!-- Members Single-Line Table -->
              <div data-cust-members-view>
                <div class="prod-table-wrap" data-cust-table-wrap>
                  <table class="prod-table cust-table">
                    <thead>
                      <tr>
                        <th>Member</th>
                        <th>Role &amp; Level</th>
                        <th>Orders</th>
                        <th>Total Spend</th>
                        <th>Joined</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody data-cust-tbody></tbody>
                  </table>
                </div>

                <div class="prod-empty" data-cust-empty hidden>
                  <h3>No matching members found</h3>
                  <p>Try clearing your search or switching role or status filters.</p>
                  <button type="button" class="pill-btn is-active" data-cust-reset>Reset filters</button>
                </div>

                <div class="prod-foot cust-foot">
                  <span class="prod-range-label" data-cust-range-label>0 members</span>
                  <span class="ord-foot-hint">Click any row to view full overview &rarr;</span>
                </div>
              </div>

              <!-- Newsletter Subscribers Single-Line Table -->
              <div data-cust-subs-view hidden>
                <div class="prod-table-wrap" data-cust-subs-wrap>
                  <table class="prod-table cust-subs-table">
                    <thead>
                      <tr>
                        <th>Subscriber Email</th>
                        <th>Subscribed Date</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody data-cust-subs-tbody></tbody>
                  </table>
                </div>
                <div class="prod-empty" data-cust-subs-empty hidden>
                  <h3>No newsletter subscribers yet</h3>
                  <p>Emails submitted from the storefront or added above appear here automatically.</p>
                </div>
              </div>
            </div>

            <!-- Right-Side Sticky Member Full Overview Panel -->
            <aside class="dash-card cust-overview-card" data-cust-overview hidden aria-label="Member full overview">
              <div class="cust-ov-head">
                <div class="cust-ov-identity">
                  <span class="cust-monogram" data-ov-monogram aria-hidden="true">S</span>
                  <div class="cust-ov-title-block">
                    <h3 class="cust-ov-name" data-ov-name>Member</h3>
                    <div class="cust-ov-sub" data-ov-badges></div>
                  </div>
                </div>
                <button type="button" class="modal-close-btn" data-cust-overview-close aria-label="Close member overview">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.7"
                      stroke-linecap="round" />
                  </svg>
                </button>
              </div>

              <div class="cust-ov-actions" data-ov-actions></div>

              <div class="cust-ov-stats">
                <div class="cust-dos-box">
                  <span>Orders</span>
                  <strong data-ov-orders>0</strong>
                </div>
                <div class="cust-dos-box">
                  <span>Total Spend</span>
                  <strong data-ov-spend>Tk. 0</strong>
                </div>
                <div class="cust-dos-box">
                  <span>Addresses</span>
                  <strong data-ov-addrs>0</strong>
                </div>
                <div class="cust-dos-box">
                  <span>Wishlist</span>
                  <strong data-ov-wish>0</strong>
                </div>
              </div>

              <div class="cust-ov-meta" data-ov-meta></div>

              <div class="cust-ov-creative">
                <div class="cust-pref-row">
                  <span>Skill: <strong data-ov-skill>beginner</strong></span>
                  <span>Budget: <strong data-ov-budget>Not set</strong></span>
                </div>
                <div class="cust-interests" data-ov-interests></div>
              </div>

              <div class="cust-ov-sec">
                <h4>Saved Addresses</h4>
                <ul class="cust-dossier-list" data-ov-addresses></ul>
              </div>

              <div class="cust-ov-sec">
                <h4>Order History</h4>
                <ul class="cust-dossier-list" data-ov-order-list></ul>
              </div>
            </aside>
          </div>
        </section>

        <!-- ==================== COUPONS & PROMOS ==================== -->
        <section class="coupons-stack" data-view-panel="coupons" hidden>
          <!-- A. 4-Metric Promo Summary Strip -->
          <div class="dash-card cpn-pulse-card">
            <div class="cust-metric">
              <span class="cust-metric-label">Active Codes</span>
              <strong class="cust-metric-val" data-cpn-stat="active">0</strong>
              <span class="cust-metric-sub" data-cpn-stat="total">0 total codes</span>
            </div>
            <div class="cust-metric">
              <span class="cust-metric-label">Total Redemptions</span>
              <strong class="cust-metric-val" data-cpn-stat="redemptions">0</strong>
              <span class="cust-metric-sub">Across active orders</span>
            </div>
            <div class="cust-metric">
              <span class="cust-metric-label">Customer Savings</span>
              <strong class="cust-metric-val" data-cpn-stat="savings">Tk. 0</strong>
              <span class="cust-metric-sub">Total discounts granted</span>
            </div>
            <div class="cust-metric">
              <span class="cust-metric-label">Paused / Expired</span>
              <strong class="cust-metric-val" data-cpn-stat="inactive">0</strong>
              <span class="cust-metric-sub">Inactive or depleted</span>
            </div>
          </div>

          <!-- B. Single-Line Ledger + Click-to-Open Right Overview -->
          <div class="cpn-workspace" data-cpn-workspace>
            <div class="dash-card prod-ledger-card cpn-ledger-card">
              <div class="prod-toolbar cpn-toolbar">
                <div class="prod-search-wrap cpn-search-wrap">
                  <svg class="prod-search-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="11" cy="11" r="6.8" fill="none" stroke="currentColor" stroke-width="1.7" />
                    <path d="M16.2 16.2L20 20" fill="none" stroke="currentColor" stroke-width="1.7"
                      stroke-linecap="round" />
                  </svg>
                  <input type="search" class="prod-search-input" data-cpn-search
                    placeholder="Search code or campaign title…" aria-label="Search coupons">
                </div>

                <div class="filter-pills" role="group" aria-label="Filter promo status">
                  <button type="button" class="pill-btn is-active" data-cpn-status="all">All</button>
                  <button type="button" class="pill-btn" data-cpn-status="ACTIVE">Active</button>
                  <button type="button" class="pill-btn" data-cpn-status="PAUSED">Paused</button>
                  <button type="button" class="pill-btn" data-cpn-status="EXPIRED">Expired</button>
                </div>

                <div class="prod-select-group">
                  <select class="prod-select" data-cpn-type aria-label="Filter by discount type">
                    <option value="all">All Types</option>
                    <option value="PERCENT">Percentage (%)</option>
                    <option value="FIXED">Fixed (Tk.)</option>
                    <option value="FREE_DELIVERY">Free Delivery</option>
                  </select>
                  <select class="prod-select" data-cpn-sort aria-label="Sort promo codes">
                    <option value="newest">Sort: Newest</option>
                    <option value="used_desc">Most Used</option>
                    <option value="min_asc">Min. Basket: Low &rarr; High</option>
                  </select>
                </div>
              </div>

              <div class="prod-table-wrap" data-cpn-table-wrap>
                <table class="prod-table cpn-table">
                  <thead>
                    <tr>
                      <th>Code &amp; Campaign</th>
                      <th>Benefit</th>
                      <th>Min. Basket</th>
                      <th>Usage</th>
                      <th>Validity</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody data-cpn-tbody></tbody>
                </table>
              </div>

              <div class="prod-empty" data-cpn-empty hidden>
                <h3>No matching promo codes</h3>
                <p>Try clearing your search or switching the status/type filter.</p>
                <button type="button" class="pill-btn is-active" data-cpn-reset>Reset filters</button>
              </div>

              <div class="prod-foot cust-foot">
                <span class="prod-range-label" data-cpn-range-label>0 codes</span>
                <span class="ord-foot-hint">Click any row to inspect &amp; copy code &rarr;</span>
              </div>
            </div>

            <!-- Right Sticky Promo Overview Panel -->
            <aside class="dash-card cust-overview-card cpn-overview-card" data-cpn-overview hidden
              aria-label="Promo code overview">
              <div class="cust-ov-head">
                <div class="cpn-ov-title-block">
                  <span class="cpn-code-stamp cpn-code-stamp--lg" data-cpn-ov-code>CODE</span>
                  <h3 class="cust-ov-name" data-cpn-ov-title>Promo</h3>
                  <div class="cust-ov-sub" data-cpn-ov-badges></div>
                </div>
                <button type="button" class="modal-close-btn" data-cpn-overview-close aria-label="Close promo overview">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.7"
                      stroke-linecap="round" />
                  </svg>
                </button>
              </div>

              <div class="cust-ov-actions" data-cpn-ov-actions></div>

              <div class="cust-ov-stats">
                <div class="cust-dos-box">
                  <span>Redemptions</span>
                  <strong data-cpn-ov-used>0</strong>
                </div>
                <div class="cust-dos-box">
                  <span>Savings Granted</span>
                  <strong data-cpn-ov-savings>Tk. 0</strong>
                </div>
                <div class="cust-dos-box">
                  <span>Min. Basket</span>
                  <strong data-cpn-ov-min>Tk. 0</strong>
                </div>
                <div class="cust-dos-box">
                  <span>Max Cap</span>
                  <strong data-cpn-ov-cap>No cap</strong>
                </div>
              </div>

              <div class="cust-ov-meta" data-cpn-ov-meta></div>

              <div class="cust-ov-creative" data-cpn-ov-desc-box>
                <span class="cust-metric-label">Campaign Note</span>
                <p class="cpn-ov-desc" data-cpn-ov-desc>—</p>
              </div>

              <div class="cust-ov-sec">
                <h4>Orders Using This Promo</h4>
                <ul class="cust-dossier-list" data-cpn-ov-orders></ul>
              </div>
            </aside>
          </div>
        </section>

        <!-- ==================== JOURNAL & GUIDES (TWO-PANE PUBLISHING STUDIO) ==================== -->
        <section class="journal-stack" data-view-panel="journal" hidden>
          <!-- A. Single-Row Dense Editorial Control Ribbon -->
          <div class="dash-card jn-ribbon">
            <div class="jn-ribbon-left">
              <div class="prod-search-wrap jn-search-wrap">
                <svg class="prod-search-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="6.8" fill="none" stroke="currentColor" stroke-width="1.7" />
                  <path d="M16.2 16.2L20 20" fill="none" stroke="currentColor" stroke-width="1.7"
                    stroke-linecap="round" />
                </svg>
                <input type="search" class="prod-search-input" data-jn-search
                  placeholder="Search essays…" aria-label="Search journal articles">
              </div>

              <div class="jn-topic-chips" data-jn-topic-tabs role="tablist" aria-label="Filter by topic"></div>
            </div>

            <div class="jn-ribbon-right">
              <div class="filter-pills" role="group" aria-label="Filter article status">
                <button type="button" class="pill-btn is-active" data-jn-status="all">All</button>
                <button type="button" class="pill-btn" data-jn-status="published">Published</button>
                <button type="button" class="pill-btn" data-jn-status="draft">Drafts</button>
              </div>

              <select class="prod-select" data-jn-sort aria-label="Sort articles">
                <option value="newest">Newest</option>
                <option value="read_desc">Longest Read</option>
                <option value="title_asc">Title A&ndash;Z</option>
              </select>
            </div>
          </div>

          <!-- B. Two-Pane Editorial Desk -->
          <div class="jn-desk-grid">
            <!-- Left Pane: Visual Issue Archive Shelf -->
            <aside class="dash-card jn-shelf-card" aria-label="Issue archive">
              <div class="jn-shelf-head">
                <div>
                  <span class="jn-shelf-kicker">Issue Archive</span>
                  <p class="jn-shelf-summary" data-jn-summary-line>0 published &middot; 0 drafts</p>
                </div>
                <button type="button" class="pill-btn is-active" data-jn-compose>+ Compose</button>
              </div>

              <div class="jn-shelf-list" data-jn-shelf></div>

              <div class="prod-empty jn-empty" data-jn-empty hidden>
                <h3>No matching essays</h3>
                <p>Clear your search or switch filters.</p>
                <button type="button" class="pill-btn is-active" data-jn-reset>Reset filters</button>
              </div>

              <div class="jn-shelf-foot">
                <span data-jn-range-label>0 essays</span>
                <span>Click to inspect or edit</span>
              </div>
            </aside>

            <!-- Right Pane: Sticky Dual-Mode Reader & Inline Composer Stage -->
            <div class="dash-card jn-stage-card">
              <div class="jn-stage-topbar">
                <div class="jn-stage-left">
                  <div class="jn-mode-tabs" role="tablist" aria-label="Stage mode">
                    <button type="button" role="tab" class="jn-mode-btn is-active" data-jn-mode="preview"
                      aria-selected="true">Reader Preview</button>
                    <button type="button" role="tab" class="jn-mode-btn" data-jn-mode="edit"
                      aria-selected="false">Inline Editor</button>
                  </div>
                  <span class="jn-stage-pill" data-jn-stage-pill hidden>Unsaved</span>
                </div>

                <div class="jn-stage-actions" data-jn-stage-actions></div>
              </div>

              <!-- Mode 1: Reader Preview -->
              <div class="jn-preview-pane" data-jn-preview-pane></div>

              <!-- Mode 2: Inline Editor -->
              <div class="jn-editor-pane" data-jn-editor-pane hidden>
                <form id="jn-form" class="jn-inline-form" data-jn-form novalidate>
                  <input type="hidden" name="article_id" value="">

                  <div class="drawer-media-box jn-media-compact">
                    <div class="drawer-thumb">
                      <img data-jn-preview alt="Cover preview" hidden>
                      <svg data-jn-placeholder viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="3.5" y="4.5" width="17" height="15" rx="2" fill="none" stroke="currentColor"
                          stroke-width="1.5" />
                        <circle cx="9" cy="10" r="1.5" fill="currentColor" />
                        <path d="M5 17l4.5-4.5 3.2 3.2 2.8-2.8L19 16.5" fill="none" stroke="currentColor"
                          stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>
                    </div>
                    <div class="drawer-media-controls">
                      <div class="drawer-media-actions">
                        <label class="drawer-upload-btn">
                          <input type="file" accept="image/*" data-jn-file hidden>
                          <span>Upload Cover</span>
                        </label>
                        <span class="drawer-upload-status" data-jn-upload-status>Auto-uploads to Cloudinary</span>
                      </div>
                      <input type="url" class="drawer-input" name="cover_image" data-jn-img-url
                        placeholder="Or paste cover image URL…">
                    </div>
                  </div>

                  <div class="drawer-grid-2">
                    <label class="drawer-field">
                      <span>Article Title *</span>
                      <input type="text" class="drawer-input" name="title" maxlength="220"
                        placeholder="e.g., Why 100% cotton paper outlasts everything else." required>
                    </label>
                    <label class="drawer-field">
                      <span>URL Slug</span>
                      <input type="text" class="drawer-input" name="slug" maxlength="120"
                        placeholder="auto-generated-from-title">
                    </label>
                  </div>

                  <div class="jn-grid-4">
                    <label class="drawer-field">
                      <span>Topic / Tag *</span>
                      <select class="drawer-input" name="category_tag" required>
                        <option value="Cover Essay">Cover Essay</option>
                        <option value="Origins">Origins</option>
                        <option value="Materials">Materials</option>
                        <option value="Tutorial">Tutorial</option>
                        <option value="Paper & Ink">Paper &amp; Ink</option>
                        <option value="Studio Guide">Studio Guide</option>
                      </select>
                    </label>
                    <label class="drawer-field">
                      <span>Status</span>
                      <select class="drawer-input" name="is_published">
                        <option value="1">Published</option>
                        <option value="0">Draft</option>
                      </select>
                    </label>
                    <label class="drawer-field">
                      <span>Read (min)</span>
                      <input type="number" class="drawer-input" name="read_minutes" min="1" max="60" step="1"
                        placeholder="Auto">
                    </label>
                    <div class="drawer-field">
                      <span>Word Count</span>
                      <div class="jn-word-pill" data-jn-word-count>0 words</div>
                    </div>
                  </div>

                  <label class="drawer-field">
                    <span>Excerpt / Deck</span>
                    <textarea class="drawer-input drawer-textarea" name="excerpt" rows="2" maxlength="500"
                      placeholder="One crisp line summarizing the essay or guide."></textarea>
                  </label>

                  <label class="drawer-field">
                    <span>Article Body</span>
                    <textarea class="drawer-input drawer-textarea jn-body-input" name="body_text" rows="10"
                      placeholder="Separate paragraphs with a blank line. Prefix headings with ## and bullets with - ."></textarea>
                  </label>

                  <p class="drawer-alert" data-jn-alert role="alert" hidden></p>

                  <div class="jn-editor-foot">
                    <button type="button" class="row-act-btn row-act-btn--danger" data-jn-delete hidden>Delete Article</button>
                    <div class="cust-drawer-foot-right">
                      <button type="button" class="pill-btn" data-jn-cancel>Discard</button>
                      <button type="submit" class="prod-primary-btn" data-jn-save>Save Changes</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        <!-- ==================== REVIEWS & Q&A MODERATION DESK ==================== -->
        <section class="rq-panel" data-view-panel="reviews" hidden>
          <!-- 1. Calm 4-Column Hairline Summary Band -->
          <div class="dash-card rq-summary-band">
            <div class="rq-sum-col rq-sum-col--rating">
              <span class="rq-sum-label">Catalogue Rating</span>
              <div class="rq-sum-score-row">
                <strong class="rq-score-big" data-rq-avg>0.0</strong>
                <div class="rq-score-meta">
                  <span class="rq-stars-row" data-rq-stars aria-hidden="true">★★★★★</span>
                  <span class="rq-sum-sub" data-rq-rev-sub>0 reviews</span>
                </div>
              </div>
              <div class="rq-star-pills" data-rq-star-pills aria-label="Filter by star rating"></div>
            </div>

            <button type="button" class="rq-sum-col rq-sum-col--btn" data-rq-jump="pending-reviews">
              <span class="rq-sum-label">Pending Reviews</span>
              <strong class="rq-sum-val rq-sum-val--amber" data-rq-pending-cnt>0</strong>
              <span class="rq-sum-cta">Awaiting approval &rarr;</span>
            </button>

            <button type="button" class="rq-sum-col rq-sum-col--btn" data-rq-jump="unanswered-qa">
              <span class="rq-sum-label">Open Buyer Q&amp;A</span>
              <strong class="rq-sum-val rq-sum-val--plum" data-rq-unanswered-cnt>0</strong>
              <span class="rq-sum-cta">Questions to answer &rarr;</span>
            </button>

            <div class="rq-sum-col">
              <span class="rq-sum-label">Published Live</span>
              <strong class="rq-sum-val" data-rq-live-cnt>0</strong>
              <span class="rq-sum-sub" data-rq-resp-rate>0% Q&amp;A answered</span>
            </div>
          </div>

          <!-- 2. Unified Filter Toolbar -->
          <div class="dash-card rq-toolbar">
            <div class="rq-toolbar-left">
              <div class="rq-stream-tabs" role="tablist" aria-label="Moderation stream type">
                <button type="button" role="tab" class="rq-stream-tab is-active" data-rq-stream-tab="all" aria-selected="true">
                  All <em data-rq-cnt-all>0</em>
                </button>
                <button type="button" role="tab" class="rq-stream-tab" data-rq-stream-tab="reviews" aria-selected="false">
                  Reviews <em data-rq-cnt-rev>0</em>
                </button>
                <button type="button" role="tab" class="rq-stream-tab" data-rq-stream-tab="qa" aria-selected="false">
                  Q&amp;A <em data-rq-cnt-qa>0</em>
                </button>
              </div>

              <div class="rq-status-pills" role="group" aria-label="Status filter">
                <button type="button" class="pill-btn is-active" data-rq-status="all">All</button>
                <button type="button" class="pill-btn" data-rq-status="action">Needs Action</button>
                <button type="button" class="pill-btn" data-rq-status="live">Live</button>
                <button type="button" class="pill-btn" data-rq-status="hidden">Hidden</button>
              </div>

              <button type="button" class="rq-active-chip" data-rq-active-chip hidden></button>
            </div>

            <div class="rq-toolbar-right">
              <select class="prod-select rq-select" data-rq-prod-filter aria-label="Filter by product">
                <option value="all">All Products</option>
              </select>

              <div class="rq-search-wrap">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.7" />
                  <path d="M16 16l4 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
                </svg>
                <input type="search" class="rq-search-input" data-rq-search placeholder="Search piece, author, text…">
              </div>

              <select class="prod-select rq-select rq-sort-select" data-rq-sort aria-label="Sort threads">
                <option value="priority">Action first</option>
                <option value="newest">Newest</option>
                <option value="lowest">Lowest rating</option>
                <option value="highest">Highest rating</option>
              </select>
            </div>
          </div>

          <!-- 3. Spacious 2-Column Editorial Thread Grid -->
          <div class="rq-grid" data-rq-stream></div>

          <div class="dash-card rq-empty" data-rq-empty hidden>
            <h3>No matching threads</h3>
            <p>Switch filters or clear your search to view community reviews and buyer questions.</p>
            <button type="button" class="pill-btn is-active" data-rq-reset>Reset filters</button>
          </div>
        </section>

        <!-- ==================== FEEDBACK INBOX · SPACIOUS 2-PANE MAILROOM ==================== -->
        <section class="fb-panel" data-view-panel="feedback" hidden>
          <div class="dash-card fb-mailroom">
            <!-- Top Filter Bar -->
            <header class="fb-top-bar">
              <div class="fb-folder-tabs" role="tablist" aria-label="Mailbox folders">
                <button type="button" role="tab" class="fb-tab-btn is-active" data-fb-folder="all" aria-selected="true">
                  All <em data-fb-cnt="all">0</em>
                </button>
                <button type="button" role="tab" class="fb-tab-btn" data-fb-folder="OPEN" aria-selected="false">
                  Open <em data-fb-cnt="OPEN">0</em>
                </button>
                <button type="button" role="tab" class="fb-tab-btn" data-fb-folder="REPLIED" aria-selected="false">
                  Replied <em data-fb-cnt="REPLIED">0</em>
                </button>
                <button type="button" role="tab" class="fb-tab-btn" data-fb-folder="STARRED" aria-selected="false">
                  Starred <em data-fb-cnt="STARRED">0</em>
                </button>
                <button type="button" role="tab" class="fb-tab-btn" data-fb-folder="CLOSED" aria-selected="false">
                  Closed <em data-fb-cnt="CLOSED">0</em>
                </button>
              </div>

              <div class="fb-top-controls">
                <select class="prod-select fb-filter-select" data-fb-topic-select aria-label="Filter by topic">
                  <option value="all">All Topics</option>
                  <option value="GIFTING">Custom Gifting</option>
                  <option value="RESTOCK">Product &amp; Restock</option>
                  <option value="ORDER_HELP">Order Care</option>
                  <option value="STUDIO">Studio &amp; Collab</option>
                </select>

                <div class="fb-search-wrap">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.7" />
                    <path d="M16 16l4 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
                  </svg>
                  <input type="search" class="fb-search-input" data-fb-search placeholder="Search letters…">
                </div>

                <select class="prod-select fb-filter-select" data-fb-sort aria-label="Sort correspondence">
                  <option value="priority">Open first</option>
                  <option value="newest">Newest</option>
                  <option value="starred">Starred</option>
                </select>
              </div>
            </header>

            <!-- Spacious 2-Pane Split -->
            <div class="fb-split-body">
              <!-- Left Pane: Correspondence List -->
              <aside class="fb-list-pane" aria-label="Correspondence threads">
                <div class="fb-thread-list" data-fb-thread-list></div>
                <div class="fb-list-empty" data-fb-list-empty hidden>
                  <p>No matching letters here.</p>
                  <button type="button" class="pill-btn is-active" data-fb-reset>Reset filters</button>
                </div>
              </aside>

              <!-- Right Pane: Letter Reader & Smart Reply Dock -->
              <div class="fb-reader-pane">
                <div class="fb-reader-empty" data-fb-reader-empty hidden>
                  <h3>Select a letter</h3>
                  <p>Choose any thread from the list to read or reply from Sketchify Studio.</p>
                </div>

                <div class="fb-reader-main" data-fb-reader-main hidden>
                  <div class="fb-reader-bar">
                    <div class="fb-reader-bar-left">
                      <span class="fb-topic-chip" data-fb-topic-pill>Studio</span>
                      <span class="fb-status-pill" data-fb-detail-badge>Open</span>
                    </div>

                    <div class="fb-reader-bar-right">
                      <button type="button" class="fb-note-toggle" data-fb-toggle-note>+ Desk Note</button>
                      <button type="button" class="fb-star-btn" data-fb-detail-star aria-label="Toggle star" aria-pressed="false">☆</button>
                      <select class="prod-select fb-compact-select" data-fb-detail-status aria-label="Change status">
                        <option value="OPEN">Open</option>
                        <option value="REPLIED">Replied</option>
                        <option value="CLOSED">Closed</option>
                      </select>
                      <button type="button" class="fb-delete-link" data-fb-detail-delete>Delete</button>
                    </div>
                  </div>

                  <div class="fb-reader-scroll">
                    <h2 class="fb-letter-subject" data-fb-detail-subject>Subject</h2>

                    <div class="fb-passport-row">
                      <span class="fb-avatar" data-fb-avatar>M</span>
                      <div class="fb-passport-meta">
                        <strong data-fb-sender-name>Sender</strong>
                        <span class="fb-member-pill" data-fb-member-pill hidden>Member</span>
                        <span class="fb-passport-sep">&middot;</span>
                        <a href="#" class="fb-passport-email-link" data-fb-sender-email-link>email@example.com</a>
                      </div>
                      <time class="fb-received-at" data-fb-received-at>—</time>
                    </div>

                    <div class="fb-memo-row" data-fb-memo-row hidden>
                      <span class="fb-memo-label">Note</span>
                      <input type="text" class="fb-memo-input" data-fb-note-input maxlength="600"
                        placeholder="Private team note (stock reserved, courier window, discount)…">
                      <button type="button" class="fb-memo-btn" data-fb-save-note>Save</button>
                    </div>

                    <article class="fb-letter-sheet" data-fb-message-body></article>

                    <div class="fb-sent-block" data-fb-sent-block hidden>
                      <div class="fb-sent-head">
                        <strong>Studio Reply</strong>
                        <span data-fb-sent-meta>—</span>
                      </div>
                      <p data-fb-sent-body></p>
                    </div>
                  </div>

                  <!-- Smart Bottom Reply Dock -->
                  <div class="fb-reply-dock">
                    <div class="fb-dock-compact" data-fb-dock-compact hidden>
                      <div class="fb-dock-compact-left">
                        <span class="fb-replied-note">Reply recorded</span>
                        <a class="fb-mailto-link" href="#" data-fb-mailto-compact>Open in Mail App &rarr;</a>
                      </div>
                      <div class="fb-dock-actions">
                        <button type="button" class="pill-btn" data-fb-close-compact>Mark Closed</button>
                        <button type="button" class="prod-primary-btn" data-fb-edit-reply>Edit Reply</button>
                      </div>
                    </div>

                    <div class="fb-dock-editor" data-fb-dock-editor>
                      <textarea class="fb-reply-textarea" data-fb-reply-input rows="2" maxlength="2000"
                        placeholder="Write a warm, helpful reply from Sketchify Studio…"></textarea>
                      <div class="fb-dock-foot">
                        <div class="fb-dock-left-tools">
                          <select class="prod-select fb-compact-select fb-tpl-select" data-fb-template aria-label="Insert studio reply template">
                            <option value="">Insert template…</option>
                            <option value="gifting">Custom Gift Wrapping</option>
                            <option value="restock">Restock Update</option>
                            <option value="delivery">Delivery Window</option>
                            <option value="workshop">Workshop &amp; Bulk Kits</option>
                          </select>
                          <a class="fb-mailto-link" href="#" data-fb-mailto>Open in Mail App &rarr;</a>
                        </div>
                        <div class="fb-dock-actions">
                          <button type="button" class="fb-cancel-link" data-fb-cancel-reply hidden>Cancel</button>
                          <button type="button" class="pill-btn" data-fb-close-thread>Mark Closed</button>
                          <button type="button" class="prod-primary-btn" data-fb-send-reply>Send Studio Reply</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ==================== SIDEBAR MODULE PREVIEW PANEL ==================== -->
        <section class="dash-card module-preview" data-view-panel="module-preview" hidden>
          <p class="panel-eyebrow" data-preview-eyebrow>Studio Module</p>
          <h2 class="preview-title" data-preview-title>Module</h2>
          <p class="preview-desc" data-preview-desc></p>
          <div class="preview-stat-box" data-preview-stats></div>
          <div class="preview-actions">
            <button type="button" class="back-overview-btn" data-back-overview>
              &larr; Return to Studio Overview
            </button>
          </div>
        </section>
      </main>
    </div>
  </div>

  <!-- ==================== DETAIL INSPECTOR MODAL ==================== -->
  <div class="detail-modal-backdrop" data-detail-modal hidden>
    <div class="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-modal-title">
      <div class="detail-modal-head">
        <div>
          <p class="panel-eyebrow" data-modal-eyebrow>Record Detail</p>
          <h2 id="detail-modal-title" data-modal-title>Details</h2>
        </div>
        <button type="button" class="modal-close-btn" data-modal-close aria-label="Close detail view">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.7"
              stroke-linecap="round" />
          </svg>
        </button>
      </div>
      <div class="detail-modal-body" data-modal-body></div>
    </div>
  </div>
  <!-- ==================== ADD / EDIT PRODUCT SLIDE-OVER DRAWER ==================== -->
  <div class="prod-drawer-backdrop" data-prod-drawer hidden>
    <aside class="prod-drawer-panel" role="dialog" aria-modal="true" aria-labelledby="prod-drawer-title">
      <div class="prod-drawer-head">
        <div>
          <p class="panel-eyebrow" data-drawer-eyebrow>New Catalogue Entry</p>
          <h2 id="prod-drawer-title" data-drawer-title>Add New Product</h2>
        </div>
        <button type="button" class="modal-close-btn" data-drawer-close aria-label="Close product form">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.7"
              stroke-linecap="round" />
          </svg>
        </button>
      </div>

      <form id="prod-form" class="prod-form" data-prod-form novalidate>
        <input type="hidden" name="product_id" value="">
        <input type="hidden" name="cloudinary_id" value="">

        <div class="drawer-media-box">
          <div class="drawer-thumb" data-drawer-thumb>
            <img data-drawer-preview alt="Product preview" hidden>
            <svg data-drawer-placeholder viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="4.5" width="17" height="15" rx="2" fill="none" stroke="currentColor"
                stroke-width="1.5" />
              <circle cx="9" cy="10" r="1.5" fill="currentColor" />
              <path d="M5 17l4.5-4.5 3.2 3.2 2.8-2.8L19 16.5" fill="none" stroke="currentColor" stroke-width="1.5"
                stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </div>
          <div class="drawer-media-controls">
            <div class="drawer-media-actions">
              <label class="drawer-upload-btn">
                <input type="file" accept="image/*" data-drawer-file hidden>
                <span>Upload from PC</span>
              </label>
              <span class="drawer-upload-status" data-upload-status>Auto-uploads to Cloudinary</span>
            </div>
            <input type="url" class="drawer-input" name="image_path" data-drawer-img-url
              placeholder="Or paste Cloudinary image URL…" required>
          </div>
        </div>

        <label class="drawer-field">
          <span>Title *</span>
          <input type="text" class="drawer-input" name="title" placeholder="e.g., Cold-Pressed Cotton Pad — A4"
            maxlength="200" required>
        </label>

        <label class="drawer-field">
          <span>URL Slug</span>
          <input type="text" class="drawer-input" name="slug" placeholder="auto-generated-from-title" maxlength="160">
        </label>

        <div class="drawer-grid-2">
          <label class="drawer-field">
            <span>Collection *</span>
            <select class="drawer-input" name="category_id" data-drawer-cat required></select>
          </label>
          <label class="drawer-field">
            <span>Skill Level</span>
            <select class="drawer-input" name="skill_level">
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
              <option value="all">All Levels</option>
            </select>
          </label>
        </div>

        <div class="drawer-grid-3">
          <label class="drawer-field">
            <span>Price (Tk.) *</span>
            <input type="number" class="drawer-input" name="price_bdt" min="0" step="1" placeholder="850" required>
          </label>
          <label class="drawer-field">
            <span>Stock Qty *</span>
            <input type="number" class="drawer-input" name="stock_qty" min="0" step="1" value="25" required>
          </label>
          <label class="drawer-field">
            <span>Badge</span>
            <select class="drawer-input" name="badge_label">
              <option value="">None</option>
              <option value="New">New</option>
              <option value="Bestseller">Bestseller</option>
              <option value="Staff pick">Staff pick</option>
              <option value="Limited">Limited</option>
            </select>
          </label>
        </div>

        <label class="drawer-check">
          <input type="checkbox" name="is_featured">
          <span>Highlight as featured piece on storefront</span>
        </label>

        <label class="drawer-field">
          <span>Short Description</span>
          <textarea class="drawer-input drawer-textarea" name="short_desc" rows="2" maxlength="500"
            placeholder="One concise line describing paper weight, nib size, or finish."></textarea>
        </label>

        <label class="drawer-field">
          <span>Usage / Pairing Tip</span>
          <textarea class="drawer-input drawer-textarea" name="how_to_use" rows="2" maxlength="1000"
            placeholder="How to get the best result or what to pair it with."></textarea>
        </label>

        <label class="drawer-field">
          <span>Image Alt Text</span>
          <input type="text" class="drawer-input" name="image_alt" maxlength="300"
            placeholder="Short accessible description of the product photo">
        </label>

        <p class="drawer-alert" data-drawer-alert role="alert" hidden></p>
      </form>

      <div class="prod-drawer-foot">
        <button type="button" class="pill-btn" data-drawer-close>Cancel</button>
        <button type="submit" form="prod-form" class="prod-primary-btn" data-drawer-save>Save Product</button>
      </div>
    </aside>
  </div>

  <!-- ==================== CUSTOMER DOSSIER & ADD/EDIT DRAWER ==================== -->
  <div class="prod-drawer-backdrop" data-cust-drawer hidden>
    <aside class="prod-drawer-panel cust-drawer-panel" role="dialog" aria-modal="true" aria-labelledby="cust-drawer-title">
      <div class="prod-drawer-head">
        <div>
          <p class="panel-eyebrow" data-cust-drawer-eyebrow>Community Member</p>
          <h2 id="cust-drawer-title" data-cust-drawer-title>Add Member</h2>
        </div>
        <button type="button" class="modal-close-btn" data-cust-drawer-close aria-label="Close member drawer">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.7"
              stroke-linecap="round" />
          </svg>
        </button>
      </div>

      <div class="cust-drawer-scroll">
        <form id="cust-form" class="prod-form cust-form" data-cust-form novalidate>
          <input type="hidden" name="user_id" value="">

          <div class="drawer-grid-2">
            <label class="drawer-field">
              <span>Full Name *</span>
              <input type="text" class="drawer-input" name="full_name" maxlength="120" placeholder="e.g., Farhana Islam" required>
            </label>
            <label class="drawer-field">
              <span>Phone</span>
              <input type="tel" class="drawer-input" name="phone" maxlength="30" placeholder="017XX-XXXXXX">
            </label>
          </div>

          <label class="drawer-field">
            <span>Email Address *</span>
            <input type="email" class="drawer-input" name="email" maxlength="160" placeholder="member@sketchify.local" required>
          </label>

          <div class="drawer-grid-2">
            <label class="drawer-field">
              <span>Account Role</span>
              <select class="drawer-input" name="role">
                <option value="CUSTOMER">Customer</option>
                <option value="STAFF">Staff</option>
                <option value="ADMIN">Admin</option>
              </select>
            </label>
            <label class="drawer-field">
              <span>Account Status</span>
              <select class="drawer-input" name="is_active">
                <option value="1">Active</option>
                <option value="0">Suspended</option>
              </select>
            </label>
          </div>

          <div class="drawer-grid-2">
            <label class="drawer-field">
              <span>Skill Level</span>
              <select class="drawer-input" name="skill_level">
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </label>
            <label class="drawer-field">
              <span>Budget Range</span>
              <select class="drawer-input" name="budget_range">
                <option value="">Not set</option>
                <option value="under">Under Tk. 1,000</option>
                <option value="mid">Tk. 1,000 – 2,500</option>
                <option value="high">Tk. 2,500 – 5,000</option>
                <option value="over">Over Tk. 5,000</option>
              </select>
            </label>
          </div>

          <label class="drawer-field">
            <span>Creative Interests</span>
            <input type="text" class="drawer-input" name="interests" maxlength="255"
              placeholder="sketching, watercolour, journaling">
          </label>

          <label class="drawer-field">
            <span data-cust-pw-label>Password *</span>
            <input type="password" class="drawer-input" name="password" minlength="6" autocomplete="new-password"
              placeholder="Minimum 6 characters">
          </label>

          <p class="drawer-alert" data-cust-alert role="alert" hidden></p>
        </form>
      </div>

      <div class="prod-drawer-foot cust-drawer-foot">
        <button type="button" class="row-act-btn row-act-btn--danger" data-cust-delete hidden>Delete Member</button>
        <div class="cust-drawer-foot-right">
          <button type="button" class="pill-btn" data-cust-drawer-close>Cancel</button>
          <button type="submit" form="cust-form" class="prod-primary-btn" data-cust-save>Save Member</button>
        </div>
      </div>
    </aside>
  </div>

  <!-- ==================== CREATE / EDIT COUPON SLIDE-OVER DRAWER ==================== -->
  <div class="prod-drawer-backdrop" data-cpn-drawer hidden>
    <aside class="prod-drawer-panel cust-drawer-panel" role="dialog" aria-modal="true" aria-labelledby="cpn-drawer-title">
      <div class="prod-drawer-head">
        <div>
          <p class="panel-eyebrow" data-cpn-drawer-eyebrow>New Studio Offer</p>
          <h2 id="cpn-drawer-title" data-cpn-drawer-title>Create Promo</h2>
        </div>
        <button type="button" class="modal-close-btn" data-cpn-drawer-close aria-label="Close promo drawer">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.7"
              stroke-linecap="round" />
          </svg>
        </button>
      </div>

      <div class="cust-drawer-scroll">
        <form id="cpn-form" class="prod-form cust-form" data-cpn-form novalidate>
          <input type="hidden" name="coupon_id" value="">

          <div class="drawer-field">
            <div class="cpn-code-label-row">
              <span>Promo Code *</span>
              <button type="button" class="bnd-sync-btn" data-cpn-generate>Generate Code</button>
            </div>
            <input type="text" class="drawer-input cpn-code-input" name="code" maxlength="40"
              placeholder="e.g., WINTER15" required>
          </div>

          <label class="drawer-field">
            <span>Campaign Title *</span>
            <input type="text" class="drawer-input" name="title" maxlength="140"
              placeholder="e.g., Winter Sketchbook — 15% Off" required>
          </label>

          <div class="drawer-grid-2">
            <label class="drawer-field">
              <span>Discount Type</span>
              <select class="drawer-input" name="discount_type" data-cpn-form-type>
                <option value="PERCENT">Percentage (%)</option>
                <option value="FIXED">Fixed Amount (Tk.)</option>
                <option value="FREE_DELIVERY">Free Delivery</option>
              </select>
            </label>
            <label class="drawer-field" data-cpn-val-field>
              <span data-cpn-val-label>Discount Value (%) *</span>
              <input type="number" class="drawer-input" name="discount_value" min="0" step="1" placeholder="10" required>
            </label>
          </div>

          <div class="drawer-grid-3">
            <label class="drawer-field">
              <span>Min. Basket (Tk.)</span>
              <input type="number" class="drawer-input" name="min_order_bdt" min="0" step="1" value="0">
            </label>
            <label class="drawer-field" data-cpn-cap-field>
              <span>Max Cap (Tk.)</span>
              <input type="number" class="drawer-input" name="max_discount_bdt" min="0" step="1" placeholder="Optional">
            </label>
            <label class="drawer-field">
              <span>Usage Limit</span>
              <input type="number" class="drawer-input" name="usage_limit" min="1" step="1" placeholder="Unlimited">
            </label>
          </div>

          <div class="drawer-grid-2">
            <label class="drawer-field">
              <span>Starts On</span>
              <input type="date" class="drawer-input" name="starts_at">
            </label>
            <label class="drawer-field">
              <span>Expires On</span>
              <input type="date" class="drawer-input" name="expires_at">
            </label>
          </div>

          <label class="drawer-field">
            <span>Status</span>
            <select class="drawer-input" name="is_active">
              <option value="1">Active</option>
              <option value="0">Paused</option>
            </select>
          </label>

          <label class="drawer-field">
            <span>Description (optional)</span>
            <textarea class="drawer-input drawer-textarea" name="description" rows="2" maxlength="300"
              placeholder="Shown in admin overview to describe this campaign."></textarea>
          </label>

          <p class="drawer-alert" data-cpn-alert role="alert" hidden></p>
        </form>
      </div>

      <div class="prod-drawer-foot cust-drawer-foot">
        <button type="button" class="row-act-btn row-act-btn--danger" data-cpn-delete hidden>Delete Promo</button>
        <div class="cust-drawer-foot-right">
          <button type="button" class="pill-btn" data-cpn-drawer-close>Cancel</button>
          <button type="submit" form="cpn-form" class="prod-primary-btn" data-cpn-save>Save Promo</button>
        </div>
      </div>
    </aside>
  </div>

  <!-- ==================== ADD STUDIO FAQ SLIDE-OVER DRAWER ==================== -->
  <div class="prod-drawer-backdrop" data-rq-faq-drawer hidden>
    <aside class="prod-drawer-panel cust-drawer-panel" role="dialog" aria-modal="true" aria-labelledby="rq-faq-drawer-title">
      <div class="prod-drawer-head">
        <div>
          <p class="panel-eyebrow">Community Q&amp;A</p>
          <h2 id="rq-faq-drawer-title">Add Studio FAQ</h2>
        </div>
        <button type="button" class="modal-close-btn" data-rq-faq-close aria-label="Close FAQ drawer">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.7"
              stroke-linecap="round" />
          </svg>
        </button>
      </div>

      <div class="cust-drawer-scroll">
        <form id="rq-faq-form" class="prod-form cust-form" data-rq-faq-form novalidate>
          <label class="drawer-field">
            <span>Product *</span>
            <select class="drawer-input" name="product_id" data-rq-faq-product-select required>
              <option value="">Select a product…</option>
            </select>
          </label>

          <div class="drawer-grid-2">
            <label class="drawer-field">
              <span>Asker Label</span>
              <input type="text" class="drawer-input" name="asker_name" value="Studio FAQ" maxlength="120">
            </label>
            <label class="drawer-field">
              <span>Visibility</span>
              <select class="drawer-input" name="is_published">
                <option value="1">Published</option>
                <option value="0">Hidden</option>
              </select>
            </label>
          </div>

          <label class="drawer-field">
            <span>Buyer Question *</span>
            <textarea class="drawer-input drawer-textarea" name="question_text" rows="3" maxlength="1000"
              placeholder="e.g., Does this bleed through 120 gsm dot-grid paper?" required></textarea>
          </label>

          <label class="drawer-field">
            <span>Official Studio Answer</span>
            <textarea class="drawer-input drawer-textarea" name="answer_text" rows="4" maxlength="1500"
              placeholder="Write a clear, helpful studio reply…"></textarea>
          </label>

          <p class="drawer-alert" data-rq-faq-alert role="alert" hidden></p>
        </form>
      </div>

      <div class="prod-drawer-foot cust-drawer-foot">
        <span></span>
        <div class="cust-drawer-foot-right">
          <button type="button" class="pill-btn" data-rq-faq-close>Cancel</button>
          <button type="submit" form="rq-faq-form" class="prod-primary-btn" data-rq-faq-save>Publish FAQ</button>
        </div>
      </div>
    </aside>
  </div>

  <!-- ==================== LOG STUDIO INQUIRY SLIDE-OVER DRAWER ==================== -->
  <div class="prod-drawer-backdrop" data-fb-drawer hidden>
    <aside class="prod-drawer-panel cust-drawer-panel" role="dialog" aria-modal="true" aria-labelledby="fb-drawer-title">
      <div class="prod-drawer-head">
        <div>
          <p class="panel-eyebrow">Correspondence Desk</p>
          <h2 id="fb-drawer-title">Log Studio Inquiry</h2>
        </div>
        <button type="button" class="modal-close-btn" data-fb-drawer-close aria-label="Close inquiry drawer">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.7"
              stroke-linecap="round" />
          </svg>
        </button>
      </div>

      <div class="cust-drawer-scroll">
        <form id="fb-form" class="prod-form cust-form" data-fb-form novalidate>
          <div class="drawer-grid-2">
            <label class="drawer-field">
              <span>Sender Name *</span>
              <input type="text" class="drawer-input" name="sender_name" maxlength="120" placeholder="e.g., Tasfia Noor" required>
            </label>
            <label class="drawer-field">
              <span>Sender Email *</span>
              <input type="email" class="drawer-input" name="sender_email" maxlength="160" placeholder="name@example.com" required>
            </label>
          </div>

          <label class="drawer-field">
            <span>Subject *</span>
            <input type="text" class="drawer-input" name="subject" maxlength="180" placeholder="e.g., Bulk sketchbooks for college exhibition" required>
          </label>

          <div class="drawer-grid-2">
            <label class="drawer-field">
              <span>Topic</span>
              <select class="drawer-input" name="category_tag">
                <option value="GIFTING">Custom Gifting</option>
                <option value="RESTOCK">Product &amp; Restock</option>
                <option value="ORDER_HELP">Order Care</option>
                <option value="STUDIO" selected>Studio &amp; Collab</option>
              </select>
            </label>
            <label class="drawer-field">
              <span>Priority</span>
              <select class="drawer-input" name="is_starred">
                <option value="0">Normal</option>
                <option value="1">Starred / Follow-up</option>
              </select>
            </label>
          </div>

          <label class="drawer-field">
            <span>Customer Message *</span>
            <textarea class="drawer-input drawer-textarea" name="message" rows="4" maxlength="2000"
              placeholder="Paste the customer note from phone, Instagram DM, or walk-in desk…" required></textarea>
          </label>

          <label class="drawer-field">
            <span>Internal Desk Note (optional)</span>
            <input type="text" class="drawer-input" name="internal_note" maxlength="600"
              placeholder="Private note for the team…">
          </label>

          <p class="drawer-alert" data-fb-alert role="alert" hidden></p>
        </form>
      </div>

      <div class="prod-drawer-foot cust-drawer-foot">
        <span></span>
        <div class="cust-drawer-foot-right">
          <button type="button" class="pill-btn" data-fb-drawer-close>Cancel</button>
          <button type="submit" form="fb-form" class="prod-primary-btn" data-fb-save>Log Inquiry</button>
        </div>
      </div>
    </aside>
  </div>

</body>

</html>