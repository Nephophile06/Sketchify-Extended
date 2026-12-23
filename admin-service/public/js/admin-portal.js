'use strict';

(function () {
  const money = (n) => 'Tk. ' + Number(n || 0).toLocaleString('en-IN');

  let state = {
    admin: null,
    overview: null,
    range: '30d',
    orderStatus: 'ALL',
    activeNav: 'overview',
  };

  // Elements
  const sidebar = document.querySelector('[data-sidebar]');
  const backdrop = document.querySelector('[data-sidebar-backdrop]');
  const openSidebarBtn = document.querySelector('[data-sidebar-open]');
  const closeSidebarBtn = document.querySelector('[data-sidebar-close]');
  const navBtns = document.querySelectorAll('[data-nav]');
  const logoutBtns = document.querySelectorAll('[data-logout-btn]');
  const pageHeading = document.querySelector('[data-page-heading]');
  const todayDateEl = document.querySelector('[data-today-date]');
  const rangeGroup = document.querySelector('[data-range-group]');
  const rangeBtns = document.querySelectorAll('[data-range]');

  const overviewPanel = document.querySelector('[data-view-panel="overview"]');
  const previewPanel = document.querySelector('[data-view-panel="module-preview"]');
  const backOverviewBtn = document.querySelector('[data-back-overview]');

  const globalSearchInput = document.querySelector('[data-global-search]');
  const lookupPopover = document.querySelector('[data-lookup-results]');
  const lookupWrap = document.querySelector('[data-lookup-wrap]');
  const collectionFilterInput = document.querySelector('[data-collection-filter]');

  const modalBackdrop = document.querySelector('[data-detail-modal]');
  const modalEyebrow = document.querySelector('[data-modal-eyebrow]');
  const modalTitle = document.querySelector('[data-modal-title]');
  const modalBody = document.querySelector('[data-modal-body]');
  const modalCloseBtn = document.querySelector('[data-modal-close]');

  function esc(str) {
    const div = document.createElement('div');
    div.textContent = str == null ? '' : String(str);
    return div.innerHTML;
  }

  function formatStatusLabel(status) {
    const map = {
      PROCESSING: 'Processing',
      ON_THE_WAY: 'On the way',
      DELIVERED: 'Delivered',
      CANCELLED: 'Cancelled',
    };
    return map[status] || status;
  }

  // Format today's date in topbar
  if (todayDateEl) {
    const now = new Date();
    todayDateEl.textContent = now.toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }

  // Mobile sidebar drawer
  function toggleSidebar(open) {
    if (!sidebar || !backdrop) return;
    sidebar.classList.toggle('is-open', open);
    backdrop.hidden = !open;
  }

  openSidebarBtn?.addEventListener('click', () => toggleSidebar(true));
  closeSidebarBtn?.addEventListener('click', () => toggleSidebar(false));
  backdrop?.addEventListener('click', () => toggleSidebar(false));

  // Fetch authenticated overview payload from microservice
  async function loadDashboard() {
    try {
      const res = await fetch('/api/admin/overview', {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
      });
      if (!res.ok) {
        window.location.replace('/login?reason=restricted');
        return;
      }
      const data = await res.json();
      if (!data || !data.ok || !data.overview) {
        window.location.replace('/login?reason=restricted');
        return;
      }

      state.admin = data.admin;
      state.overview = data.overview;
      renderAdminIdentity();
      renderStaticOverview();
      renderRangeDependent();
      renderOrdersTable();
      renderCollectionsGrid('');
    } catch (_) {
      window.location.replace('/login?reason=restricted');
    }
  }

  function renderAdminIdentity() {
    const admin = state.admin || {};
    const name = admin.fullName || 'Sketchify Admin';
    const email = admin.email || 'admin@sketchify.local';
    const initial = name.trim().charAt(0).toUpperCase() || 'S';

    const nameEl = document.querySelector('[data-admin-name]');
    const emailEl = document.querySelector('[data-admin-email]');
    const initEl = document.querySelector('[data-admin-initial]');
    if (nameEl) nameEl.textContent = name;
    if (emailEl) emailEl.textContent = email;
    if (initEl) initEl.textContent = initial;
  }

  function renderStaticOverview() {
    const ov = state.overview;
    if (!ov) return;

    const cat = ov.catalogue;
    const pulse = ov.pulse;

    // Sidebar badges
    const setTxt = (sel, v) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = v;
    };

    setTxt('[data-sb-products]', cat.totalProducts);
    setTxt('[data-sb-collections]', cat.totalCategories);
    setTxt('[data-sb-bundles]', cat.starterBundlesCount);
    setTxt('[data-sb-orders]', ov.ranges['30d'].fulfilment.processing);
    setTxt('[data-sb-users]', ov.ranges.all.usersTotal);
    setTxt('[data-sb-reviews]', pulse.pendingModerationCount);
    setTxt('[data-sb-feedback]', pulse.openFeedbackCount);

    // Products KPI
    setTxt('[data-kpi-products]', cat.totalProducts);
    setTxt(
      '[data-kpi-products-sub]',
      `Across ${cat.totalCategories} collections · ${cat.inStockCount} in stock`
    );

    // Pulse strip
    setTxt('[data-pulse-stock]', `${pulse.inStockRatePct}%`);
    setTxt(
      '[data-pulse-price-range]',
      `Tk. ${cat.priceRange.min.toLocaleString('en-IN')} – ${cat.priceRange.max.toLocaleString('en-IN')}`
    );
    setTxt('[data-pulse-bundles]', `${cat.starterBundlesCount} curated tiers`);
    setTxt('[data-pulse-gift]', `${pulse.giftParcelPct}%`);
    setTxt(
      '[data-pulse-queue]',
      `${pulse.pendingModerationCount} reviews · ${pulse.openFeedbackCount} notes`
    );

    // Payment Mix
    const payEl = document.querySelector('[data-payment-mix]');
    if (payEl) {
      payEl.innerHTML = ov.channels.payments
        .map(
          (p) => `
          <div>
            <div class="mix-row-top">
              <strong>${esc(p.method)}</strong>
              <span>${p.sharePct}% (${p.count})</span>
            </div>
            <div class="mix-track">
              <div class="mix-fill" style="width:${p.sharePct}%"></div>
            </div>
          </div>`
        )
        .join('');
    }

    // Delivery Zones
    const zoneEl = document.querySelector('[data-zone-mix]');
    if (zoneEl) {
      zoneEl.innerHTML = ov.channels.zones
        .map(
          (z) => `
          <div>
            <div class="mix-row-top">
              <strong>${esc(z.zone)}</strong>
              <span>${z.sharePct}%</span>
            </div>
            <div class="mix-track">
              <div class="mix-fill is-rose" style="width:${z.sharePct}%"></div>
            </div>
          </div>`
        )
        .join('');
    }

    // Skill Mix
    const skillEl = document.querySelector('[data-skill-mix]');
    if (skillEl) {
      const lv = cat.levelCounts || {};
      skillEl.innerHTML = ['beginner', 'intermediate', 'advanced']
        .map(
          (k) => `
          <div class="skill-chip">
            <span>${esc(k)}</span>
            <strong>${lv[k] || 0}</strong>
          </div>`
        )
        .join('');
    }

    // Top sellers
    const topList = document.querySelector('[data-top-sellers-list]');
    if (topList) {
      topList.innerHTML = ov.topSellers
        .map(
          (item) => `
          <li class="compact-item">
            <div class="compact-main">
              <strong>${esc(item.title)}</strong>
              <span>${esc(item.categoryLabel)}</span>
            </div>
            <div class="sold-meta">
              <strong>${item.unitsSold} sold</strong>
              <span>${money(item.revenueBdt)}</span>
            </div>
          </li>`
        )
        .join('');
    }

    // Newest customers
    const custList = document.querySelector('[data-customers-list]');
    if (custList) {
      custList.innerHTML = ov.recentCustomers
        .map(
          (c) => `
          <li class="compact-item">
            <div class="compact-main">
              <strong>${esc(c.name)}</strong>
              <span>${esc(c.email)} · ${esc(c.interests)}</span>
            </div>
            <div class="sold-meta">
              <strong>${esc(c.level)}</strong>
              <span>${esc(c.joined)}</span>
            </div>
          </li>`
        )
        .join('');
    }
  }

  function renderRangeDependent() {
    const ov = state.overview;
    if (!ov) return;
    const r = ov.ranges[state.range] || ov.ranges['30d'];

    const setTxt = (sel, v) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = v;
    };

    setTxt('[data-kpi-orders]', r.ordersPlaced);
    setTxt('[data-kpi-orders-sub]', r.ordersSub);
    setTxt('[data-kpi-users]', r.usersTotal);
    setTxt('[data-kpi-users-sub]', r.usersSub);
    setTxt('[data-kpi-revenue]', money(r.revenueBdt));
    setTxt('[data-kpi-revenue-sub]', `Avg. ${money(r.avgOrderBdt)} · ${r.growthText}`);

    // Bar chart
    setTxt('[data-readout-val]', money(r.revenueBdt));
    setTxt('[data-readout-sub]', `${r.label} · ${r.ordersPlaced} orders`);

    const chartEl = document.querySelector('[data-bar-chart]');
    if (chartEl) {
      const maxRev = Math.max(...r.chart.map((d) => d.revenue), 1);
      chartEl.innerHTML = r.chart
        .map((point, idx) => {
          const pct = Math.max(12, Math.round((point.revenue / maxRev) * 100));
          return `
            <button type="button" class="bar-col" data-bar-idx="${idx}" aria-label="${esc(point.label)}: ${point.orders} orders, ${money(point.revenue)}">
              <span class="bar-track">
                <span class="bar-fill" style="height:${pct}%"></span>
              </span>
              <span class="bar-label">${esc(point.label)}</span>
            </button>`;
        })
        .join('');

      chartEl.querySelectorAll('[data-bar-idx]').forEach((btn) => {
        const showPoint = () => {
          const pt = r.chart[Number(btn.dataset.barIdx)];
          if (!pt) return;
          chartEl.querySelectorAll('.bar-col').forEach((b) => b.classList.remove('is-selected'));
          btn.classList.add('is-selected');
          setTxt('[data-readout-val]', money(pt.revenue));
          setTxt('[data-readout-sub]', `${pt.label} · ${pt.orders} orders placed`);
        };
        btn.addEventListener('mouseenter', showPoint);
        btn.addEventListener('focus', showPoint);
      });

      chartEl.addEventListener('mouseleave', () => {
        chartEl.querySelectorAll('.bar-col').forEach((b) => b.classList.remove('is-selected'));
        setTxt('[data-readout-val]', money(r.revenueBdt));
        setTxt('[data-readout-sub]', `${r.label} · ${r.ordersPlaced} orders`);
      });
    }

    // Pipeline bar
    const f = r.fulfilment;
    const total = Math.max(1, f.processing + f.onTheWay + f.delivered + f.cancelled);
    setTxt('[data-pipeline-total]', `${r.ordersPlaced} orders`);

    const pipeBar = document.querySelector('[data-pipeline-bar]');
    if (pipeBar) {
      pipeBar.innerHTML = `
        <span class="pipe-seg--processing" style="width:${(f.processing / total) * 100}%"></span>
        <span class="pipe-seg--way" style="width:${(f.onTheWay / total) * 100}%"></span>
        <span class="pipe-seg--delivered" style="width:${(f.delivered / total) * 100}%"></span>
        <span class="pipe-seg--cancelled" style="width:${(f.cancelled / total) * 100}%"></span>
      `;
    }

    const pipeLegend = document.querySelector('[data-pipeline-legend]');
    if (pipeLegend) {
      pipeLegend.innerHTML = [
        { cls: 'pipe-seg--processing', label: 'Processing', count: f.processing },
        { cls: 'pipe-seg--way', label: 'On the way', count: f.onTheWay },
        { cls: 'pipe-seg--delivered', label: 'Delivered', count: f.delivered },
        { cls: 'pipe-seg--cancelled', label: 'Cancelled', count: f.cancelled },
      ]
        .map(
          (s) => `
          <span class="pipe-key">
            <i class="pipe-dot ${s.cls}"></i>
            <span>${s.label}: <strong>${s.count}</strong></span>
          </span>`
        )
        .join('');
    }
  }

  function renderOrdersTable() {
    const ov = state.overview;
    const tbody = document.querySelector('[data-orders-tbody]');
    if (!ov || !tbody) return;

    const filtered = ov.recentOrders.filter(
      (o) => state.orderStatus === 'ALL' || o.status === state.orderStatus
    );

    tbody.innerHTML = filtered
      .map(
        (o) => `
        <tr class="order-row" data-order-ref="${esc(o.orderRef)}" tabindex="0">
          <td>
            <span class="ord-ref">#${esc(o.orderRef)}</span>
            <span class="ord-time">${esc(o.placedAt)}</span>
          </td>
          <td>
            <span class="ord-cust">
              ${esc(o.customer)}
              ${o.parcelType === 'Gift' ? '<span class="ord-gift-tag">Gift</span>' : ''}
            </span>
            <span class="ord-area">${esc(o.area)}</span>
          </td>
          <td>${esc(o.paymentMethod)}</td>
          <td class="ord-total">${money(o.totalBdt)}</td>
          <td>
            <span class="status-pill status-pill--${esc(o.status)}">${esc(formatStatusLabel(o.status))}</span>
          </td>
        </tr>`
      )
      .join('');

    tbody.querySelectorAll('[data-order-ref]').forEach((row) => {
      const open = () => {
        const ord = ov.recentOrders.find((x) => x.orderRef === row.dataset.orderRef);
        if (ord) openOrderModal(ord);
      };
      row.addEventListener('click', open);
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderCollectionsGrid(query) {
    const ov = state.overview;
    const grid = document.querySelector('[data-collections-grid]');
    if (!ov || !grid) return;

    const q = (query || '').trim().toLowerCase();
    const cats = ov.catalogue.categories.filter(
      (c) => !q || c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    );
    const maxCount = Math.max(...ov.catalogue.categories.map((c) => c.count), 1);

    grid.innerHTML = cats
      .map(
        (c) => `
        <button type="button" class="col-card" data-col-slug="${esc(c.slug)}">
          <div class="col-card-top">
            <strong>${esc(c.label)}</strong>
            <span>${c.count} pcs</span>
          </div>
          <div class="col-bar">
            <div class="col-bar-fill" style="width:${Math.round((c.count / maxCount) * 100)}%"></div>
          </div>
          <div class="col-sub">${esc(c.group)} · Avg. ${money(c.avgPrice)}</div>
        </button>`
      )
      .join('');

    grid.querySelectorAll('[data-col-slug]').forEach((card) => {
      card.addEventListener('click', () => {
        const catObj = ov.catalogue.categories.find((c) => c.slug === card.dataset.colSlug);
        if (catObj) openCollectionModal(catObj);
      });
    });
  }

  // ---------- Detail Modals ----------
  function openModal(eyebrow, title, html) {
    if (!modalBackdrop || !modalBody) return;
    if (modalEyebrow) modalEyebrow.textContent = eyebrow;
    if (modalTitle) modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBackdrop.hidden = false;
  }

  function closeModal() {
    if (modalBackdrop) modalBackdrop.hidden = true;
  }

  modalCloseBtn?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      if (lookupPopover) lookupPopover.hidden = true;
    }
    if (e.key === '/' && document.activeElement !== globalSearchInput && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
      e.preventDefault();
      globalSearchInput?.focus();
    }
  });

  function openOrderModal(ord) {
    const itemsHtml = ord.items
      .map(
        (it) => `
        <li>
          <span>${esc(it.title)} &times; ${it.qty}</span>
          <strong>${money(it.price * it.qty)}</strong>
        </li>`
      )
      .join('');

    const noteHtml = ord.note
      ? `<div class="modal-note-box"><strong>${ord.parcelType === 'Gift' ? 'Gift wrapping note:' : 'Delivery note:'}</strong> ${esc(ord.note)}</div>`
      : '';

    openModal(
      `Order #${ord.orderRef} · ${formatStatusLabel(ord.status)}`,
      ord.customer,
      `
        <div class="modal-kv-grid">
          <div class="modal-kv"><span>Phone</span><strong>${esc(ord.phone)}</strong></div>
          <div class="modal-kv"><span>Email</span><strong>${esc(ord.email)}</strong></div>
          <div class="modal-kv"><span>Delivery Zone</span><strong>${esc(ord.zone)}</strong></div>
          <div class="modal-kv"><span>Address</span><strong>${esc(ord.area)}</strong></div>
          <div class="modal-kv"><span>Payment</span><strong>${esc(ord.paymentMethod)}</strong></div>
          <div class="modal-kv"><span>Parcel Type</span><strong>${esc(ord.parcelType)} parcel</strong></div>
        </div>
        ${noteHtml}
        <ul class="modal-items-list">
          ${itemsHtml}
          <li>
            <span>Delivery fee</span>
            <strong>${ord.deliveryFee === 0 ? 'Complimentary' : money(ord.deliveryFee)}</strong>
          </li>
        </ul>
        <div class="modal-total-row">
          <span>Total Amount</span>
          <span>${money(ord.totalBdt)}</span>
        </div>
      `
    );
  }

  function openProductModal(prod) {
    openModal(
      `${prod.categoryLabel} · Piece #${prod.id}`,
      prod.title,
      `
        <div class="modal-kv-grid">
          <div class="modal-kv"><span>Price</span><strong>${money(prod.price)}</strong></div>
          <div class="modal-kv"><span>Availability</span><strong>${prod.inStock ? 'In stock' : 'Out of stock'}</strong></div>
          <div class="modal-kv"><span>Skill Level</span><strong style="text-transform:capitalize">${esc(prod.level)}</strong></div>
          <div class="modal-kv"><span>Studio Rating</span><strong>${prod.rating} / 5.0</strong></div>
        </div>
      `
    );
  }

  function openCollectionModal(catObj) {
    const items = (state.overview?.catalogue?.products || []).filter(
      (p) => p.category === catObj.slug
    );
    const listHtml = items
      .slice(0, 12)
      .map(
        (p) => `
        <li>
          <span>${esc(p.title)}</span>
          <strong>${money(p.price)}</strong>
        </li>`
      )
      .join('');

    openModal(
      `${catObj.group} · ${catObj.count} pieces`,
      catObj.label,
      `
        <div class="modal-kv-grid">
          <div class="modal-kv"><span>Catalogued Pieces</span><strong>${catObj.count} items (${catObj.sharePct}%)</strong></div>
          <div class="modal-kv"><span>Average Price</span><strong>${money(catObj.avgPrice)}</strong></div>
        </div>
        <ul class="modal-items-list">${listHtml}</ul>
        ${items.length > 12 ? `<p class="table-hint">Showing 12 of ${items.length} pieces. Use top search to look up any specific item.</p>` : ''}
      `
    );
  }

  // ---------- Global Instant Details Search ----------
  if (globalSearchInput && lookupPopover) {
    globalSearchInput.addEventListener('input', () => {
      const q = globalSearchInput.value.trim().toLowerCase();
      if (!q || !state.overview) {
        lookupPopover.hidden = true;
        return;
      }

      const ov = state.overview;
      const orderHits = ov.recentOrders
        .filter(
          (o) =>
            o.orderRef.toLowerCase().includes(q) ||
            o.customer.toLowerCase().includes(q) ||
            o.area.toLowerCase().includes(q)
        )
        .slice(0, 4);

      const prodHits = ov.catalogue.products
        .filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.categoryLabel.toLowerCase().includes(q)
        )
        .slice(0, 6);

      const colHits = ov.catalogue.categories
        .filter((c) => c.label.toLowerCase().includes(q))
        .slice(0, 3);

      if (!orderHits.length && !prodHits.length && !colHits.length) {
        lookupPopover.innerHTML = `<p class="lookup-empty">No matching orders, products, or collections for “${esc(globalSearchInput.value.trim())}”.</p>`;
        lookupPopover.hidden = false;
        return;
      }

      let html = '';
      if (orderHits.length) {
        html += `<p class="lookup-group-label">Orders</p>`;
        html += orderHits
          .map(
            (o) => `
            <button type="button" class="lookup-hit" data-hit-order="${esc(o.orderRef)}">
              <span class="lookup-hit-main">
                <strong>#${esc(o.orderRef)} — ${esc(o.customer)}</strong>
                <span>${esc(o.area)} · ${esc(formatStatusLabel(o.status))}</span>
              </span>
              <span class="lookup-hit-side">${money(o.totalBdt)}</span>
            </button>`
          )
          .join('');
      }

      if (colHits.length) {
        html += `<p class="lookup-group-label">Collections</p>`;
        html += colHits
          .map(
            (c) => `
            <button type="button" class="lookup-hit" data-hit-col="${esc(c.slug)}">
              <span class="lookup-hit-main">
                <strong>${esc(c.label)}</strong>
                <span>${esc(c.group)}</span>
              </span>
              <span class="lookup-hit-side">${c.count} pcs</span>
            </button>`
          )
          .join('');
      }

      if (prodHits.length) {
        html += `<p class="lookup-group-label">Catalogue Pieces</p>`;
        html += prodHits
          .map(
            (p) => `
            <button type="button" class="lookup-hit" data-hit-prod="${p.id}">
              <span class="lookup-hit-main">
                <strong>${esc(p.title)}</strong>
                <span>${esc(p.categoryLabel)} · ${esc(p.level)}</span>
              </span>
              <span class="lookup-hit-side">${money(p.price)}</span>
            </button>`
          )
          .join('');
      }

      lookupPopover.innerHTML = html;
      lookupPopover.hidden = false;

      lookupPopover.querySelectorAll('[data-hit-order]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ord = ov.recentOrders.find((x) => x.orderRef === btn.dataset.hitOrder);
          lookupPopover.hidden = true;
          if (ord) openOrderModal(ord);
        });
      });

      lookupPopover.querySelectorAll('[data-hit-col]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const col = ov.catalogue.categories.find((x) => x.slug === btn.dataset.hitCol);
          lookupPopover.hidden = true;
          if (col) openCollectionModal(col);
        });
      });

      lookupPopover.querySelectorAll('[data-hit-prod]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const prod = ov.catalogue.products.find((x) => x.id === Number(btn.dataset.hitProd));
          lookupPopover.hidden = true;
          if (prod) openProductModal(prod);
        });
      });
    });

    document.addEventListener('click', (e) => {
      if (lookupWrap && !lookupWrap.contains(e.target)) {
        lookupPopover.hidden = true;
      }
    });
  }

  // ---------- Range & Order Filters ----------
  rangeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.range = btn.dataset.range;
      rangeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderRangeDependent();
    });
  });

  document.querySelectorAll('[data-status-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.orderStatus = btn.dataset.statusFilter;
      document
        .querySelectorAll('[data-status-filter]')
        .forEach((b) => b.classList.toggle('is-active', b === btn));
      renderOrdersTable();
    });
  });

  collectionFilterInput?.addEventListener('input', () => {
    renderCollectionsGrid(collectionFilterInput.value);
  });

  // ---------- Sidebar Navigation Switching ----------
  const MODULE_META = {
    products: {
      eyebrow: 'Catalogue Management',
      title: 'Products & Stock',
      desc: 'Add, edit, restock, or archive individual pieces across the Sketchify catalogue.',
      stats: (ov) => [
        { val: ov.catalogue.totalProducts, label: 'Catalogued pieces' },
        { val: ov.catalogue.inStockCount, label: 'Currently in stock' },
        { val: ov.pulse.lowStockCount, label: 'Low-stock alerts' },
      ],
    },
    collections: {
      eyebrow: 'Shelf Taxonomy',
      title: 'Collections',
      desc: 'Organise the 14 Art & Stationery and Desk & Lifestyle shelves and display order.',
      stats: (ov) => [
        { val: ov.catalogue.totalCategories, label: 'Active collections' },
        { val: money(ov.catalogue.priceRange.avg), label: 'Average item price' },
      ],
    },
    bundles: {
      eyebrow: 'Start Here Curation',
      title: 'Starter Bundles',
      desc: 'Curate beginner-friendly budget baskets paired with usage notes on the Start Here guide.',
      stats: (ov) => [
        { val: ov.catalogue.starterBundlesCount, label: 'Active starter tiers' },
        { val: 'Tk. 1,600', label: 'Free delivery threshold' },
      ],
    },
    orders: {
      eyebrow: 'Fulfilment & Dispatch',
      title: 'Orders & Dispatch',
      desc: 'Update parcel statuses from Processing to On the way and Delivered, print slips, and check gift notes.',
      stats: (ov) => [
        { val: ov.ranges.all.ordersPlaced, label: 'Total orders placed' },
        { val: ov.ranges['30d'].fulfilment.processing, label: 'Awaiting dispatch' },
        { val: ov.ranges['30d'].fulfilment.onTheWay, label: 'In transit' },
      ],
    },
    customers: {
      eyebrow: 'Accounts & Profiles',
      title: 'Customers',
      desc: 'View registered customer profiles, creative skill levels, saved addresses, and order history.',
      stats: (ov) => [
        { val: ov.ranges.all.usersTotal, label: 'Registered accounts' },
        { val: '+34', label: 'Joined last 30 days' },
        { val: '196', label: 'Newsletter subscribers' },
      ],
    },
    coupons: {
      eyebrow: 'Promotions',
      title: 'Coupons & Promos',
      desc: 'Manage seasonal studio discount codes, minimum basket thresholds, and expiry dates.',
      stats: () => [
        { val: '2', label: 'Active studio codes' },
        { val: 'Tk. 1,600', label: 'Complimentary shipping tier' },
      ],
    },
    journal: {
      eyebrow: 'Editorial Desk',
      title: 'Journal & Guides',
      desc: 'Publish paper & ink guides, beginner tutorials, and studio essays for readers.',
      stats: () => [
        { val: '6', label: 'Published articles' },
        { val: '4 min', label: 'Avg. reading time' },
      ],
    },
    reviews: {
      eyebrow: 'Community Moderation',
      title: 'Reviews & Q&A',
      desc: 'Approve customer product reviews and answer buyer material or compatibility questions.',
      stats: (ov) => [
        { val: ov.pulse.pendingModerationCount, label: 'Pending review checks' },
        { val: '4.8 ★', label: 'Catalogue avg. rating' },
      ],
    },
    feedback: {
      eyebrow: 'Customer Care',
      title: 'Feedback Inbox',
      desc: 'Read and reply to studio inquiries, custom gift requests, and product suggestions.',
      stats: (ov) => [
        { val: ov.pulse.openFeedbackCount, label: 'Open threads' },
        { val: '< 4 hrs', label: 'Avg. studio reply' },
      ],
    },
  };

  function switchNav(key) {
    state.activeNav = key;
    navBtns.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.nav === key));
    toggleSidebar(false);

    if (key === 'overview') {
      if (overviewPanel) overviewPanel.hidden = false;
      if (previewPanel) previewPanel.hidden = true;
      if (rangeGroup) rangeGroup.hidden = false;
      if (pageHeading) pageHeading.textContent = 'Studio Overview';
      return;
    }

    const meta = MODULE_META[key];
    if (!meta || !previewPanel) return;

    if (overviewPanel) overviewPanel.hidden = true;
    previewPanel.hidden = false;
    if (rangeGroup) rangeGroup.hidden = true;
    if (pageHeading) pageHeading.textContent = meta.title;

    const ey = document.querySelector('[data-preview-eyebrow]');
    const ti = document.querySelector('[data-preview-title]');
    const de = document.querySelector('[data-preview-desc]');
    const st = document.querySelector('[data-preview-stats]');

    if (ey) ey.textContent = meta.eyebrow;
    if (ti) ti.textContent = meta.title;
    if (de) de.textContent = meta.desc;
    if (st && state.overview) {
      st.innerHTML = meta
        .stats(state.overview)
        .map(
          (s) => `
          <div class="preview-stat">
            <strong>${esc(s.val)}</strong>
            <span>${esc(s.label)}</span>
          </div>`
        )
        .join('');
    }
  }

  navBtns.forEach((btn) => {
    btn.addEventListener('click', () => switchNav(btn.dataset.nav));
  });

  backOverviewBtn?.addEventListener('click', () => switchNav('overview'));

  // ---------- Logout ----------
  async function handleLogout(button) {
    button.disabled = true;
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'same-origin',
      });
    } finally {
      window.location.replace('/login?reason=signed_out');
    }
  }

  logoutBtns.forEach((btn) => {
    btn.addEventListener('click', () => handleLogout(btn));
  });

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      loadDashboard();
    }
  });

  loadDashboard();
})();
