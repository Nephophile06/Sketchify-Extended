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
  const productsPanel = document.querySelector('[data-view-panel="products"]');
  const bundlesPanel = document.querySelector('[data-view-panel="bundles"]');
  const previewPanel = document.querySelector('[data-view-panel="module-preview"]');
  const backOverviewBtn = document.querySelector('[data-back-overview]');
  const addProductBtn = document.querySelector('[data-open-add-product]');
  const addBundleBtn = document.querySelector('[data-open-add-bundle]');

  const wbRailMeta = document.querySelector('[data-wb-rail-meta]');
  const wbRailList = document.querySelector('[data-wb-rail-list]');
  const wbNewDraftBtn = document.querySelector('[data-wb-new-draft]');
  const wbForm = document.querySelector('[data-wb-form]');
  const wbModeTag = document.querySelector('[data-wb-mode-tag]');
  const wbStatusPill = document.querySelector('[data-wb-status-pill]');
  const wbDeleteBtn = document.querySelector('[data-wb-delete]');
  const wbResetBtn = document.querySelector('[data-wb-reset]');
  const wbSaveBtn = document.querySelector('[data-wb-save]');
  const wbSumEl = document.querySelector('[data-wb-sum]');
  const wbMeterFill = document.querySelector('[data-wb-meter-fill]');
  const wbBudgetNote = document.querySelector('[data-wb-budget-note]');
  const wbStockLine = document.querySelector('[data-wb-stock-line]');
  const wbAlertEl = document.querySelector('[data-wb-alert]');
  const wbBasketCount = document.querySelector('[data-wb-basket-count]');
  const wbBasketList = document.querySelector('[data-wb-basket-list]');
  const wbShelfCount = document.querySelector('[data-wb-shelf-count]');
  const wbShelfSearch = document.querySelector('[data-wb-shelf-search]');
  const wbShelfCat = document.querySelector('[data-wb-shelf-cat]');
  const wbShelfList = document.querySelector('[data-wb-shelf-list]');

  const bndState = {
    bundles: [],
    summary: null,
    activeId: null,
    draft: null,
    isDirty: false,
    slugTouched: false,
    shelfSearch: '',
    shelfCat: 'all',
    catalogueCache: [],
    categoriesCache: [],
    savedTimer: null,
  };

  const prodDrawer = document.querySelector('[data-prod-drawer]');
  const prodForm = document.querySelector('[data-prod-form]');
  const prodDrawerPreview = document.querySelector('[data-drawer-preview]');
  const prodDrawerPlaceholder = document.querySelector('[data-drawer-placeholder]');
  const prodDrawerFile = document.querySelector('[data-drawer-file]');
  const prodDrawerImgUrl = document.querySelector('[data-drawer-img-url]');
  const prodUploadStatus = document.querySelector('[data-upload-status]');
  const prodDrawerAlert = document.querySelector('[data-drawer-alert]');
  const prodDrawerSave = document.querySelector('[data-drawer-save]');
  const prodDrawerCat = document.querySelector('[data-drawer-cat]');

  const prodSearchInput = document.querySelector('[data-prod-search]');
  const prodCatSelect = document.querySelector('[data-prod-cat]');
  const prodSortSelect = document.querySelector('[data-prod-sort]');
  const prodTbody = document.querySelector('[data-prod-tbody]');
  const prodEmpty = document.querySelector('[data-prod-empty]');
  const prodRangeLabel = document.querySelector('[data-prod-range-label]');
  const prodPager = document.querySelector('[data-prod-pager]');

  const prodState = {
    page: 1,
    limit: 50,
    search: '',
    cat: 'all',
    status: 'all',
    sort: 'newest',
    items: [],
    categories: [],
    total: 0,
    summary: null,
    editingId: null,
    slugTouched: false,
  };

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
      `Across ${cat.totalCategories} collections · ${cat.inStockCount} in stock (${pulse.inStockRatePct}%)`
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
              <strong>${Number(item.unitsSold || 0)} sold</strong>
              <span>${money(item.revenueBdt || 0)}</span>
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
          <strong>${esc(c.label)}</strong>
          <span>${c.count}</span>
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
      closeProductDrawer();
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

    if (overviewPanel) overviewPanel.hidden = key !== 'overview';
    if (productsPanel) productsPanel.hidden = key !== 'products';
    if (bundlesPanel) bundlesPanel.hidden = key !== 'bundles';
    if (addProductBtn) addProductBtn.hidden = key !== 'products';
    if (addBundleBtn) addBundleBtn.hidden = key !== 'bundles';

    if (key === 'overview') {
      if (previewPanel) previewPanel.hidden = true;
      if (rangeGroup) rangeGroup.hidden = false;
      if (pageHeading) pageHeading.textContent = 'Studio Overview';
      return;
    }

    if (key === 'products') {
      if (previewPanel) previewPanel.hidden = true;
      if (rangeGroup) rangeGroup.hidden = true;
      if (pageHeading) pageHeading.textContent = 'Products & Stock';
      loadAdminProducts();
      return;
    }

    if (key === 'bundles') {
      if (previewPanel) previewPanel.hidden = true;
      if (rangeGroup) rangeGroup.hidden = true;
      if (pageHeading) pageHeading.textContent = 'Starter Bundles';
      loadAdminBundles();
      return;
    }

    const meta = MODULE_META[key];
    if (!meta || !previewPanel) return;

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

  // ---------- Products & Stock Management Controller ----------
  function slugifyLocal(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 140);
  }

  function stockBadgeInfo(stockQty, inStock) {
    const qty = Number(stockQty || 0);
    if (!inStock || qty <= 0) return { cls: 'stock-badge--out', label: 'Out of stock' };
    if (qty <= 5) return { cls: 'stock-badge--low', label: 'Low stock' };
    return { cls: 'stock-badge--in', label: 'In stock' };
  }

  function applyProdSummary(summary) {
    if (!summary) return;
    prodState.summary = summary;
    const set = (sel, v) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = v;
    };
    set('[data-prod-stat="total"]', summary.total);
    set('[data-prod-stat="inStock"]', summary.inStock);
    set('[data-prod-stat="lowStock"]', summary.lowStock);
    set('[data-prod-stat="outOfStock"]', summary.outOfStock);
    set('[data-sb-products]', summary.total);
    const sub = document.querySelector('[data-prod-sub]');
    if (sub) {
      const catCount = prodState.categories.length || 14;
      sub.textContent = `${summary.total} pieces across ${catCount} collections · Live Oracle inventory`;
    }
  }

  function syncProdFilterUI() {
    document.querySelectorAll('[data-prod-kpi-filter]').forEach((card) => {
      card.classList.toggle('is-selected', card.dataset.prodKpiFilter === prodState.status);
    });
    document.querySelectorAll('[data-prod-pill]').forEach((pill) => {
      pill.classList.toggle('is-active', pill.dataset.prodPill === prodState.status);
    });
  }

  function populateCategorySelects(cats) {
    if (!Array.isArray(cats) || !cats.length) return;
    prodState.categories = cats;

    if (prodCatSelect) {
      const prev = prodCatSelect.value || prodState.cat || 'all';
      prodCatSelect.innerHTML =
        '<option value="all">All Collections</option>' +
        cats.map((c) => `<option value="${esc(c.SLUG)}">${esc(c.DISPLAY_NAME)}</option>`).join('');
      prodCatSelect.value = prev;
    }

    if (prodDrawerCat) {
      const prevId = prodDrawerCat.value;
      prodDrawerCat.innerHTML = cats
        .map((c) => `<option value="${c.CATEGORY_ID}">${esc(c.DISPLAY_NAME)}</option>`)
        .join('');
      if (prevId) prodDrawerCat.value = prevId;
    }
  }

  async function loadOverviewSilently() {
    try {
      const res = await fetch('/api/admin/overview', {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.ok && data.overview) {
        state.overview = data.overview;
        renderStaticOverview();
        renderRangeDependent();
        renderCollectionsGrid(collectionFilterInput ? collectionFilterInput.value : '');
      }
    } catch (_) {
      // Ignore silent refresh failures
    }
  }

  async function loadAdminProducts() {
    if (!prodTbody) return;
    const params = new URLSearchParams({
      page: String(prodState.page),
      limit: String(prodState.limit),
      sort: prodState.sort,
    });
    if (prodState.search) params.set('search', prodState.search);
    if (prodState.cat && prodState.cat !== 'all') params.set('cat', prodState.cat);
    if (prodState.status && prodState.status !== 'all') params.set('status', prodState.status);

    try {
      const res = await fetch(`/api/admin/products?${params.toString()}`, {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
      });
      if (res.status === 401) {
        window.location.replace('/login?reason=restricted');
        return;
      }
      const data = await res.json();
      if (!data || !data.ok) return;

      prodState.items = data.items || [];
      prodState.total = Number(data.total || 0);
      populateCategorySelects(data.categories || []);
      applyProdSummary(data.summary);
      syncProdFilterUI();
      renderProductsTable();
      renderProductsPagination();
    } catch (_) {
      // Keep existing rows on transient error
    }
  }

  function renderProductsTable() {
    if (!prodTbody) return;
    const items = prodState.items;
    if (!items.length) {
      prodTbody.innerHTML = '';
      if (prodEmpty) prodEmpty.hidden = false;
      return;
    }
    if (prodEmpty) prodEmpty.hidden = true;

    prodTbody.innerHTML = items
      .map((p) => {
        const badge = p.BADGE_LABEL
          ? `<span class="prod-badge-chip">${esc(p.BADGE_LABEL)}</span>`
          : '';
        const st = stockBadgeInfo(p.STOCK_QTY, p.IN_STOCK === 1);
        const qty = Number(p.STOCK_QTY || 0);
        return `
          <tr data-prod-row="${p.PRODUCT_ID}">
            <td>
              <div class="prod-cell-piece">
                <img class="prod-thumb" src="${esc(p.IMAGE_PATH || '')}" alt="${esc(p.IMAGE_ALT || p.TITLE)}" loading="lazy">
                <div class="prod-piece-meta">
                  <div class="prod-title-line">
                    <strong>${esc(p.TITLE)}</strong>
                    ${badge}
                  </div>
                  <span class="prod-piece-sub">#${p.PRODUCT_ID} &middot; ${esc(p.SLUG)}</span>
                </div>
              </div>
            </td>
            <td>
              <div class="prod-col-meta">
                <strong>${esc(p.CATEGORY_NAME)}</strong>
                <span>${esc(p.SKILL_LEVEL || 'beginner')}</span>
              </div>
            </td>
            <td class="prod-price">${money(p.PRICE_BDT)}</td>
            <td>
              <div class="stock-control">
                <div class="stock-stepper" aria-label="Adjust stock quantity">
                  <button type="button" class="stock-step-btn" data-stock-delta="-1" data-pid="${p.PRODUCT_ID}" ${qty <= 0 ? 'disabled' : ''} aria-label="Decrease stock">&minus;</button>
                  <span class="stock-qty-val" data-qty-val="${p.PRODUCT_ID}">${qty}</span>
                  <button type="button" class="stock-step-btn" data-stock-delta="1" data-pid="${p.PRODUCT_ID}" aria-label="Increase stock">+</button>
                </div>
                <span class="stock-badge ${st.cls}" data-stock-badge="${p.PRODUCT_ID}">${st.label}</span>
              </div>
            </td>
            <td>
              <div class="prod-actions">
                <button type="button" class="row-act-btn" data-edit-prod="${p.PRODUCT_ID}">Edit</button>
                <button type="button" class="row-act-btn row-act-btn--danger" data-del-prod="${p.PRODUCT_ID}">Delete</button>
              </div>
            </td>
          </tr>`;
      })
      .join('');

    prodTbody.querySelectorAll('[data-stock-delta]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = Number(btn.dataset.pid);
        const delta = Number(btn.dataset.stockDelta);
        adjustProductStock(pid, delta, btn);
      });
    });

    prodTbody.querySelectorAll('[data-edit-prod]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const prod = prodState.items.find((x) => x.PRODUCT_ID === Number(btn.dataset.editProd));
        if (prod) openProductDrawer(prod);
      });
    });

    prodTbody.querySelectorAll('[data-del-prod]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const prod = prodState.items.find((x) => x.PRODUCT_ID === Number(btn.dataset.delProd));
        if (prod) openDeleteProductModal(prod);
      });
    });
  }

  function renderProductsPagination() {
    if (!prodPager || !prodRangeLabel) return;
    const total = prodState.total;
    const limit = prodState.limit;
    const page = prodState.page;
    const totalPages = Math.max(1, Math.ceil(total / limit));

    if (!total) {
      prodRangeLabel.textContent = '0 pieces';
      prodPager.innerHTML = '';
      return;
    }

    const start = (page - 1) * limit + 1;
    const end = Math.min(total, page * limit);
    prodRangeLabel.textContent = `Showing ${start}–${end} of ${total} pieces`;

    const pages = [];
    for (let i = 1; i <= totalPages; i += 1) {
      if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== '...') {
        pages.push('...');
      }
    }

    prodPager.innerHTML =
      `<button type="button" class="pager-btn" data-page="${page - 1}" ${page <= 1 ? 'disabled' : ''}>Prev</button>` +
      pages
        .map((pg) =>
          pg === '...'
            ? '<span class="pager-ellipsis">&hellip;</span>'
            : `<button type="button" class="pager-btn ${pg === page ? 'is-active' : ''}" data-page="${pg}">${pg}</button>`
        )
        .join('') +
      `<button type="button" class="pager-btn" data-page="${page + 1}" ${page >= totalPages ? 'disabled' : ''}>Next</button>`;

    prodPager.querySelectorAll('[data-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = Number(btn.dataset.page);
        if (next >= 1 && next <= totalPages && next !== prodState.page) {
          prodState.page = next;
          loadAdminProducts();
        }
      });
    });
  }

  async function adjustProductStock(pid, delta, triggerBtn) {
    if (triggerBtn) triggerBtn.disabled = true;
    try {
      const res = await fetch(`/api/admin/products/${pid}/stock`, {
        method: 'PATCH',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ delta }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) return;

      const qty = Number(data.stock_qty || 0);
      const inStock = Number(data.in_stock || 0);
      const item = prodState.items.find((x) => x.PRODUCT_ID === pid);
      if (item) {
        item.STOCK_QTY = qty;
        item.IN_STOCK = inStock;
      }

      const qtyEl = document.querySelector(`[data-qty-val="${pid}"]`);
      if (qtyEl) qtyEl.textContent = qty;

      const decBtn = document.querySelector(`[data-stock-delta="-1"][data-pid="${pid}"]`);
      if (decBtn) decBtn.disabled = qty <= 0;

      const badgeEl = document.querySelector(`[data-stock-badge="${pid}"]`);
      if (badgeEl) {
        const st = stockBadgeInfo(qty, inStock === 1);
        badgeEl.className = `stock-badge ${st.cls}`;
        badgeEl.textContent = st.label;
      }

      applyProdSummary(data.summary);
      loadOverviewSilently();
    } finally {
      if (triggerBtn && !(delta < 0 && (prodState.items.find((x) => x.PRODUCT_ID === pid)?.STOCK_QTY || 0) <= 0)) {
        triggerBtn.disabled = false;
      }
    }
  }

  function setDrawerPreview(url) {
    if (!prodDrawerPreview || !prodDrawerPlaceholder) return;
    const clean = (url || '').trim();
    if (clean) {
      prodDrawerPreview.src = clean;
      prodDrawerPreview.hidden = false;
      prodDrawerPlaceholder.style.display = 'none';
    } else {
      prodDrawerPreview.removeAttribute('src');
      prodDrawerPreview.hidden = true;
      prodDrawerPlaceholder.style.display = '';
    }
  }

  function showDrawerAlert(msg) {
    if (!prodDrawerAlert) return;
    if (!msg) {
      prodDrawerAlert.hidden = true;
      prodDrawerAlert.textContent = '';
      return;
    }
    prodDrawerAlert.textContent = msg;
    prodDrawerAlert.hidden = false;
  }

  function setUploadStatus(text, tone) {
    if (!prodUploadStatus) return;
    prodUploadStatus.textContent = text;
    prodUploadStatus.className = 'drawer-upload-status' + (tone ? ` is-${tone}` : '');
  }

  function openProductDrawer(product) {
    if (!prodDrawer || !prodForm) return;
    prodForm.reset();
    showDrawerAlert('');
    setUploadStatus('Auto-uploads to Cloudinary', '');

    const ey = document.querySelector('[data-drawer-eyebrow]');
    const ti = document.querySelector('[data-drawer-title]');

    if (product) {
      prodState.editingId = product.PRODUCT_ID;
      prodState.slugTouched = true;
      if (ey) ey.textContent = `Edit Piece #${product.PRODUCT_ID}`;
      if (ti) ti.textContent = 'Edit Product';
      if (prodDrawerSave) prodDrawerSave.textContent = 'Save Changes';

      prodForm.elements.product_id.value = product.PRODUCT_ID;
      prodForm.elements.cloudinary_id.value = product.CLOUDINARY_ID || '';
      prodForm.elements.image_path.value = product.IMAGE_PATH || '';
      prodForm.elements.title.value = product.TITLE || '';
      prodForm.elements.slug.value = product.SLUG || '';
      if (prodDrawerCat) prodDrawerCat.value = String(product.CATEGORY_ID);
      prodForm.elements.skill_level.value = product.SKILL_LEVEL || 'beginner';
      prodForm.elements.price_bdt.value = Number(product.PRICE_BDT || 0);
      prodForm.elements.stock_qty.value = Number(product.STOCK_QTY || 0);
      prodForm.elements.badge_label.value = product.BADGE_LABEL || '';
      prodForm.elements.is_featured.checked = product.IS_FEATURED === 1;
      prodForm.elements.short_desc.value = product.SHORT_DESC || '';
      prodForm.elements.how_to_use.value = product.HOW_TO_USE || '';
      prodForm.elements.image_alt.value = product.IMAGE_ALT || '';
      setDrawerPreview(product.IMAGE_PATH || '');
    } else {
      prodState.editingId = null;
      prodState.slugTouched = false;
      if (ey) ey.textContent = 'New Catalogue Entry';
      if (ti) ti.textContent = 'Add New Product';
      if (prodDrawerSave) prodDrawerSave.textContent = 'Save Product';
      prodForm.elements.stock_qty.value = 25;
      prodForm.elements.product_id.value = '';
      prodForm.elements.cloudinary_id.value = '';
      setDrawerPreview('');
    }

    prodDrawer.hidden = false;
    setTimeout(() => prodForm.elements.title?.focus(), 60);
  }

  function closeProductDrawer() {
    if (prodDrawer) prodDrawer.hidden = true;
  }

  function openDeleteProductModal(prod) {
    openModal(
      `Remove Piece #${prod.PRODUCT_ID}`,
      'Delete from catalogue?',
      `
        <div class="prod-cell-piece" style="margin-bottom:14px;">
          <img class="prod-thumb" src="${esc(prod.IMAGE_PATH || '')}" alt="${esc(prod.TITLE)}">
          <div class="prod-piece-meta">
            <strong>${esc(prod.TITLE)}</strong>
            <span class="prod-piece-sub">${esc(prod.CATEGORY_NAME)} &middot; ${money(prod.PRICE_BDT)} &middot; ${Number(prod.STOCK_QTY || 0)} in stock</span>
          </div>
        </div>
        <p style="margin:0; font-size:0.9rem; color:var(--muted);">This permanently deletes the piece from Oracle. It will disappear from the storefront catalogue immediately.</p>
        <div class="modal-confirm-actions">
          <button type="button" class="pill-btn" data-confirm-cancel>Cancel</button>
          <button type="button" class="danger-btn" data-confirm-delete="${prod.PRODUCT_ID}">Delete Permanently</button>
        </div>
      `
    );

    modalBody?.querySelector('[data-confirm-cancel]')?.addEventListener('click', closeModal);
    modalBody?.querySelector('[data-confirm-delete]')?.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      btn.textContent = 'Deleting…';
      try {
        const res = await fetch(`/api/admin/products/${prod.PRODUCT_ID}`, {
          method: 'DELETE',
          credentials: 'same-origin',
        });
        const data = await res.json();
        if (res.ok && data.ok) {
          closeModal();
          await loadAdminProducts();
          loadOverviewSilently();
        } else {
          btn.disabled = false;
          btn.textContent = 'Delete Permanently';
        }
      } catch (_) {
        btn.disabled = false;
        btn.textContent = 'Delete Permanently';
      }
    });
  }

  // Bind Products & Stock events
  document.querySelector('[data-open-add-product]')?.addEventListener('click', () => openProductDrawer(null));
  document.querySelectorAll('[data-drawer-close]').forEach((btn) => btn.addEventListener('click', closeProductDrawer));
  prodDrawer?.addEventListener('click', (e) => {
    if (e.target === prodDrawer) closeProductDrawer();
  });

  document.querySelectorAll('[data-prod-kpi-filter]').forEach((card) => {
    card.addEventListener('click', () => {
      prodState.status = card.dataset.prodKpiFilter || 'all';
      prodState.page = 1;
      syncProdFilterUI();
      loadAdminProducts();
    });
  });

  document.querySelectorAll('[data-prod-pill]').forEach((pill) => {
    pill.addEventListener('click', () => {
      prodState.status = pill.dataset.prodPill || 'all';
      prodState.page = 1;
      syncProdFilterUI();
      loadAdminProducts();
    });
  });

  let prodSearchTimer = null;
  prodSearchInput?.addEventListener('input', () => {
    clearTimeout(prodSearchTimer);
    prodSearchTimer = setTimeout(() => {
      prodState.search = prodSearchInput.value.trim();
      prodState.page = 1;
      loadAdminProducts();
    }, 220);
  });

  prodCatSelect?.addEventListener('change', () => {
    prodState.cat = prodCatSelect.value || 'all';
    prodState.page = 1;
    loadAdminProducts();
  });

  prodSortSelect?.addEventListener('change', () => {
    prodState.sort = prodSortSelect.value || 'newest';
    prodState.page = 1;
    loadAdminProducts();
  });

  document.querySelector('[data-prod-reset]')?.addEventListener('click', () => {
    prodState.search = '';
    prodState.cat = 'all';
    prodState.status = 'all';
    prodState.sort = 'newest';
    prodState.page = 1;
    if (prodSearchInput) prodSearchInput.value = '';
    if (prodCatSelect) prodCatSelect.value = 'all';
    if (prodSortSelect) prodSortSelect.value = 'newest';
    syncProdFilterUI();
    loadAdminProducts();
  });

  prodForm?.elements.title?.addEventListener('input', () => {
    if (!prodState.editingId && !prodState.slugTouched && prodForm.elements.slug) {
      prodForm.elements.slug.value = slugifyLocal(prodForm.elements.title.value);
    }
  });

  prodForm?.elements.slug?.addEventListener('input', () => {
    prodState.slugTouched = true;
  });

  prodDrawerImgUrl?.addEventListener('input', () => {
    setDrawerPreview(prodDrawerImgUrl.value);
  });

  prodDrawerFile?.addEventListener('change', () => {
    const file = prodDrawerFile.files && prodDrawerFile.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadStatus('Select an image file', 'err');
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result || '');
      setDrawerPreview(dataUrl);
      setUploadStatus('Uploading to Cloudinary…', '');
      if (prodDrawerSave) prodDrawerSave.disabled = true;
      try {
        const res = await fetch('/api/admin/upload-image', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ filename: file.name, dataUrl }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          setUploadStatus(data.message || 'Upload failed', 'err');
          return;
        }
        if (prodDrawerImgUrl) prodDrawerImgUrl.value = data.url;
        if (prodForm?.elements.cloudinary_id) prodForm.elements.cloudinary_id.value = data.public_id || '';
        setDrawerPreview(data.url);
        setUploadStatus('Uploaded to Cloudinary', 'ok');
      } catch (_) {
        setUploadStatus('Upload failed — paste URL instead', 'err');
      } finally {
        if (prodDrawerSave) prodDrawerSave.disabled = false;
        prodDrawerFile.value = '';
      }
    };
    reader.readAsDataURL(file);
  });

  prodForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    showDrawerAlert('');

    const title = prodForm.elements.title.value.trim();
    const categoryId = Number(prodForm.elements.category_id.value);
    const priceBdt = Number(prodForm.elements.price_bdt.value);
    const stockQty = Number(prodForm.elements.stock_qty.value);
    const imagePath = prodForm.elements.image_path.value.trim();

    if (!title || !categoryId || !Number.isFinite(priceBdt) || priceBdt < 0 || !imagePath) {
      showDrawerAlert('Please fill in Title, Collection, valid Price, and an Image URL (or upload a photo).');
      return;
    }

    const payload = {
      title,
      slug: prodForm.elements.slug.value.trim(),
      category_id: categoryId,
      skill_level: prodForm.elements.skill_level.value,
      price_bdt: priceBdt,
      stock_qty: Number.isFinite(stockQty) && stockQty >= 0 ? Math.round(stockQty) : 0,
      badge_label: prodForm.elements.badge_label.value,
      is_featured: prodForm.elements.is_featured.checked,
      short_desc: prodForm.elements.short_desc.value.trim(),
      how_to_use: prodForm.elements.how_to_use.value.trim(),
      image_path: imagePath,
      cloudinary_id: prodForm.elements.cloudinary_id.value.trim(),
      image_alt: prodForm.elements.image_alt.value.trim() || title,
    };

    const isEdit = Boolean(prodState.editingId);
    const url = isEdit ? `/api/admin/products/${prodState.editingId}` : '/api/admin/products';
    const method = isEdit ? 'PUT' : 'POST';

    if (prodDrawerSave) {
      prodDrawerSave.disabled = true;
      prodDrawerSave.textContent = isEdit ? 'Saving…' : 'Adding…';
    }

    try {
      const res = await fetch(url, {
        method,
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        showDrawerAlert(data.message || 'Could not save product.');
        return;
      }
      closeProductDrawer();
      if (!isEdit) prodState.page = 1;
      await loadAdminProducts();
      loadOverviewSilently();
    } catch (_) {
      showDrawerAlert('Network error while saving product.');
    } finally {
      if (prodDrawerSave) {
        prodDrawerSave.disabled = false;
        prodDrawerSave.textContent = isEdit ? 'Save Changes' : 'Save Product';
      }
    }
  });

  // ---------- Starter Bundles — Two-Pane Studio Curation Workbench ----------
  function showWbAlert(msg) {
    if (!wbAlertEl) return;
    if (!msg) {
      wbAlertEl.hidden = true;
      wbAlertEl.textContent = '';
      return;
    }
    wbAlertEl.textContent = msg;
    wbAlertEl.hidden = false;
  }

  function showWbStatusPill(text, isSaved) {
    if (!wbStatusPill) return;
    clearTimeout(bndState.savedTimer);
    if (!text) {
      wbStatusPill.hidden = true;
      return;
    }
    wbStatusPill.textContent = text;
    wbStatusPill.classList.toggle('is-saved', Boolean(isSaved));
    wbStatusPill.hidden = false;
    if (isSaved) {
      bndState.savedTimer = setTimeout(() => {
        if (!bndState.isDirty) wbStatusPill.hidden = true;
      }, 2800);
    }
  }

  async function ensureCatalogueCache() {
    if (bndState.catalogueCache.length && bndState.categoriesCache.length) return;
    if (!state.overview?.catalogue?.products?.length) {
      try {
        const res = await fetch('/api/admin/overview', {
          method: 'GET',
          credentials: 'same-origin',
          cache: 'no-store',
        });
        const data = await res.json();
        if (res.ok && data.ok && data.overview) {
          state.overview = data.overview;
        }
      } catch (_) {
        // Ignore transient failure
      }
    }
    const ovCat = state.overview?.catalogue;
    if (ovCat?.products?.length) {
      bndState.catalogueCache = ovCat.products.map((p) => ({
        product_id: p.id,
        title: p.title,
        price_bdt: Number(p.price || 0),
        image_path: p.imagePath || '',
        category_slug: p.category || '',
        category_name: p.categoryLabel || '',
        in_stock: Boolean(p.inStock),
        level: p.level || 'beginner',
      }));
    }
    if (ovCat?.categories?.length) {
      bndState.categoriesCache = ovCat.categories.map((c) => ({
        slug: c.slug,
        label: c.label,
      }));
    }
    if (wbShelfCat && bndState.categoriesCache.length) {
      const prev = bndState.shelfCat || 'all';
      wbShelfCat.innerHTML =
        '<option value="all">All Collections</option>' +
        bndState.categoriesCache.map((c) => `<option value="${esc(c.slug)}">${esc(c.label)}</option>`).join('');
      wbShelfCat.value = prev;
    }
  }

  async function loadAdminBundles(preferredId) {
    if (!wbRailList) return;
    try {
      const res = await fetch('/api/admin/bundles', {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
      });
      if (res.status === 401) {
        window.location.replace('/login?reason=restricted');
        return;
      }
      const data = await res.json();
      if (!data || !data.ok) return;
      bndState.bundles = data.items || [];
      bndState.summary = data.summary || null;

      const sbEl = document.querySelector('[data-sb-bundles]');
      if (sbEl) sbEl.textContent = bndState.bundles.length;
      if (wbRailMeta) {
        const pieces = bndState.summary?.totalBundledPieces ?? 0;
        wbRailMeta.textContent = `${bndState.bundles.length} ${bndState.bundles.length === 1 ? 'tier' : 'tiers'} · ${pieces} pieces`;
      }

      await ensureCatalogueCache();

      let nextId = preferredId;
      if (nextId === undefined) {
        if (bndState.activeId === 'new') {
          nextId = 'new';
        } else if (bndState.bundles.some((b) => b.bundle_id === bndState.activeId)) {
          nextId = bndState.activeId;
        } else {
          nextId = bndState.bundles.length ? bndState.bundles[0].bundle_id : 'new';
        }
      }
      selectBundleInWorkbench(nextId, false);
    } catch (_) {
      // Keep current state on transient failure
    }
  }

  function renderWorkbenchRail() {
    if (!wbRailList) return;
    wbRailList.innerHTML = bndState.bundles
      .map((b) => {
        const active = bndState.activeId === b.bundle_id;
        const dotCls = b.piece_count === 0 ? 'is-empty' : b.all_in_stock ? '' : 'is-oos';
        const thumbs = b.items.slice(0, 4);
        const extra = b.items.length - thumbs.length;
        const displaySum = b.piece_count > 0 ? b.actual_total_bdt : b.target_budget;
        return `
          <button type="button" class="wb-folio ${active ? 'is-active' : ''}" data-wb-select="${b.bundle_id}">
            <div class="wb-folio-top">
              <span class="wb-folio-tier">${esc(b.tier_label)}</span>
              <span class="wb-folio-dot ${dotCls}" title="${b.all_in_stock ? 'All in stock' : b.piece_count === 0 ? 'Empty basket' : 'Has out-of-stock item'}"></span>
            </div>
            <h3 class="wb-folio-title">${esc(b.title)}</h3>
            <div class="wb-folio-foot">
              <div class="wb-mini-thumbs">
                ${thumbs.map((it) => `<img src="${esc(it.image_path)}" alt="${esc(it.title)}" loading="lazy">`).join('')}
                ${extra > 0 ? `<span class="wb-mini-more">+${extra}</span>` : ''}
              </div>
              <span class="wb-folio-price">${money(displaySum)}</span>
            </div>
          </button>`;
      })
      .join('');

    wbRailList.querySelectorAll('[data-wb-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectBundleInWorkbench(Number(btn.dataset.wbSelect), false);
      });
    });

    if (wbNewDraftBtn) {
      wbNewDraftBtn.classList.toggle('is-active', bndState.activeId === 'new');
    }
  }

  function selectBundleInWorkbench(idOrNew, focusTitle) {
    showWbAlert('');
    bndState.activeId = idOrNew;
    bndState.isDirty = false;

    if (idOrNew === 'new') {
      bndState.slugTouched = false;
      bndState.draft = {
        bundle_id: null,
        title: '',
        slug: '',
        tier_label: `Tier 0${bndState.bundles.length + 1} · Custom`,
        target_budget: 1500,
        description: '',
        items: [],
      };
      if (wbModeTag) wbModeTag.textContent = 'New Tier Draft';
      if (wbSaveBtn) wbSaveBtn.textContent = 'Create Bundle';
      if (wbDeleteBtn) wbDeleteBtn.hidden = true;
      if (wbResetBtn) {
        wbResetBtn.textContent = 'Discard Draft';
        wbResetBtn.hidden = !bndState.bundles.length;
      }
    } else {
      const found = bndState.bundles.find((b) => b.bundle_id === Number(idOrNew)) || bndState.bundles[0];
      if (!found) {
        selectBundleInWorkbench('new', focusTitle);
        return;
      }
      bndState.activeId = found.bundle_id;
      bndState.slugTouched = true;
      bndState.draft = {
        ...found,
        items: (found.items || []).map((it) => ({ ...it })),
      };
      if (wbModeTag) wbModeTag.textContent = `Tier Folio #${found.bundle_id}`;
      if (wbSaveBtn) wbSaveBtn.textContent = 'Save Changes';
      if (wbDeleteBtn) wbDeleteBtn.hidden = false;
      if (wbResetBtn) {
        wbResetBtn.textContent = 'Reset';
        wbResetBtn.hidden = true;
      }
    }

    if (wbForm && bndState.draft) {
      wbForm.elements.title.value = bndState.draft.title || '';
      wbForm.elements.slug.value = bndState.draft.slug || '';
      wbForm.elements.tier_label.value = bndState.draft.tier_label || '';
      wbForm.elements.target_budget.value = Number(bndState.draft.target_budget || 0);
      wbForm.elements.description.value = bndState.draft.description || '';
    }

    showWbStatusPill('', false);
    renderWorkbenchRail();
    renderWorkbenchBasket();
    renderWorkbenchShelf();
    updateLiveMeterAndDirty(false);

    if (focusTitle) {
      setTimeout(() => wbForm?.elements.title?.focus(), 40);
    }
  }

  function updateLiveMeterAndDirty(markDirty) {
    if (!bndState.draft || !wbForm) return;
    if (markDirty) {
      bndState.isDirty = true;
      showWbStatusPill('Unsaved edits', false);
      if (wbResetBtn) wbResetBtn.hidden = false;
    }

    const items = bndState.draft.items || [];
    const sum = items.reduce((s, it) => s + Number(it.price_bdt || 0), 0);
    const target = Math.max(0, Number(wbForm.elements.target_budget.value || 0));
    const pct = target > 0 ? Math.min(100, Math.round((sum / target) * 100)) : sum > 0 ? 100 : 0;
    const diff = sum - target;

    if (wbSumEl) wbSumEl.textContent = money(sum);
    if (wbMeterFill) {
      wbMeterFill.style.width = `${pct}%`;
      wbMeterFill.classList.toggle('is-over', target > 0 && sum > target);
    }
    if (wbBudgetNote) {
      if (target === 0 && sum === 0) wbBudgetNote.textContent = 'Set a target budget';
      else if (diff === 0) wbBudgetNote.textContent = 'Matches target budget';
      else if (diff < 0) wbBudgetNote.textContent = `${money(Math.abs(diff))} under target`;
      else wbBudgetNote.textContent = `+${money(diff)} over target`;
    }
    if (wbStockLine) {
      const oos = items.filter((it) => !it.in_stock).length;
      if (!items.length) {
        wbStockLine.className = 'wb-stock-line';
        wbStockLine.textContent = 'Empty basket — add pieces from shelf';
      } else if (oos === 0) {
        wbStockLine.className = 'wb-stock-line is-ok';
        wbStockLine.textContent = `All ${items.length} pieces in stock`;
      } else {
        wbStockLine.className = 'wb-stock-line is-oos';
        wbStockLine.textContent = `${oos} of ${items.length} out of stock`;
      }
    }
  }

  function renderWorkbenchBasket() {
    if (!wbBasketList || !wbBasketCount || !bndState.draft) return;
    const items = bndState.draft.items || [];
    wbBasketCount.textContent = `${items.length} ${items.length === 1 ? 'piece' : 'pieces'}`;

    if (!items.length) {
      wbBasketList.innerHTML =
        '<li class="wb-basket-empty">This basket is empty. Pick pieces from the studio shelf on the right to start curating.</li>';
      return;
    }

    wbBasketList.innerHTML = items
      .map(
        (it, idx) => `
        <li class="wb-basket-item">
          <img src="${esc(it.image_path || '')}" alt="${esc(it.title)}" loading="lazy">
          <div class="wb-item-info">
            <strong>${esc(it.title)}</strong>
            <span class="${it.in_stock ? '' : 'is-oos'}">${esc(it.category_name || '')} &middot; ${money(it.price_bdt)}${it.in_stock ? '' : ' · Out of stock'}</span>
          </div>
          <div class="wb-item-btns">
            <button type="button" class="bnd-mini-btn" data-wb-move="up" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''} aria-label="Move up">&uarr;</button>
            <button type="button" class="bnd-mini-btn" data-wb-move="down" data-idx="${idx}" ${idx === items.length - 1 ? 'disabled' : ''} aria-label="Move down">&darr;</button>
            <button type="button" class="bnd-mini-btn bnd-mini-btn--del" data-wb-rm="${idx}" aria-label="Remove piece">&times;</button>
          </div>
        </li>`
      )
      .join('');

    wbBasketList.querySelectorAll('[data-wb-move]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const target = btn.dataset.wbMove === 'up' ? idx - 1 : idx + 1;
        const arr = bndState.draft.items;
        if (target < 0 || target >= arr.length) return;
        const tmp = arr[idx];
        arr[idx] = arr[target];
        arr[target] = tmp;
        renderWorkbenchBasket();
        updateLiveMeterAndDirty(true);
      });
    });

    wbBasketList.querySelectorAll('[data-wb-rm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        bndState.draft.items.splice(Number(btn.dataset.wbRm), 1);
        renderWorkbenchBasket();
        renderWorkbenchShelf();
        updateLiveMeterAndDirty(true);
      });
    });
  }

  function renderWorkbenchShelf() {
    if (!wbShelfList || !wbShelfCount || !bndState.draft) return;
    const chosenIds = new Set((bndState.draft.items || []).map((x) => Number(x.product_id)));
    const q = bndState.shelfSearch.trim().toLowerCase();
    const cat = bndState.shelfCat || 'all';

    const matches = bndState.catalogueCache.filter((p) => {
      const catOk = cat === 'all' || p.category_slug === cat;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.category_name || '').toLowerCase().includes(q) ||
        String(p.product_id) === q.replace(/^#/, '');
      return catOk && qOk;
    });

    wbShelfCount.textContent = `${matches.length} ${matches.length === 1 ? 'piece' : 'pieces'}`;
    const shown = matches.slice(0, 30);

    if (!shown.length) {
      wbShelfList.innerHTML = '<p class="wb-basket-empty" style="padding:20px 12px;">No matching pieces found.</p>';
      return;
    }

    wbShelfList.innerHTML = shown
      .map((p) => {
        const added = chosenIds.has(Number(p.product_id));
        return `
          <div class="wb-shelf-item">
            <img src="${esc(p.image_path || '')}" alt="${esc(p.title)}" loading="lazy">
            <div class="wb-item-info">
              <strong>${esc(p.title)}</strong>
              <span class="${p.in_stock ? '' : 'is-oos'}">${esc(p.category_name)} &middot; ${money(p.price_bdt)}${p.in_stock ? '' : ' · OOS'}</span>
            </div>
            <button type="button" class="bnd-pick-add" data-wb-add="${p.product_id}" ${added ? 'disabled' : ''}>${added ? 'In basket' : '+ Add'}</button>
          </div>`;
      })
      .join('');

    wbShelfList.querySelectorAll('[data-wb-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = Number(btn.dataset.wbAdd);
        const found = bndState.catalogueCache.find((x) => Number(x.product_id) === pid);
        if (!found || chosenIds.has(pid)) return;
        bndState.draft.items.push({ ...found });
        renderWorkbenchBasket();
        renderWorkbenchShelf();
        updateLiveMeterAndDirty(true);
      });
    });
  }

  function openDeleteBundleModal(bnd) {
    openModal(
      `Remove Bundle #${bnd.bundle_id}`,
      'Delete starter bundle?',
      `
        <p style="margin:0 0 10px; font-size:0.92rem; color:var(--ink);"><strong>${esc(bnd.title)}</strong> (${esc(bnd.tier_label)})</p>
        <p style="margin:0; font-size:0.89rem; color:var(--muted);">Deleting this tier removes the bundle grouping from Oracle. The ${bnd.piece_count} individual products inside it stay safe in your catalogue.</p>
        <div class="modal-confirm-actions">
          <button type="button" class="pill-btn" data-confirm-cancel>Cancel</button>
          <button type="button" class="danger-btn" data-confirm-del-bnd="${bnd.bundle_id}">Delete Bundle</button>
        </div>
      `
    );

    modalBody?.querySelector('[data-confirm-cancel]')?.addEventListener('click', closeModal);
    modalBody?.querySelector('[data-confirm-del-bnd]')?.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      btn.textContent = 'Deleting…';
      try {
        const res = await fetch(`/api/admin/bundles/${bnd.bundle_id}`, {
          method: 'DELETE',
          credentials: 'same-origin',
        });
        const data = await res.json();
        if (res.ok && data.ok) {
          closeModal();
          bndState.bundles = data.items || [];
          bndState.summary = data.summary || null;
          const nextId = bndState.bundles.length ? bndState.bundles[0].bundle_id : 'new';
          await loadAdminBundles(nextId);
          loadOverviewSilently();
        } else {
          btn.disabled = false;
          btn.textContent = 'Delete Bundle';
        }
      } catch (_) {
        btn.disabled = false;
        btn.textContent = 'Delete Bundle';
      }
    });
  }

  // Bind Starter Bundles Workbench events
  addBundleBtn?.addEventListener('click', () => selectBundleInWorkbench('new', true));
  wbNewDraftBtn?.addEventListener('click', () => selectBundleInWorkbench('new', true));

  wbDeleteBtn?.addEventListener('click', () => {
    const cur = bndState.bundles.find((b) => b.bundle_id === bndState.activeId);
    if (cur) openDeleteBundleModal(cur);
  });

  wbResetBtn?.addEventListener('click', () => {
    if (bndState.activeId === 'new') {
      const fallback = bndState.bundles.length ? bndState.bundles[0].bundle_id : 'new';
      selectBundleInWorkbench(fallback, false);
    } else {
      selectBundleInWorkbench(bndState.activeId, false);
    }
  });

  document.querySelector('[data-wb-match-target]')?.addEventListener('click', () => {
    if (!wbForm || !bndState.draft) return;
    const sum = (bndState.draft.items || []).reduce((s, x) => s + Number(x.price_bdt || 0), 0);
    wbForm.elements.target_budget.value = Math.round(sum);
    updateLiveMeterAndDirty(true);
  });

  wbShelfSearch?.addEventListener('input', () => {
    bndState.shelfSearch = wbShelfSearch.value;
    renderWorkbenchShelf();
  });

  wbShelfCat?.addEventListener('change', () => {
    bndState.shelfCat = wbShelfCat.value || 'all';
    renderWorkbenchShelf();
  });

  if (wbForm) {
    wbForm.elements.title?.addEventListener('input', () => {
      if (bndState.activeId === 'new' && !bndState.slugTouched && wbForm.elements.slug) {
        wbForm.elements.slug.value = slugifyLocal(wbForm.elements.title.value).slice(0, 80);
      }
      updateLiveMeterAndDirty(true);
    });
    wbForm.elements.slug?.addEventListener('input', () => {
      bndState.slugTouched = true;
      updateLiveMeterAndDirty(true);
    });
    wbForm.elements.tier_label?.addEventListener('input', () => updateLiveMeterAndDirty(true));
    wbForm.elements.target_budget?.addEventListener('input', () => updateLiveMeterAndDirty(true));
    wbForm.elements.description?.addEventListener('input', () => updateLiveMeterAndDirty(true));

    wbForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      showWbAlert('');
      if (!bndState.draft) return;

      const title = wbForm.elements.title.value.trim();
      const tierLabel = wbForm.elements.tier_label.value.trim();
      const targetBudget = Number(wbForm.elements.target_budget.value);
      const slug = slugifyLocal(wbForm.elements.slug.value.trim() || title).slice(0, 80);
      const description = wbForm.elements.description.value.trim();

      if (!title || !tierLabel || !Number.isFinite(targetBudget) || targetBudget < 0 || !slug) {
        showWbAlert('Please enter a Bundle Title, Tier Label, and valid Target Budget.');
        return;
      }

      const isNew = bndState.activeId === 'new';
      const url = isNew ? '/api/admin/bundles' : `/api/admin/bundles/${bndState.activeId}`;
      const method = isNew ? 'POST' : 'PUT';

      if (wbSaveBtn) {
        wbSaveBtn.disabled = true;
        wbSaveBtn.textContent = isNew ? 'Creating…' : 'Saving…';
      }

      try {
        const res = await fetch(url, {
          method,
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title,
            slug,
            tier_label: tierLabel,
            target_budget: targetBudget,
            description,
            product_ids: (bndState.draft.items || []).map((x) => Number(x.product_id)),
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          showWbAlert(data.message || 'Could not save starter bundle.');
          return;
        }
        const savedId = isNew ? data.bundle_id : bndState.activeId;
        await loadAdminBundles(savedId);
        showWbStatusPill('Saved to Oracle ✓', true);
        loadOverviewSilently();
      } catch (_) {
        showWbAlert('Network error while saving starter bundle.');
      } finally {
        if (wbSaveBtn) {
          wbSaveBtn.disabled = false;
          wbSaveBtn.textContent = bndState.activeId === 'new' ? 'Create Bundle' : 'Save Changes';
        }
      }
    });
  }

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
