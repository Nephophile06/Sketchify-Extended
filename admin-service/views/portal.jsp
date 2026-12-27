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

