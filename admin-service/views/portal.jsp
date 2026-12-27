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
