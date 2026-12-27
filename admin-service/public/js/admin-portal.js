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
  const ordersPanel = document.querySelector('[data-view-panel="orders"]');
  const customersPanel = document.querySelector('[data-view-panel="customers"]');
  const couponsPanel = document.querySelector('[data-view-panel="coupons"]');
  const journalPanel = document.querySelector('[data-view-panel="journal"]');
  const reviewsPanel = document.querySelector('[data-view-panel="reviews"]');
  const feedbackPanel = document.querySelector('[data-view-panel="feedback"]');
  const previewPanel = document.querySelector('[data-view-panel="module-preview"]');
  const backOverviewBtn = document.querySelector('[data-back-overview]');
  const addProductBtn = document.querySelector('[data-open-add-product]');
  const addBundleBtn = document.querySelector('[data-open-add-bundle]');
  const refreshOrdersBtn = document.querySelector('[data-refresh-orders]');
  const addCustomerBtn = document.querySelector('[data-open-add-customer]');
  const addCouponBtn = document.querySelector('[data-open-add-coupon]');
  const addJournalBtn = document.querySelector('[data-open-add-journal]');
  const addFaqBtn = document.querySelector('[data-open-add-faq]');
  const addFeedbackBtn = document.querySelector('[data-open-add-feedback]');

  const jnSummaryLine = document.querySelector('[data-jn-summary-line]');
  const jnTopicTabs = document.querySelector('[data-jn-topic-tabs]');
  const jnSearchInput = document.querySelector('[data-jn-search]');
  const jnSortSelect = document.querySelector('[data-jn-sort]');
  const jnShelfEl = document.querySelector('[data-jn-shelf]');
  const jnComposeBtn = document.querySelector('[data-jn-compose]');
  const jnEmpty = document.querySelector('[data-jn-empty]');
  const jnResetBtn = document.querySelector('[data-jn-reset]');
  const jnRangeLabel = document.querySelector('[data-jn-range-label]');
  const jnStagePill = document.querySelector('[data-jn-stage-pill]');
  const jnStageActions = document.querySelector('[data-jn-stage-actions]');
  const jnPreviewPane = document.querySelector('[data-jn-preview-pane]');
  const jnEditorPane = document.querySelector('[data-jn-editor-pane]');
  const jnModeBtns = document.querySelectorAll('[data-jn-mode]');
  const jnForm = document.querySelector('[data-jn-form]');
  const jnAlert = document.querySelector('[data-jn-alert]');
  const jnCancelBtn = document.querySelector('[data-jn-cancel]');
  const jnSaveBtn = document.querySelector('[data-jn-save]');
  const jnDeleteBtn = document.querySelector('[data-jn-delete]');
  const jnFile = document.querySelector('[data-jn-file]');
  const jnImgUrl = document.querySelector('[data-jn-img-url]');
  const jnPreview = document.querySelector('[data-jn-preview]');
  const jnPlaceholder = document.querySelector('[data-jn-placeholder]');
  const jnUploadStatus = document.querySelector('[data-jn-upload-status]');
  const jnWordCount = document.querySelector('[data-jn-word-count]');

  const jnState = {
    items: [],
    summary: { total: 0, published: 0, drafts: 0, avgReadMin: 0, totalReadMin: 0, categoryCount: 0, categories: [] },
    status: 'all',
    cat: 'all',
    sort: 'newest',
    search: '',
    selectedId: null,
    editingId: null,
    mode: 'preview',
    isDirty: false,
    slugTouched: false,
  };

  const cpnWorkspace = document.querySelector('[data-cpn-workspace]');
  const cpnSearchInput = document.querySelector('[data-cpn-search]');
  const cpnTypeSelect = document.querySelector('[data-cpn-type]');
  const cpnSortSelect = document.querySelector('[data-cpn-sort]');
  const cpnTableWrap = document.querySelector('[data-cpn-table-wrap]');
  const cpnTbody = document.querySelector('[data-cpn-tbody]');
  const cpnEmpty = document.querySelector('[data-cpn-empty]');
  const cpnResetBtn = document.querySelector('[data-cpn-reset]');
  const cpnRangeLabel = document.querySelector('[data-cpn-range-label]');
  const cpnOverviewCard = document.querySelector('[data-cpn-overview]');
  const cpnOverviewClose = document.querySelector('[data-cpn-overview-close]');
  const cpnDrawer = document.querySelector('[data-cpn-drawer]');
  const cpnForm = document.querySelector('[data-cpn-form]');
  const cpnFormType = document.querySelector('[data-cpn-form-type]');
  const cpnValField = document.querySelector('[data-cpn-val-field]');
  const cpnValLabel = document.querySelector('[data-cpn-val-label]');
  const cpnCapField = document.querySelector('[data-cpn-cap-field]');
  const cpnGenBtn = document.querySelector('[data-cpn-generate]');
  const cpnAlert = document.querySelector('[data-cpn-alert]');
  const cpnDeleteBtn = document.querySelector('[data-cpn-delete]');
  const cpnSaveBtn = document.querySelector('[data-cpn-save]');

  const cpnState = {
    items: [],
    summary: { total: 0, active: 0, pausedOrExpired: 0, totalRedemptions: 0, totalSavingsBdt: 0 },
    status: 'all',
    type: 'all',
    sort: 'newest',
    search: '',
    selectedId: null,
    editingId: null,
  };

  const custWorkspace = document.querySelector('[data-cust-workspace]');
  const custSearchInput = document.querySelector('[data-cust-search]');
  const custRoleSelect = document.querySelector('[data-cust-role]');
  const custStatusSelect = document.querySelector('[data-cust-status]');
  const custSortSelect = document.querySelector('[data-cust-sort]');
  const custMemberFilters = document.querySelector('[data-cust-member-filters]');
  const custSubForm = document.querySelector('[data-cust-sub-form]');
  const custSubEmailInput = document.querySelector('[data-cust-sub-email]');
  const custMembersView = document.querySelector('[data-cust-members-view]');
  const custSubsView = document.querySelector('[data-cust-subs-view]');
  const custTableWrap = document.querySelector('[data-cust-table-wrap]');
  const custTbody = document.querySelector('[data-cust-tbody]');
  const custRangeLabel = document.querySelector('[data-cust-range-label]');
  const custEmpty = document.querySelector('[data-cust-empty]');
  const custResetBtn = document.querySelector('[data-cust-reset]');
  const custOverviewCard = document.querySelector('[data-cust-overview]');
  const custOverviewClose = document.querySelector('[data-cust-overview-close]');
  const custSubsWrap = document.querySelector('[data-cust-subs-wrap]');
  const custSubsTbody = document.querySelector('[data-cust-subs-tbody]');
  const custSubsEmpty = document.querySelector('[data-cust-subs-empty]');
  const custDrawer = document.querySelector('[data-cust-drawer]');
  const custForm = document.querySelector('[data-cust-form]');
  const custAlert = document.querySelector('[data-cust-alert]');
  const custPwLabel = document.querySelector('[data-cust-pw-label]');
  const custDeleteBtn = document.querySelector('[data-cust-delete]');
  const custSaveBtn = document.querySelector('[data-cust-save]');

  const custState = {
    items: [],
    subscribers: [],
    summary: {
      total: 0,
      customers: 0,
      team: 0,
      active: 0,
      suspended: 0,
      joined30d: 0,
      subscribers: 0,
      skills: { beginner: 0, intermediate: 0, advanced: 0 },
      totalSpendBdt: 0,
    },
    activeTab: 'members',
    search: '',
    role: 'all',
    status: 'all',
    sort: 'newest',
    selectedId: null,
    editingId: null,
  };

  const ordSearchInput = document.querySelector('[data-ord-search]');
  const ordZoneSelect = document.querySelector('[data-ord-zone]');
  const ordPaySelect = document.querySelector('[data-ord-payment]');
  const ordGiftOnlyBtn = document.querySelector('[data-ord-gift-only]');
  const ordGiftCountEl = document.querySelector('[data-ord-gift-count]');
  const ordTableWrap = document.querySelector('[data-ord-table-wrap]');
  const ordTbody = document.querySelector('[data-ord-tbody]');
  const ordZeroState = document.querySelector('[data-ord-zero-state]');
  const ordFilterEmpty = document.querySelector('[data-ord-filter-empty]');
  const ordResetBtn = document.querySelector('[data-ord-reset]');
  const ordShowingEl = document.querySelector('[data-ord-showing]');
  const ordSlipEmpty = document.querySelector('[data-ord-slip-empty]');
  const ordSlipBody = document.querySelector('[data-ord-slip-body]');
  const ordSlipRef = document.querySelector('[data-slip-ref]');
  const ordSlipDate = document.querySelector('[data-slip-date]');
  const ordSlipStatus = document.querySelector('[data-slip-status]');
  const ordSlipPrintBtn = document.querySelector('[data-slip-print]');
  const ordSlipActions = document.querySelector('[data-slip-actions]');
  const ordSlipAlert = document.querySelector('[data-slip-alert]');
  const ordSlipNoteBox = document.querySelector('[data-slip-note-box]');
  const ordSlipMeta = document.querySelector('[data-slip-meta]');
  const ordSlipItemCount = document.querySelector('[data-slip-item-count]');
  const ordSlipItems = document.querySelector('[data-slip-items]');
  const ordSlipSubtotal = document.querySelector('[data-slip-subtotal]');
  const ordSlipDelivery = document.querySelector('[data-slip-delivery]');
  const ordSlipTotal = document.querySelector('[data-slip-total]');

  const ordState = {
    orders: [],
    summary: {
      total: 0,
      processing: 0,
      onTheWay: 0,
      delivered: 0,
      cancelled: 0,
      giftCount: 0,
      netRevenueBdt: 0,
    },
    stage: 'ALL',
    zone: 'all',
    payment: 'all',
    giftOnly: false,
    search: '',
    selectedId: null,
    selectedRef: null,
  };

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
      if (res.status === 401) {
        window.location.replace('/login?reason=restricted');
        return;
      }
      if (!res.ok) {
        return;
      }
      const data = await res.json();
      if (!data || !data.ok || !data.overview) {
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
      // Keep page open instead of looping redirects when backend/DB is temporarily unavailable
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
    setTxt('[data-sb-orders]', Number(ov.ranges?.all?.fulfilment?.processing || 0));
    setTxt('[data-sb-users]', ov.ranges.all.usersTotal);
    setTxt('[data-sb-coupons]', Number(ov.pulse?.activeCouponsCount || 0));
    setTxt('[data-sb-journal]', Number(ov.pulse?.journalCount || 0));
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
      const anyOverlay =
        (modalBackdrop && !modalBackdrop.hidden) ||
        (prodDrawer && !prodDrawer.hidden) ||
        (custDrawer && !custDrawer.hidden) ||
        (cpnDrawer && !cpnDrawer.hidden) ||
        (rqFaqDrawer && !rqFaqDrawer.hidden) ||
        (fbDrawer && !fbDrawer.hidden);
      closeModal();
      closeProductDrawer();
      closeCustomerDrawer();
      closeCouponDrawer();
      closeRqFaqDrawer();
      closeFbDrawer();
      if (!anyOverlay && custState.selectedId && state.activeNav === 'customers') {
        custState.selectedId = null;
        renderCustomersView();
      }
      if (!anyOverlay && cpnState.selectedId && state.activeNav === 'coupons') {
        cpnState.selectedId = null;
        renderCouponsTable();
      }
      if (lookupPopover) lookupPopover.hidden = true;
    }
    if (e.key === '/' && document.activeElement !== globalSearchInput && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
      e.preventDefault();
      globalSearchInput?.focus();
    }
  });

  function openOrderModal(ord) {
    const itemsHtml = (ord.items || [])
      .map(
        (it) => `
        <li>
          <span>${esc(it.title)} &times; ${it.qty || it.quantity || 1}</span>
          <strong>${money((it.price || it.unit_price_bdt || 0) * (it.qty || it.quantity || 1))}</strong>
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
          const ref = btn.dataset.hitOrder;
          lookupPopover.hidden = true;
          ordState.selectedRef = ref;
          switchNav('orders');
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
        { val: Number(ov.ranges?.all?.usersTotal || 0), label: 'Registered accounts' },
        { val: Number(ov.ranges?.['30d']?.usersNew || 0), label: 'Joined last 30 days' },
        { val: Number(ov.pulse?.newsletterCount || 0), label: 'Newsletter subscribers' },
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
    if (ordersPanel) ordersPanel.hidden = key !== 'orders';
    if (customersPanel) customersPanel.hidden = key !== 'customers';
    if (couponsPanel) couponsPanel.hidden = key !== 'coupons';
    if (journalPanel) journalPanel.hidden = key !== 'journal';
    if (reviewsPanel) reviewsPanel.hidden = key !== 'reviews';
    if (feedbackPanel) feedbackPanel.hidden = key !== 'feedback';
    if (addProductBtn) addProductBtn.hidden = key !== 'products';
    if (addBundleBtn) addBundleBtn.hidden = key !== 'bundles';
    if (refreshOrdersBtn) refreshOrdersBtn.hidden = key !== 'orders';
    if (addCustomerBtn) addCustomerBtn.hidden = key !== 'customers';
    if (addCouponBtn) addCouponBtn.hidden = key !== 'coupons';
    if (addJournalBtn) addJournalBtn.hidden = key !== 'journal';
    if (addFaqBtn) addFaqBtn.hidden = key !== 'reviews';
    if (addFeedbackBtn) addFeedbackBtn.hidden = key !== 'feedback';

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

    if (key === 'orders') {
      if (previewPanel) previewPanel.hidden = true;
      if (rangeGroup) rangeGroup.hidden = true;
      if (pageHeading) pageHeading.textContent = 'Orders & Dispatch';
      loadAdminOrders();
      return;
    }

    if (key === 'customers') {
      if (previewPanel) previewPanel.hidden = true;
      if (rangeGroup) rangeGroup.hidden = true;
      if (pageHeading) pageHeading.textContent = 'Customers';
      loadAdminCustomers();
      return;
    }

    if (key === 'coupons') {
      if (previewPanel) previewPanel.hidden = true;
      if (rangeGroup) rangeGroup.hidden = true;
      if (pageHeading) pageHeading.textContent = 'Coupons & Promos';
      loadAdminCoupons();
      return;
    }

    if (key === 'journal') {
      if (previewPanel) previewPanel.hidden = true;
      if (rangeGroup) rangeGroup.hidden = true;
      if (pageHeading) pageHeading.textContent = 'Journal & Guides';
      loadAdminJournal();
      return;
    }

    if (key === 'reviews') {
      if (previewPanel) previewPanel.hidden = true;
      if (rangeGroup) rangeGroup.hidden = true;
      if (pageHeading) pageHeading.textContent = 'Reviews & Q&A';
      loadAdminReviewsQna();
      return;
    }

    if (key === 'feedback') {
      if (previewPanel) previewPanel.hidden = true;
      if (rangeGroup) rangeGroup.hidden = true;
      if (pageHeading) pageHeading.textContent = 'Feedback Inbox';
      loadAdminFeedback();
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

  // ---------- Orders & Dispatch Desk Controller ----------
  function formatOrderDate(iso, withTime) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    const datePart = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    if (!withTime) return datePart;
    const timePart = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    return `${datePart} · ${timePart}`;
  }

  function showSlipAlert(msg) {
    if (!ordSlipAlert) return;
    if (!msg) {
      ordSlipAlert.hidden = true;
      ordSlipAlert.textContent = '';
      return;
    }
    ordSlipAlert.textContent = msg;
    ordSlipAlert.hidden = false;
  }

  function applyOrdersSummary(summary) {
    const s = summary || {};
    ordState.summary = {
      total: Number(s.total || 0),
      processing: Number(s.processing || 0),
      onTheWay: Number(s.onTheWay || 0),
      delivered: Number(s.delivered || 0),
      cancelled: Number(s.cancelled || 0),
      giftCount: Number(s.giftCount || 0),
      netRevenueBdt: Number(s.netRevenueBdt || 0),
    };

    const set = (sel, val) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = val;
    };

    set('[data-ord-stat="total"]', ordState.summary.total);
    set('[data-ord-stat="revenue"]', `${money(ordState.summary.netRevenueBdt)} net value`);
    set('[data-ord-stat="processing"]', ordState.summary.processing);
    set('[data-ord-stat="onTheWay"]', ordState.summary.onTheWay);
    set('[data-ord-stat="delivered"]', ordState.summary.delivered);
    set('[data-ord-stat="cancelled"]', ordState.summary.cancelled);
    set('[data-sb-orders]', ordState.summary.processing);
    if (ordGiftCountEl) ordGiftCountEl.textContent = String(ordState.summary.giftCount);

    document.querySelectorAll('[data-ord-stage]').forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.ordStage === ordState.stage);
    });
    if (ordGiftOnlyBtn) {
      ordGiftOnlyBtn.classList.toggle('is-active', ordState.giftOnly);
      ordGiftOnlyBtn.setAttribute('aria-pressed', String(ordState.giftOnly));
    }
  }

  function getFilteredOrders() {
    const q = (ordState.search || '').trim().toLowerCase();
    return ordState.orders.filter((o) => {
      if (ordState.stage !== 'ALL' && o.order_status !== ordState.stage) return false;
      if (ordState.zone !== 'all' && o.delivery_zone !== ordState.zone) return false;
      if (ordState.payment !== 'all' && o.payment_method !== ordState.payment) return false;
      if (ordState.giftOnly && !o.parcel_note?.is_gift) return false;
      if (q) {
        const hay = [
          o.order_ref,
          o.recipient_name,
          o.recipient_phone,
          o.recipient_email,
          o.area_city,
          o.street_address,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  async function loadAdminOrders(preferredOrderId) {
    if (!ordersPanel) return;
    if (refreshOrdersBtn) {
      refreshOrdersBtn.disabled = true;
    }
    showSlipAlert('');
    try {
      const res = await fetch('/api/admin/orders', {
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

      ordState.orders = Array.isArray(data.items) ? data.items : [];
      applyOrdersSummary(data.summary);

      if (preferredOrderId) {
        ordState.selectedId = Number(preferredOrderId);
        ordState.selectedRef = null;
      } else if (ordState.selectedRef) {
        const match = ordState.orders.find((o) => o.order_ref === ordState.selectedRef);
        if (match) ordState.selectedId = match.order_id;
        ordState.selectedRef = null;
      }

      renderOrdersDesk();
    } catch (_) {
      showSlipAlert('Could not reach Oracle orders desk right now.');
    } finally {
      if (refreshOrdersBtn) {
        refreshOrdersBtn.disabled = false;
      }
    }
  }

  function renderOrdersDesk() {
    if (!ordTbody) return;
    applyOrdersSummary(ordState.summary);

    const totalAll = ordState.summary.total;
    const filtered = getFilteredOrders();

    if (totalAll === 0) {
      ordTbody.innerHTML = '';
      if (ordTableWrap) ordTableWrap.hidden = true;
      if (ordZeroState) ordZeroState.hidden = false;
      if (ordFilterEmpty) ordFilterEmpty.hidden = true;
      if (ordShowingEl) ordShowingEl.textContent = '0 parcels';
      ordState.selectedId = null;
      renderOrdersSlip(null);
      return;
    }

    if (ordZeroState) ordZeroState.hidden = true;

    if (!filtered.length) {
      ordTbody.innerHTML = '';
      if (ordTableWrap) ordTableWrap.hidden = true;
      if (ordFilterEmpty) ordFilterEmpty.hidden = false;
      if (ordShowingEl) ordShowingEl.textContent = `0 of ${totalAll} parcels`;
      ordState.selectedId = null;
      renderOrdersSlip(null);
      return;
    }

    if (ordTableWrap) ordTableWrap.hidden = false;
    if (ordFilterEmpty) ordFilterEmpty.hidden = true;
    if (ordShowingEl) {
      ordShowingEl.textContent =
        filtered.length === totalAll
          ? `${totalAll} ${totalAll === 1 ? 'parcel' : 'parcels'}`
          : `Showing ${filtered.length} of ${totalAll} parcels`;
    }

    if (!filtered.some((o) => o.order_id === ordState.selectedId)) {
      ordState.selectedId = filtered[0].order_id;
    }

    ordTbody.innerHTML = filtered
      .map((o) => {
        const selected = o.order_id === ordState.selectedId;
        const isGift = Boolean(o.parcel_note?.is_gift);
        return `
          <tr class="ord-queue-row ${selected ? 'is-selected' : ''}" data-ord-id="${o.order_id}" tabindex="0" aria-selected="${selected}">
            <td>
              <span class="ord-ref">#${esc(o.order_ref)}</span>
              <span class="ord-time">${esc(formatOrderDate(o.created_at, false))}</span>
            </td>
            <td>
              <span class="ord-cust">
                ${esc(o.recipient_name)}
                ${isGift ? '<span class="ord-gift-tag">Gift</span>' : ''}
              </span>
              <span class="ord-area">${esc(o.area_city)} &middot; ${o.item_count} ${o.item_count === 1 ? 'pc' : 'pcs'}</span>
            </td>
            <td class="ord-pay-cell">${esc(o.payment_method)}</td>
            <td class="ord-total">${money(o.total_bdt)}</td>
            <td>
              <span class="status-pill status-pill--${esc(o.order_status)}">${esc(formatStatusLabel(o.order_status))}</span>
            </td>
          </tr>`;
      })
      .join('');

    ordTbody.querySelectorAll('[data-ord-id]').forEach((row) => {
      const select = () => {
        const oid = Number(row.dataset.ordId);
        ordState.selectedId = oid;
        showSlipAlert('');
        ordTbody.querySelectorAll('[data-ord-id]').forEach((tr) => {
          const on = Number(tr.dataset.ordId) === oid;
          tr.classList.toggle('is-selected', on);
          tr.setAttribute('aria-selected', String(on));
        });
        const ord = ordState.orders.find((x) => x.order_id === oid) || null;
        renderOrdersSlip(ord);
      };
      row.addEventListener('click', select);
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          select();
        }
      });
    });

    const activeOrder = filtered.find((o) => o.order_id === ordState.selectedId) || null;
    renderOrdersSlip(activeOrder);
  }

  function renderOrdersSlip(ord) {
    if (!ordSlipEmpty || !ordSlipBody) return;
    if (!ord) {
      ordSlipEmpty.hidden = false;
      ordSlipBody.hidden = true;
      return;
    }

    ordSlipEmpty.hidden = true;
    ordSlipBody.hidden = false;

    if (ordSlipRef) ordSlipRef.textContent = `#${ord.order_ref}`;
    if (ordSlipDate) ordSlipDate.textContent = formatOrderDate(ord.created_at, true);
    if (ordSlipStatus) {
      ordSlipStatus.className = `status-pill status-pill--${ord.order_status}`;
      ordSlipStatus.textContent = formatStatusLabel(ord.order_status);
    }

    if (ordSlipActions) {
      let actionsHtml = '';
      if (ord.order_status === 'PROCESSING') {
        actionsHtml = `
          <button type="button" class="ord-act-btn ord-act-btn--primary" data-ord-transition="ON_THE_WAY">Dispatch Parcel &rarr;</button>
          <button type="button" class="ord-act-btn ord-act-btn--ghost" data-ord-transition="DELIVERED">Mark Delivered</button>
          <button type="button" class="ord-act-btn ord-act-btn--danger" data-ord-transition="CANCELLED">Cancel Order</button>`;
      } else if (ord.order_status === 'ON_THE_WAY') {
        actionsHtml = `
          <button type="button" class="ord-act-btn ord-act-btn--primary" data-ord-transition="DELIVERED">Mark Delivered &check;</button>
          <button type="button" class="ord-act-btn ord-act-btn--ghost" data-ord-transition="PROCESSING">Back to Processing</button>
          <button type="button" class="ord-act-btn ord-act-btn--danger" data-ord-transition="CANCELLED">Cancel Order</button>`;
      } else if (ord.order_status === 'DELIVERED') {
        actionsHtml = `
          <span class="ord-stage-chip ord-stage-chip--done">Delivered &amp; Completed &check;</span>
          <button type="button" class="ord-act-btn ord-act-btn--ghost" data-ord-transition="ON_THE_WAY">Move to On the Way</button>`;
      } else if (ord.order_status === 'CANCELLED') {
        actionsHtml = `
          <span class="ord-stage-chip ord-stage-chip--cancel">Cancelled &middot; Stock restored</span>
          <button type="button" class="ord-act-btn ord-act-btn--ghost" data-ord-transition="PROCESSING">Reopen Order</button>`;
      }
      ordSlipActions.innerHTML = actionsHtml;
      ordSlipActions.querySelectorAll('[data-ord-transition]').forEach((btn) => {
        btn.addEventListener('click', () => {
          transitionOrderStatus(ord.order_id, btn.dataset.ordTransition, btn);
        });
      });
    }

    if (ordSlipNoteBox) {
      const pn = ord.parcel_note || {};
      if (pn.note_kind && pn.note_kind !== 'none') {
        ordSlipNoteBox.hidden = false;
        ordSlipNoteBox.className = `ord-note-box ${pn.is_gift ? 'ord-note-box--gift' : 'ord-note-box--delivery'}`;
        ordSlipNoteBox.innerHTML = `
          <div class="ord-note-head">
            <strong>${pn.is_gift ? 'Gift Wrapping Note' : 'Delivery Instructions'}</strong>
            ${pn.hide_price ? '<span class="ord-note-badge">Hide prices on slip</span>' : ''}
          </div>
          ${pn.note_meta ? `<p class="ord-note-meta">${esc(pn.note_meta)}</p>` : ''}
          ${pn.note_message ? `<p class="ord-note-msg">&ldquo;${esc(pn.note_message)}&rdquo;</p>` : ''}`;
      } else {
        ordSlipNoteBox.hidden = true;
        ordSlipNoteBox.innerHTML = '';
      }
    }

    if (ordSlipMeta) {
      const zoneText = ord.delivery_zone === 'outside' ? 'Outside Dhaka' : 'Inside Dhaka';
      const fullAddr = [ord.street_address, ord.area_city, ord.postcode].filter(Boolean).join(', ');
      ordSlipMeta.innerHTML = `
        <div class="ord-meta-item">
          <span>Recipient</span>
          <strong>${esc(ord.recipient_name)}</strong>
          <small>${esc(ord.recipient_phone)}</small>
        </div>
        <div class="ord-meta-item">
          <span>Email</span>
          <strong>${esc(ord.recipient_email || '—')}</strong>
        </div>
        <div class="ord-meta-item">
          <span>Delivery Zone</span>
          <strong>${esc(zoneText)}</strong>
        </div>
        <div class="ord-meta-item">
          <span>Payment</span>
          <strong>${esc(ord.payment_method)}</strong>
          ${ord.wallet_sender_phone ? `<small>Sender: ${esc(ord.wallet_sender_phone)}</small>` : ''}
        </div>
        <div class="ord-meta-item ord-meta-item--full">
          <span>Street &amp; Area</span>
          <strong>${esc(fullAddr)}</strong>
        </div>`;
    }

    const lineItems = Array.isArray(ord.items) ? ord.items : [];
    const totalUnits = Number(ord.item_count || lineItems.reduce((s, x) => s + Number(x.quantity || 0), 0));
    if (ordSlipItemCount) {
      ordSlipItemCount.textContent = `${totalUnits} ${totalUnits === 1 ? 'piece' : 'pieces'}`;
    }

    if (ordSlipItems) {
      ordSlipItems.innerHTML = lineItems
        .map((it) => {
          const thumb = it.image_path
            ? `<img class="ord-slip-thumb" src="${esc(it.image_path)}" alt="${esc(it.title)}" loading="lazy">`
            : `<span class="ord-slip-thumb ord-slip-thumb--placeholder">${Number(it.quantity || 1)}&times;</span>`;
          const idTag = it.product_id ? `#${it.product_id} · ` : '';
          return `
            <li class="ord-slip-item">
              ${thumb}
              <div class="ord-slip-item-info">
                <strong>${esc(it.title)}</strong>
                <span>${idTag}${Number(it.quantity || 1)} &times; ${money(it.unit_price_bdt)}</span>
              </div>
              <span class="ord-slip-item-total">${money(it.line_total_bdt)}</span>
            </li>`;
        })
        .join('');
    }

    if (ordSlipSubtotal) ordSlipSubtotal.textContent = money(ord.subtotal_bdt);
    if (ordSlipDelivery) {
      ordSlipDelivery.textContent =
        Number(ord.delivery_fee_bdt || 0) === 0 ? 'Complimentary' : money(ord.delivery_fee_bdt);
    }
    const discRow = document.querySelector('[data-slip-discount-row]');
    const discCodeEl = document.querySelector('[data-slip-discount-code]');
    const discValEl = document.querySelector('[data-slip-discount]');
    const discAmt = Number(ord.discount_bdt || 0);
    if (discRow) {
      discRow.hidden = !(discAmt > 0 || ord.coupon_code);
      if (discCodeEl) discCodeEl.textContent = ord.coupon_code || 'PROMO';
      if (discValEl) discValEl.textContent = `− ${money(discAmt)}`;
    }
    if (ordSlipTotal) ordSlipTotal.textContent = money(ord.total_bdt);
  }

  async function transitionOrderStatus(orderId, nextStatus, triggerBtn) {
    if (!orderId || !nextStatus) return;
    showSlipAlert('');
    if (triggerBtn) triggerBtn.disabled = true;
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        showSlipAlert(data.message || 'Could not update parcel status.');
        if (triggerBtn) triggerBtn.disabled = false;
        return;
      }

      if (Array.isArray(data.items)) {
        ordState.orders = data.items;
      }
      if (data.summary) {
        ordState.summary = data.summary;
      }
      ordState.selectedId = orderId;
      renderOrdersDesk();
      loadOverviewSilently();
    } catch (_) {
      showSlipAlert('Network error while updating parcel status.');
      if (triggerBtn) triggerBtn.disabled = false;
    }
  }

  function printPackingSlip(ord) {
    if (!ord) return;
    const hidePrice = Boolean(ord.parcel_note?.hide_price);
    const pn = ord.parcel_note || {};
    const zoneText = ord.delivery_zone === 'outside' ? 'Outside Dhaka' : 'Inside Dhaka';
    const fullAddr = [ord.street_address, ord.area_city, ord.postcode].filter(Boolean).join(', ');
    const rowsHtml = (ord.items || [])
      .map(
        (it) => `
        <tr>
          <td style="padding:8px 6px;border-bottom:1px solid #eadfd9;">${esc(it.title)}${it.product_id ? ` <span style="color:#8b7880;">(#${it.product_id})</span>` : ''}</td>
          <td style="padding:8px 6px;border-bottom:1px solid #eadfd9;text-align:center;">${Number(it.quantity || 1)}</td>
          ${hidePrice ? '' : `<td style="padding:8px 6px;border-bottom:1px solid #eadfd9;text-align:right;">${money(it.line_total_bdt)}</td>`}
        </tr>`
      )
      .join('');

    const noteHtml =
      pn.note_kind && pn.note_kind !== 'none'
        ? `<div style="margin:18px 0;padding:12px 14px;border-left:3px solid ${pn.is_gift ? '#c77d83' : '#68465f'};background:#faf3f0;">
             <div style="font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#523449;margin-bottom:4px;">${pn.is_gift ? 'Gift Wrapping Card' : 'Delivery Instructions'}</div>
             ${pn.note_meta ? `<div style="font-size:12px;color:#6e5e65;margin-bottom:4px;">${esc(pn.note_meta)}</div>` : ''}
             ${pn.note_message ? `<div style="font-size:14px;font-style:italic;color:#2e222b;">&ldquo;${esc(pn.note_message)}&rdquo;</div>` : ''}
           </div>`
        : '';

    const totalsHtml = hidePrice
      ? `<p style="margin-top:16px;padding:10px 12px;background:#faf3f0;font-size:13px;font-weight:600;color:#68465f;text-align:center;">Gift Parcel &mdash; Prices Hidden</p>`
      : `<div style="margin-top:16px;text-align:right;font-size:14px;line-height:1.7;">
           <div>Subtotal: <strong>${money(ord.subtotal_bdt)}</strong></div>
           <div>Delivery: <strong>${Number(ord.delivery_fee_bdt || 0) === 0 ? 'Complimentary' : money(ord.delivery_fee_bdt)}</strong></div>
           ${Number(ord.discount_bdt || 0) > 0 ? `<div style="color:#285742;">Promo (${esc(ord.coupon_code || 'PROMO')}): <strong>&minus; ${money(ord.discount_bdt)}</strong></div>` : ''}
           <div style="font-size:18px;margin-top:6px;padding-top:8px;border-top:1px solid #d9c8c3;color:#523449;">Total: <strong>${money(ord.total_bdt)}</strong></div>
         </div>`;

    const win = window.open('', '_blank', 'width=760,height=860');
    if (!win) {
      showSlipAlert('Please allow pop-ups in your browser to print the packing slip.');
      return;
    }

    win.document.open();
    win.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Packing Slip #${esc(ord.order_ref)} — Sketchify</title>
</head>
<body style="font-family:Georgia,serif;color:#2e222b;max-width:660px;margin:32px auto;padding:0 24px;">
  <div style="display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #68465f;padding-bottom:14px;">
    <div>
      <div style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#c77d83;">Sketchify Dhaka Studio</div>
      <h1 style="margin:4px 0 0;font-size:26px;">Packing Slip</h1>
    </div>
    <div style="text-align:right;">
      <div style="font-size:18px;font-weight:700;color:#523449;">#${esc(ord.order_ref)}</div>
      <div style="font-size:12px;color:#6e5e65;">${esc(formatOrderDate(ord.created_at, true))}</div>
    </div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:20px 0;font-family:system-ui,sans-serif;font-size:13px;">
    <div>
      <div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#8b7880;margin-bottom:3px;">Deliver To</div>
      <strong>${esc(ord.recipient_name)}</strong><br>
      ${esc(ord.recipient_phone)}<br>
      ${esc(fullAddr)}
    </div>
    <div>
      <div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#8b7880;margin-bottom:3px;">Parcel Details</div>
      Zone: <strong>${esc(zoneText)}</strong><br>
      Payment: <strong>${esc(ord.payment_method)}</strong>${ord.wallet_sender_phone ? ` (${esc(ord.wallet_sender_phone)})` : ''}<br>
      Status: <strong>${esc(formatStatusLabel(ord.order_status))}</strong>
    </div>
  </div>
  ${noteHtml}
  <table style="width:100%;border-collapse:collapse;font-family:system-ui,sans-serif;font-size:13px;margin-top:12px;">
    <thead>
      <tr>
        <th style="text-align:left;padding:8px 6px;border-bottom:1px solid #68465f;font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#68465f;">Item</th>
        <th style="text-align:center;padding:8px 6px;border-bottom:1px solid #68465f;font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#68465f;">Qty</th>
        ${hidePrice ? '' : '<th style="text-align:right;padding:8px 6px;border-bottom:1px solid #68465f;font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#68465f;">Amount</th>'}
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
  ${totalsHtml}
</body>
</html>`);
    win.document.close();
    setTimeout(() => {
      win.focus();
      win.print();
    }, 250);
  }

  refreshOrdersBtn?.addEventListener('click', () => loadAdminOrders(ordState.selectedId));

  document.querySelectorAll('[data-ord-stage]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ordState.stage = btn.dataset.ordStage || 'ALL';
      renderOrdersDesk();
    });
  });

  ordSearchInput?.addEventListener('input', () => {
    ordState.search = ordSearchInput.value;
    renderOrdersDesk();
  });

  ordZoneSelect?.addEventListener('change', () => {
    ordState.zone = ordZoneSelect.value || 'all';
    renderOrdersDesk();
  });

  ordPaySelect?.addEventListener('change', () => {
    ordState.payment = ordPaySelect.value || 'all';
    renderOrdersDesk();
  });

  ordGiftOnlyBtn?.addEventListener('click', () => {
    ordState.giftOnly = !ordState.giftOnly;
    renderOrdersDesk();
  });

  ordResetBtn?.addEventListener('click', () => {
    ordState.stage = 'ALL';
    ordState.zone = 'all';
    ordState.payment = 'all';
    ordState.giftOnly = false;
    ordState.search = '';
    if (ordSearchInput) ordSearchInput.value = '';
    if (ordZoneSelect) ordZoneSelect.value = 'all';
    if (ordPaySelect) ordPaySelect.value = 'all';
    renderOrdersDesk();
  });

  ordSlipPrintBtn?.addEventListener('click', () => {
    const active = ordState.orders.find((o) => o.order_id === ordState.selectedId);
    if (active) printPackingSlip(active);
  });

  // ---------- Customers & Community Directory Controller ----------
  const BUDGET_LABELS = {
    under: 'Under Tk. 1,000',
    mid: 'Tk. 1,000 – 2,500',
    high: 'Tk. 2,500 – 5,000',
    over: 'Over Tk. 5,000',
  };

  function showCustAlert(msg) {
    if (!custAlert) return;
    if (!msg) {
      custAlert.hidden = true;
      custAlert.textContent = '';
      return;
    }
    custAlert.textContent = msg;
    custAlert.hidden = false;
  }

  function isSelfAdmin(email) {
    return Boolean(
      state.admin?.email &&
      email &&
      String(email).trim().toLowerCase() === String(state.admin.email).trim().toLowerCase()
    );
  }

  function applyCustomersSummary(summary) {
    const s = summary || {};
    custState.summary = {
      total: Number(s.total || 0),
      customers: Number(s.customers || 0),
      team: Number(s.team || 0),
      active: Number(s.active || 0),
      suspended: Number(s.suspended || 0),
      joined30d: Number(s.joined30d || 0),
      subscribers: Number(s.subscribers || 0),
      skills: {
        beginner: Number(s.skills?.beginner || 0),
        intermediate: Number(s.skills?.intermediate || 0),
        advanced: Number(s.skills?.advanced || 0),
      },
      totalSpendBdt: Number(s.totalSpendBdt || 0),
    };

    const set = (sel, v) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = v;
    };

    set('[data-cust-stat="total"]', custState.summary.total);
    set(
      '[data-cust-stat="split"]',
      `${custState.summary.customers} ${custState.summary.customers === 1 ? 'customer' : 'customers'} · ${custState.summary.team} team`
    );
    set('[data-cust-stat="active"]', custState.summary.active);
    set('[data-cust-stat="suspended"]', `${custState.summary.suspended} suspended`);
    set('[data-cust-stat="joined30d"]', custState.summary.joined30d);
    set('[data-cust-stat="spend"]', `${money(custState.summary.totalSpendBdt)} member spend`);
    set('[data-cust-stat="subscribers"]', custState.summary.subscribers);
    set('[data-cust-tab-members]', custState.summary.total);
    set('[data-cust-tab-subs]', custState.summary.subscribers);
    set('[data-sb-users]', custState.summary.total);

    const sk = custState.summary.skills;
    const skTotal = sk.beginner + sk.intermediate + sk.advanced;
    const denom = Math.max(1, skTotal);
    set('[data-cust-skill-total]', `${skTotal} ${skTotal === 1 ? 'profile' : 'profiles'}`);

    const barEl = document.querySelector('[data-cust-skill-bar]');
    if (barEl) {
      barEl.innerHTML = `
        <span class="cust-skill-seg--beginner" style="width:${(sk.beginner / denom) * 100}%"></span>
        <span class="cust-skill-seg--intermediate" style="width:${(sk.intermediate / denom) * 100}%"></span>
        <span class="cust-skill-seg--advanced" style="width:${(sk.advanced / denom) * 100}%"></span>`;
    }
    const legEl = document.querySelector('[data-cust-skill-legend]');
    if (legEl) {
      legEl.innerHTML = [
        { cls: 'cust-skill-seg--beginner', label: 'Beginner', count: sk.beginner },
        { cls: 'cust-skill-seg--intermediate', label: 'Intermediate', count: sk.intermediate },
        { cls: 'cust-skill-seg--advanced', label: 'Advanced', count: sk.advanced },
      ]
        .map(
          (item) => `
          <span class="pipe-key">
            <i class="pipe-dot ${item.cls}"></i>
            <span>${item.label}: <strong>${item.count}</strong></span>
          </span>`
        )
        .join('');
    }
  }

  function applyCustomersPayload(data) {
    if (!data) return;
    if (Array.isArray(data.items)) custState.items = data.items;
    if (Array.isArray(data.subscribers)) custState.subscribers = data.subscribers;
    if (data.summary) applyCustomersSummary(data.summary);
  }

  async function loadAdminCustomers() {
    if (!customersPanel) return;
    try {
      const res = await fetch('/api/admin/users', {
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
      applyCustomersPayload(data);
      renderCustomersView();
    } catch (_) {
      // Keep existing cards visible on transient error
    }
  }

  function getFilteredMembers() {
    const q = (custState.search || '').trim().toLowerCase();
    const list = custState.items.filter((u) => {
      if (custState.role !== 'all' && u.role !== custState.role) return false;
      if (custState.status === 'active' && u.is_active !== 1) return false;
      if (custState.status === 'suspended' && u.is_active !== 0) return false;
      if (q) {
        const hay = [u.full_name, u.email, u.phone, u.interests, u.role, u.skill_level]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (custState.sort === 'spend_desc') {
      list.sort((a, b) => Number(b.total_spent_bdt || 0) - Number(a.total_spent_bdt || 0));
    } else if (custState.sort === 'orders_desc') {
      list.sort((a, b) => Number(b.order_count || 0) - Number(a.order_count || 0));
    } else if (custState.sort === 'name_asc') {
      list.sort((a, b) => String(a.full_name || '').localeCompare(String(b.full_name || '')));
    } else {
      list.sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime());
    }
    return list;
  }

  function renderCustomersView() {
    const isMembers = custState.activeTab === 'members';
    document.querySelectorAll('[data-cust-tab]').forEach((btn) => {
      const active = btn.dataset.custTab === custState.activeTab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (custMemberFilters) custMemberFilters.hidden = !isMembers;
    if (custSubForm) custSubForm.hidden = isMembers;
    if (custMembersView) custMembersView.hidden = !isMembers;
    if (custSubsView) custSubsView.hidden = isMembers;

    if (isMembers) {
      renderMembersTable();
    } else {
      if (custWorkspace) custWorkspace.classList.remove('has-selection');
      if (custOverviewCard) custOverviewCard.hidden = true;
      renderSubscribersTable();
    }
  }

  function renderMembersTable() {
    if (!custTbody) return;
    const members = getFilteredMembers();
    const totalAll = custState.summary.total;

    if (!members.length) {
      custTbody.innerHTML = '';
      if (custTableWrap) custTableWrap.hidden = true;
      if (custEmpty) custEmpty.hidden = false;
      if (custRangeLabel) custRangeLabel.textContent = `0 of ${totalAll} members`;
      renderCustomerOverview(null);
      return;
    }

    if (custTableWrap) custTableWrap.hidden = false;
    if (custEmpty) custEmpty.hidden = true;
    if (custRangeLabel) {
      custRangeLabel.textContent =
        members.length === totalAll
          ? `${totalAll} ${totalAll === 1 ? 'member' : 'members'}`
          : `Showing ${members.length} of ${totalAll} members`;
    }

    if (custState.selectedId && !members.some((u) => u.user_id === custState.selectedId)) {
      custState.selectedId = null;
    }

    custTbody.innerHTML = members
      .map((u) => {
        const initial = String(u.full_name || u.email || 'S').trim().charAt(0).toUpperCase() || 'S';
        const roleCls =
          u.role === 'ADMIN' ? 'cust-avatar-sm--admin' : u.role === 'STAFF' ? 'cust-avatar-sm--staff' : '';
        const isSuspended = u.is_active !== 1;
        const selected = u.user_id === custState.selectedId;
        const self = isSelfAdmin(u.email);

        return `
          <tr class="cust-row ${isSuspended ? 'is-suspended' : ''} ${selected ? 'is-selected' : ''}" data-cust-row="${u.user_id}" tabindex="0" aria-selected="${selected}">
            <td>
              <div class="cust-cell-member">
                <span class="cust-avatar-sm ${roleCls}" aria-hidden="true">${esc(initial)}</span>
                <div class="cust-member-meta">
                  <span class="cust-member-name">${esc(u.full_name)}${self ? ' <span class="cust-level-text">(You)</span>' : ''}</span>
                  <span class="cust-member-email">${esc(u.email)}</span>
                </div>
              </div>
            </td>
            <td>
              <div class="cust-role-level">
                <span class="cust-tag cust-tag--${esc(u.role)}">${esc(u.role)}</span>
                <span class="cust-level-text">${esc(u.skill_level)}</span>
              </div>
            </td>
            <td class="cust-num-cell">${Number(u.order_count || 0)}</td>
            <td class="cust-num-cell"><strong>${money(u.total_spent_bdt || 0)}</strong></td>
            <td class="cust-date-cell">${esc(formatOrderDate(u.created_at, false))}</td>
            <td>
              <span class="cust-tag ${isSuspended ? 'cust-tag--suspended' : 'cust-tag--active'}">${isSuspended ? 'Suspended' : 'Active'}</span>
            </td>
          </tr>`;
      })
      .join('');

    custTbody.querySelectorAll('[data-cust-row]').forEach((row) => {
      const toggleSelect = () => {
        const uid = Number(row.dataset.custRow);
        custState.selectedId = custState.selectedId === uid ? null : uid;
        custTbody.querySelectorAll('[data-cust-row]').forEach((tr) => {
          const on = Number(tr.dataset.custRow) === custState.selectedId;
          tr.classList.toggle('is-selected', on);
          tr.setAttribute('aria-selected', String(on));
        });
        const sel = custState.items.find((x) => x.user_id === custState.selectedId) || null;
        renderCustomerOverview(sel);
      };
      row.addEventListener('click', toggleSelect);
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleSelect();
        }
      });
    });

    const activeMember = members.find((x) => x.user_id === custState.selectedId) || null;
    renderCustomerOverview(activeMember);
  }

  function renderCustomerOverview(u) {
    if (!custOverviewCard || !custWorkspace) return;
    if (!u) {
      custOverviewCard.hidden = true;
      custWorkspace.classList.remove('has-selection');
      return;
    }

    custOverviewCard.hidden = false;
    custWorkspace.classList.add('has-selection');

    const initial = String(u.full_name || u.email || 'S').trim().charAt(0).toUpperCase() || 'S';
    const isSuspended = u.is_active !== 1;
    const self = isSelfAdmin(u.email);

    const mono = custOverviewCard.querySelector('[data-ov-monogram]');
    if (mono) {
      mono.textContent = initial;
      mono.className = `cust-monogram ${u.role === 'ADMIN' ? 'cust-monogram--admin' : u.role === 'STAFF' ? 'cust-monogram--staff' : ''}`;
    }
    const setOv = (sel, v) => {
      const el = custOverviewCard.querySelector(sel);
      if (el) el.textContent = v;
    };
    setOv('[data-ov-name]', u.full_name || 'Member');
    setOv('[data-ov-orders]', Number(u.order_count || 0));
    setOv('[data-ov-spend]', money(u.total_spent_bdt || 0));
    setOv('[data-ov-addrs]', Number(u.address_count || 0));
    setOv('[data-ov-wish]', Number(u.wishlist_count || 0));
    setOv('[data-ov-skill]', u.skill_level || 'beginner');
    setOv('[data-ov-budget]', BUDGET_LABELS[u.budget_range] || 'Not set');

    const badgesEl = custOverviewCard.querySelector('[data-ov-badges]');
    if (badgesEl) {
      badgesEl.innerHTML = `
        <span class="cust-tag cust-tag--${esc(u.role)}">${esc(u.role)}</span>
        <span class="cust-tag ${isSuspended ? 'cust-tag--suspended' : 'cust-tag--active'}">${isSuspended ? 'Suspended' : 'Active'}</span>
        <span class="cust-card-meta-id">#${u.user_id}${self ? ' · You' : ''}</span>`;
    }

    const actionsEl = custOverviewCard.querySelector('[data-ov-actions]');
    if (actionsEl) {
      actionsEl.innerHTML = `
        <button type="button" class="ord-act-btn ord-act-btn--primary" data-ov-edit>Edit Details</button>
        ${
          self
            ? ''
            : `<button type="button" class="ord-act-btn ord-act-btn--ghost" data-ov-toggle>${isSuspended ? 'Activate' : 'Suspend'}</button>
               <button type="button" class="ord-act-btn ord-act-btn--danger" data-ov-delete>Delete</button>`
        }`;
      actionsEl.querySelector('[data-ov-edit]')?.addEventListener('click', () => openCustomerDrawer(u));
      actionsEl.querySelector('[data-ov-toggle]')?.addEventListener('click', (e) => {
        toggleCustomerStatus(u.user_id, isSuspended ? 1 : 0, e.currentTarget);
      });
      actionsEl.querySelector('[data-ov-delete]')?.addEventListener('click', () => openDeleteCustomerModal(u));
    }

    const metaEl = custOverviewCard.querySelector('[data-ov-meta]');
    if (metaEl) {
      metaEl.innerHTML = `
        <div class="cust-ov-meta-item cust-ov-meta-item--full">
          <span>Email</span>
          <strong>${esc(u.email)}</strong>
        </div>
        <div class="cust-ov-meta-item">
          <span>Phone</span>
          <strong>${esc(u.phone || 'Not provided')}</strong>
        </div>
        <div class="cust-ov-meta-item">
          <span>Joined</span>
          <strong>${esc(formatOrderDate(u.created_at, false))}</strong>
        </div>
        <div class="cust-ov-meta-item">
          <span>Reviews Posted</span>
          <strong>${Number(u.review_count || 0)}</strong>
        </div>
        <div class="cust-ov-meta-item">
          <span>Last Order</span>
          <strong>${u.last_order_at ? esc(formatOrderDate(u.last_order_at, false)) : 'None yet'}</strong>
        </div>`;
    }

    const intEl = custOverviewCard.querySelector('[data-ov-interests]');
    if (intEl) {
      intEl.innerHTML =
        Array.isArray(u.interest_list) && u.interest_list.length
          ? u.interest_list.map((tag) => `<span class="cust-interest-chip">${esc(tag)}</span>`).join('')
          : '<span class="cust-dos-empty">No creative interests selected</span>';
    }

    const addrEl = custOverviewCard.querySelector('[data-ov-addresses]');
    if (addrEl) {
      const addrs = Array.isArray(u.addresses) ? u.addresses : [];
      addrEl.innerHTML = addrs.length
        ? addrs
            .map(
              (a) => `
              <li class="cust-dos-item">
                <div>
                  <strong>${esc(a.label)}${a.is_default ? ' · Default' : ''}</strong><br>
                  <span style="color:var(--muted)">${esc([a.street_address, a.area_city, a.postcode].filter(Boolean).join(', '))}</span>
                </div>
                <span class="cust-tag cust-tag--CUSTOMER">${a.delivery_zone === 'outside' ? 'Outside' : 'Dhaka'}</span>
              </li>`
            )
            .join('')
        : '<li class="cust-dos-empty">No saved addresses yet.</li>';
    }

    const ordEl = custOverviewCard.querySelector('[data-ov-order-list]');
    if (ordEl) {
      const ords = Array.isArray(u.recent_orders) ? u.recent_orders : [];
      ordEl.innerHTML = ords.length
        ? ords
            .map(
              (o) => `
              <li>
                <button type="button" class="cust-dos-item cust-dos-item--btn" data-ov-open-order="${esc(o.order_ref)}">
                  <div>
                    <strong>#${esc(o.order_ref)}</strong><br>
                    <span style="color:var(--muted)">${esc(formatOrderDate(o.created_at, false))} · ${esc(o.payment_method)}</span>
                  </div>
                  <div style="text-align:right">
                    <strong style="display:block">${money(o.total_bdt)}</strong>
                    <span class="status-pill status-pill--${esc(o.order_status)}">${esc(formatStatusLabel(o.order_status))}</span>
                  </div>
                </button>
              </li>`
            )
            .join('')
        : '<li class="cust-dos-empty">No orders placed yet.</li>';

      ordEl.querySelectorAll('[data-ov-open-order]').forEach((btn) => {
        btn.addEventListener('click', () => {
          ordState.selectedRef = btn.dataset.ovOpenOrder;
          switchNav('orders');
        });
      });
    }
  }

  function renderSubscribersTable() {
    if (!custSubsTbody) return;
    const q = (custState.search || '').trim().toLowerCase();
    const list = custState.subscribers.filter((s) => !q || String(s.email || '').toLowerCase().includes(q));
    if (!list.length) {
      custSubsTbody.innerHTML = '';
      if (custSubsWrap) custSubsWrap.hidden = true;
      if (custSubsEmpty) custSubsEmpty.hidden = false;
      return;
    }
    if (custSubsWrap) custSubsWrap.hidden = false;
    if (custSubsEmpty) custSubsEmpty.hidden = true;

    custSubsTbody.innerHTML = list
      .map(
        (s) => `
        <tr>
          <td><strong>${esc(s.email)}</strong></td>
          <td class="ord-pay-cell">${esc(formatOrderDate(s.subscribed_at, true))}</td>
          <td>
            <button type="button" class="row-act-btn row-act-btn--danger" data-sub-del="${s.subscriber_id}">Remove</button>
          </td>
        </tr>`
      )
      .join('');

    custSubsTbody.querySelectorAll('[data-sub-del]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const sid = Number(btn.dataset.subDel);
        btn.disabled = true;
        try {
          const res = await fetch(`/api/admin/subscribers/${sid}`, {
            method: 'DELETE',
            credentials: 'same-origin',
          });
          const data = await res.json();
          if (res.ok && data.ok) {
            applyCustomersPayload(data);
            renderCustomersView();
            loadOverviewSilently();
          } else {
            btn.disabled = false;
          }
        } catch (_) {
          btn.disabled = false;
        }
      });
    });
  }

  async function toggleCustomerStatus(userId, nextActive, btn) {
    if (btn) btn.disabled = true;
    try {
      const res = await fetch(`/api/admin/users/${userId}/status`, {
        method: 'PATCH',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_active: nextActive }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        applyCustomersPayload(data);
        renderCustomersView();
        loadOverviewSilently();
      } else if (btn) {
        btn.disabled = false;
      }
    } catch (_) {
      if (btn) btn.disabled = false;
    }
  }

  function openCustomerDrawer(member) {
    if (!custDrawer || !custForm) return;
    custForm.reset();
    showCustAlert('');

    const ey = document.querySelector('[data-cust-drawer-eyebrow]');
    const ti = document.querySelector('[data-cust-drawer-title]');

    if (member) {
      custState.editingId = member.user_id;
      const self = isSelfAdmin(member.email);
      if (ey) ey.textContent = `Member #${member.user_id} · ${member.role}`;
      if (ti) ti.textContent = member.full_name || 'Edit Member';
      if (custPwLabel) custPwLabel.textContent = 'New Password (optional — leave blank to keep current)';
      if (custSaveBtn) custSaveBtn.textContent = 'Save Changes';

      custForm.elements.user_id.value = member.user_id;
      custForm.elements.full_name.value = member.full_name || '';
      custForm.elements.phone.value = member.phone || '';
      custForm.elements.email.value = member.email || '';
      custForm.elements.role.value = member.role || 'CUSTOMER';
      custForm.elements.is_active.value = String(member.is_active === 1 ? 1 : 0);
      custForm.elements.skill_level.value = member.skill_level || 'beginner';
      custForm.elements.budget_range.value = member.budget_range || '';
      custForm.elements.interests.value = member.interests || '';
      custForm.elements.password.value = '';
      custForm.elements.password.required = false;

      if (custDeleteBtn) {
        custDeleteBtn.hidden = false;
        custDeleteBtn.disabled = self;
        custDeleteBtn.title = self ? 'Cannot delete your currently signed-in account' : '';
      }
    } else {
      custState.editingId = null;
      if (ey) ey.textContent = 'New Account';
      if (ti) ti.textContent = 'Add Member';
      if (custPwLabel) custPwLabel.textContent = 'Password *';
      if (custSaveBtn) custSaveBtn.textContent = 'Create Member';
      custForm.elements.user_id.value = '';
      custForm.elements.role.value = 'CUSTOMER';
      custForm.elements.is_active.value = '1';
      custForm.elements.skill_level.value = 'beginner';
      custForm.elements.password.required = true;
      if (custDeleteBtn) custDeleteBtn.hidden = true;
    }

    custDrawer.hidden = false;
    setTimeout(() => custForm.elements.full_name?.focus(), 60);
  }

  function closeCustomerDrawer() {
    if (custDrawer) custDrawer.hidden = true;
  }

  function openDeleteCustomerModal(member) {
    openModal(
      `Remove Member #${member.user_id}`,
      'Delete account from Oracle?',
      `
        <p style="margin:0 0 12px; font-size:0.93rem;"><strong>${esc(member.full_name)}</strong> (${esc(member.email)})</p>
        <p style="margin:0; font-size:0.88rem; color:var(--muted);">Deleting this account permanently removes their saved addresses, cart, wishlist, and reviews. Past orders remain safely preserved for studio bookkeeping.</p>
        <div class="modal-confirm-actions">
          <button type="button" class="pill-btn" data-confirm-cancel>Cancel</button>
          <button type="button" class="danger-btn" data-confirm-cust-del="${member.user_id}">Delete Account</button>
        </div>
      `
    );
    modalBody?.querySelector('[data-confirm-cancel]')?.addEventListener('click', closeModal);
    modalBody?.querySelector('[data-confirm-cust-del]')?.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      btn.textContent = 'Deleting…';
      try {
        const res = await fetch(`/api/admin/users/${member.user_id}`, {
          method: 'DELETE',
          credentials: 'same-origin',
        });
        const data = await res.json();
        if (res.ok && data.ok) {
          closeModal();
          closeCustomerDrawer();
          if (custState.selectedId === member.user_id) custState.selectedId = null;
          applyCustomersPayload(data);
          renderCustomersView();
          loadOverviewSilently();
        } else {
          btn.disabled = false;
          btn.textContent = 'Delete Account';
          showCustAlert(data.message || 'Could not delete member.');
          closeModal();
        }
      } catch (_) {
        btn.disabled = false;
        btn.textContent = 'Delete Account';
      }
    });
  }

  addCustomerBtn?.addEventListener('click', () => openCustomerDrawer(null));
  document.querySelectorAll('[data-cust-drawer-close]').forEach((btn) => btn.addEventListener('click', closeCustomerDrawer));
  custDrawer?.addEventListener('click', (e) => {
    if (e.target === custDrawer) closeCustomerDrawer();
  });

  document.querySelectorAll('[data-cust-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      custState.activeTab = btn.dataset.custTab || 'members';
      renderCustomersView();
    });
  });

  document.querySelector('[data-cust-jump-subs]')?.addEventListener('click', () => {
    custState.activeTab = 'subscribers';
    renderCustomersView();
  });

  custOverviewClose?.addEventListener('click', () => {
    custState.selectedId = null;
    renderCustomersView();
  });

  custSearchInput?.addEventListener('input', () => {
    custState.search = custSearchInput.value;
    renderCustomersView();
  });
  custRoleSelect?.addEventListener('change', () => {
    custState.role = custRoleSelect.value || 'all';
    renderCustomersView();
  });
  custStatusSelect?.addEventListener('change', () => {
    custState.status = custStatusSelect.value || 'all';
    renderCustomersView();
  });
  custSortSelect?.addEventListener('change', () => {
    custState.sort = custSortSelect.value || 'newest';
    renderCustomersView();
  });
  custResetBtn?.addEventListener('click', () => {
    custState.search = '';
    custState.role = 'all';
    custState.status = 'all';
    custState.sort = 'newest';
    if (custSearchInput) custSearchInput.value = '';
    if (custRoleSelect) custRoleSelect.value = 'all';
    if (custStatusSelect) custStatusSelect.value = 'all';
    if (custSortSelect) custSortSelect.value = 'newest';
    renderCustomersView();
  });

  custSubForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = (custSubEmailInput?.value || '').trim();
    if (!email) return;
    try {
      const res = await fetch('/api/admin/subscribers', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        if (custSubEmailInput) custSubEmailInput.value = '';
        applyCustomersPayload(data);
        renderCustomersView();
        loadOverviewSilently();
      }
    } catch (_) {
      // Ignore transient failure
    }
  });

  custDeleteBtn?.addEventListener('click', () => {
    if (!custState.editingId) return;
    const member = custState.items.find((x) => x.user_id === custState.editingId);
    if (member) openDeleteCustomerModal(member);
  });

  custForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    showCustAlert('');

    const isEdit = Boolean(custState.editingId);
    const fullName = custForm.elements.full_name.value.trim();
    const email = custForm.elements.email.value.trim();
    const phone = custForm.elements.phone.value.trim();
    const role = custForm.elements.role.value;
    const isActive = Number(custForm.elements.is_active.value);
    const skillLevel = custForm.elements.skill_level.value;
    const budgetRange = custForm.elements.budget_range.value;
    const interests = custForm.elements.interests.value.trim();
    const password = custForm.elements.password.value;

    if (fullName.length < 2 || !email) {
      showCustAlert('Full name and a valid email address are required.');
      return;
    }
    if (!isEdit && password.length < 6) {
      showCustAlert('Password must be at least 6 characters for new accounts.');
      return;
    }
    if (isEdit && password && password.length < 6) {
      showCustAlert('New password must be at least 6 characters.');
      return;
    }

    const payload = {
      full_name: fullName,
      email,
      phone,
      role,
      is_active: isActive,
      skill_level: skillLevel,
      budget_range: budgetRange,
      interests,
    };
    if (password) payload.password = password;

    if (custSaveBtn) {
      custSaveBtn.disabled = true;
      custSaveBtn.textContent = isEdit ? 'Saving…' : 'Creating…';
    }
    try {
      const url = isEdit ? `/api/admin/users/${custState.editingId}` : '/api/admin/users';
      const res = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        showCustAlert(data.message || 'Could not save member account.');
        return;
      }
      applyCustomersPayload(data);
      renderCustomersView();
      closeCustomerDrawer();
      loadOverviewSilently();
    } catch (_) {
      showCustAlert('Network error while saving member account.');
    } finally {
      if (custSaveBtn) {
        custSaveBtn.disabled = false;
        custSaveBtn.textContent = isEdit ? 'Save Changes' : 'Create Member';
      }
    }
  });

  // ---------- Coupons & Promos Controller ----------
  function showCpnAlert(msg) {
    if (!cpnAlert) return;
    if (!msg) {
      cpnAlert.hidden = true;
      cpnAlert.textContent = '';
      return;
    }
    cpnAlert.textContent = msg;
    cpnAlert.hidden = false;
  }

  function applyCouponsSummary(summary) {
    const s = summary || {};
    cpnState.summary = {
      total: Number(s.total || 0),
      active: Number(s.active || 0),
      pausedOrExpired: Number(s.pausedOrExpired || 0),
      totalRedemptions: Number(s.totalRedemptions || 0),
      totalSavingsBdt: Number(s.totalSavingsBdt || 0),
    };
    const set = (sel, v) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = v;
    };
    set('[data-cpn-stat="active"]', cpnState.summary.active);
    set('[data-cpn-stat="total"]', `${cpnState.summary.total} total ${cpnState.summary.total === 1 ? 'code' : 'codes'}`);
    set('[data-cpn-stat="redemptions"]', cpnState.summary.totalRedemptions);
    set('[data-cpn-stat="savings"]', money(cpnState.summary.totalSavingsBdt));
    set('[data-cpn-stat="inactive"]', cpnState.summary.pausedOrExpired);
    set('[data-sb-coupons]', cpnState.summary.active);

    document.querySelectorAll('[data-cpn-status]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.cpnStatus === cpnState.status);
    });
  }

  function applyCouponsPayload(data) {
    if (!data) return;
    if (Array.isArray(data.items)) cpnState.items = data.items;
    if (data.summary) applyCouponsSummary(data.summary);
  }

  async function loadAdminCoupons() {
    if (!couponsPanel) return;
    try {
      const res = await fetch('/api/admin/coupons', {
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
      applyCouponsPayload(data);
      renderCouponsTable();
    } catch (_) {
      // Keep existing list on transient failure
    }
  }

  function getFilteredCoupons() {
    const q = (cpnState.search || '').trim().toLowerCase();
    const list = cpnState.items.filter((c) => {
      if (cpnState.status !== 'all') {
        if (cpnState.status === 'EXPIRED') {
          if (!['EXPIRED', 'DEPLETED'].includes(c.computed_state)) return false;
        } else if (c.computed_state !== cpnState.status) {
          return false;
        }
      }
      if (cpnState.type !== 'all' && c.discount_type !== cpnState.type) return false;
      if (q) {
        const hay = `${c.code} ${c.title} ${c.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (cpnState.sort === 'used_desc') {
      list.sort((a, b) => Number(b.used_count || 0) - Number(a.used_count || 0));
    } else if (cpnState.sort === 'min_asc') {
      list.sort((a, b) => Number(a.min_order_bdt || 0) - Number(b.min_order_bdt || 0));
    } else {
      list.sort((a, b) => Number(b.coupon_id || 0) - Number(a.coupon_id || 0));
    }
    return list;
  }

  function formatValidityShort(c) {
    if (!c.expires_at && !c.starts_at) return 'No expiry';
    if (c.expires_at) return `Until ${formatOrderDate(c.expires_at, false)}`;
    return `From ${formatOrderDate(c.starts_at, false)}`;
  }

  function renderCouponsTable() {
    if (!cpnTbody) return;
    applyCouponsSummary(cpnState.summary);
    const list = getFilteredCoupons();
    const totalAll = cpnState.summary.total;

    if (!list.length) {
      cpnTbody.innerHTML = '';
      if (cpnTableWrap) cpnTableWrap.hidden = true;
      if (cpnEmpty) cpnEmpty.hidden = false;
      if (cpnRangeLabel) cpnRangeLabel.textContent = `0 of ${totalAll} codes`;
      renderCouponOverview(null);
      return;
    }

    if (cpnTableWrap) cpnTableWrap.hidden = false;
    if (cpnEmpty) cpnEmpty.hidden = true;
    if (cpnRangeLabel) {
      cpnRangeLabel.textContent =
        list.length === totalAll
          ? `${totalAll} promo ${totalAll === 1 ? 'code' : 'codes'}`
          : `Showing ${list.length} of ${totalAll} codes`;
    }

    if (cpnState.selectedId && !list.some((c) => c.coupon_id === cpnState.selectedId)) {
      cpnState.selectedId = null;
    }

    cpnTbody.innerHTML = list
      .map((c) => {
        const sel = c.coupon_id === cpnState.selectedId;
        const usageText = c.usage_limit ? `${c.used_count} / ${c.usage_limit}` : `${c.used_count} / ∞`;
        return `
          <tr class="cust-row ${sel ? 'is-selected' : ''}" data-cpn-row="${c.coupon_id}" tabindex="0" aria-selected="${sel}">
            <td>
              <div class="cpn-cell-code">
                <span class="cpn-code-stamp">${esc(c.code)}</span>
                <span class="cpn-title-text">${esc(c.title)}</span>
              </div>
            </td>
            <td><span class="cpn-benefit-badge">${esc(c.benefit_label)}</span></td>
            <td class="cust-num-cell">${Number(c.min_order_bdt || 0) > 0 ? money(c.min_order_bdt) : 'None'}</td>
            <td class="cust-num-cell">${esc(usageText)}</td>
            <td class="cust-date-cell">${esc(formatValidityShort(c))}</td>
            <td><span class="cust-tag cpn-state--${esc(c.computed_state)}">${esc(c.computed_state)}</span></td>
          </tr>`;
      })
      .join('');

    cpnTbody.querySelectorAll('[data-cpn-row]').forEach((row) => {
      const toggle = () => {
        const cid = Number(row.dataset.cpnRow);
        cpnState.selectedId = cpnState.selectedId === cid ? null : cid;
        cpnTbody.querySelectorAll('[data-cpn-row]').forEach((tr) => {
          const on = Number(tr.dataset.cpnRow) === cpnState.selectedId;
          tr.classList.toggle('is-selected', on);
          tr.setAttribute('aria-selected', String(on));
        });
        renderCouponOverview(cpnState.items.find((x) => x.coupon_id === cpnState.selectedId) || null);
      };
      row.addEventListener('click', toggle);
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      });
    });

    renderCouponOverview(list.find((x) => x.coupon_id === cpnState.selectedId) || null);
  }

  function renderCouponOverview(c) {
    if (!cpnOverviewCard || !cpnWorkspace) return;
    if (!c) {
      cpnOverviewCard.hidden = true;
      cpnWorkspace.classList.remove('has-selection');
      return;
    }

    cpnOverviewCard.hidden = false;
    cpnWorkspace.classList.add('has-selection');

    const setOv = (sel, v) => {
      const el = cpnOverviewCard.querySelector(sel);
      if (el) el.textContent = v;
    };
    setOv('[data-cpn-ov-code]', c.code);
    setOv('[data-cpn-ov-title]', c.title);
    setOv('[data-cpn-ov-used]', c.usage_limit ? `${c.used_count} / ${c.usage_limit}` : String(c.used_count));
    setOv('[data-cpn-ov-savings]', money(c.total_discounted_bdt || 0));
    setOv('[data-cpn-ov-min]', Number(c.min_order_bdt || 0) > 0 ? money(c.min_order_bdt) : 'None');
    setOv('[data-cpn-ov-cap]', c.max_discount_bdt != null ? money(c.max_discount_bdt) : 'No cap');
    setOv('[data-cpn-ov-desc]', c.description || 'No campaign description provided.');

    const badgesEl = cpnOverviewCard.querySelector('[data-cpn-ov-badges]');
    if (badgesEl) {
      badgesEl.innerHTML = `
        <span class="cpn-benefit-badge">${esc(c.benefit_label)}</span>
        <span class="cust-tag cpn-state--${esc(c.computed_state)}">${esc(c.computed_state)}</span>`;
    }

    const actionsEl = cpnOverviewCard.querySelector('[data-cpn-ov-actions]');
    if (actionsEl) {
      actionsEl.innerHTML = `
        <button type="button" class="ord-act-btn ord-act-btn--primary" data-cpn-copy>Copy Code</button>
        <button type="button" class="ord-act-btn ord-act-btn--ghost" data-cpn-ov-edit>Edit</button>
        <button type="button" class="ord-act-btn ord-act-btn--ghost" data-cpn-ov-toggle>${c.is_active === 1 ? 'Pause' : 'Activate'}</button>
        <button type="button" class="ord-act-btn ord-act-btn--danger" data-cpn-ov-del>Delete</button>`;

      actionsEl.querySelector('[data-cpn-copy]')?.addEventListener('click', (e) => {
        const btn = e.currentTarget;
        navigator.clipboard?.writeText(c.code).catch(() => {});
        btn.textContent = 'Copied ✓';
        setTimeout(() => { btn.textContent = 'Copy Code'; }, 1400);
      });
      actionsEl.querySelector('[data-cpn-ov-edit]')?.addEventListener('click', () => openCouponDrawer(c));
      actionsEl.querySelector('[data-cpn-ov-toggle]')?.addEventListener('click', async (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        try {
          const res = await fetch(`/api/admin/coupons/${c.coupon_id}/status`, {
            method: 'PATCH',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ is_active: c.is_active === 1 ? 0 : 1 }),
          });
          const data = await res.json();
          if (res.ok && data.ok) {
            applyCouponsPayload(data);
            renderCouponsTable();
            loadOverviewSilently();
          }
        } finally {
          btn.disabled = false;
        }
      });
      actionsEl.querySelector('[data-cpn-ov-del]')?.addEventListener('click', () => openDeleteCouponModal(c));
    }

    const metaEl = cpnOverviewCard.querySelector('[data-cpn-ov-meta]');
    if (metaEl) {
      metaEl.innerHTML = `
        <div class="cust-ov-meta-item">
          <span>Type</span>
          <strong>${esc(c.discount_type.replace('_', ' '))}</strong>
        </div>
        <div class="cust-ov-meta-item">
          <span>Usage Limit</span>
          <strong>${c.usage_limit ? `${c.usage_limit} orders` : 'Unlimited'}</strong>
        </div>
        <div class="cust-ov-meta-item">
          <span>Starts</span>
          <strong>${c.starts_at ? esc(formatOrderDate(c.starts_at, false)) : 'Immediately'}</strong>
        </div>
        <div class="cust-ov-meta-item">
          <span>Expires</span>
          <strong>${c.expires_at ? esc(formatOrderDate(c.expires_at, false)) : 'No expiry'}</strong>
        </div>`;
    }

    const ordersEl = cpnOverviewCard.querySelector('[data-cpn-ov-orders]');
    if (ordersEl) {
      const ords = Array.isArray(c.recent_orders) ? c.recent_orders : [];
      ordersEl.innerHTML = ords.length
        ? ords
            .map(
              (o) => `
              <li>
                <button type="button" class="cust-dos-item cust-dos-item--btn" data-cpn-open-order="${esc(o.order_ref)}">
                  <div>
                    <strong>#${esc(o.order_ref)}</strong><br>
                    <span style="color:var(--muted)">${esc(o.recipient_name)} · ${esc(formatOrderDate(o.created_at, false))}</span>
                  </div>
                  <div style="text-align:right">
                    <strong style="display:block;color:#285742">&minus; ${money(o.discount_bdt)}</strong>
                    <span class="status-pill status-pill--${esc(o.order_status)}">${esc(formatStatusLabel(o.order_status))}</span>
                  </div>
                </button>
              </li>`
            )
            .join('')
        : '<li class="cust-dos-empty">No orders have redeemed this code yet.</li>';

      ordersEl.querySelectorAll('[data-cpn-open-order]').forEach((btn) => {
        btn.addEventListener('click', () => {
          ordState.selectedRef = btn.dataset.cpnOpenOrder;
          switchNav('orders');
        });
      });
    }
  }

  function syncCouponFormFields() {
    if (!cpnFormType || !cpnForm) return;
    const t = cpnFormType.value;
    if (cpnValField) cpnValField.hidden = t === 'FREE_DELIVERY';
    if (cpnCapField) cpnCapField.hidden = t !== 'PERCENT';
    if (cpnValLabel) {
      cpnValLabel.textContent = t === 'FIXED' ? 'Discount Amount (Tk.) *' : 'Discount Value (%) *';
    }
  }

  function toDateInputVal(iso) {
    if (!iso) return '';
    return String(iso).slice(0, 10);
  }

  function openCouponDrawer(c) {
    if (!cpnDrawer || !cpnForm) return;
    cpnForm.reset();
    showCpnAlert('');

    const ey = document.querySelector('[data-cpn-drawer-eyebrow]');
    const ti = document.querySelector('[data-cpn-drawer-title]');

    if (c) {
      cpnState.editingId = c.coupon_id;
      if (ey) ey.textContent = `Edit Promo #${c.coupon_id}`;
      if (ti) ti.textContent = c.code;
      if (cpnSaveBtn) cpnSaveBtn.textContent = 'Save Changes';
      cpnForm.elements.coupon_id.value = c.coupon_id;
      cpnForm.elements.code.value = c.code || '';
      cpnForm.elements.title.value = c.title || '';
      cpnForm.elements.discount_type.value = c.discount_type || 'PERCENT';
      cpnForm.elements.discount_value.value = Number(c.discount_value || 0);
      cpnForm.elements.min_order_bdt.value = Number(c.min_order_bdt || 0);
      cpnForm.elements.max_discount_bdt.value = c.max_discount_bdt != null ? c.max_discount_bdt : '';
      cpnForm.elements.usage_limit.value = c.usage_limit != null ? c.usage_limit : '';
      cpnForm.elements.starts_at.value = toDateInputVal(c.starts_at);
      cpnForm.elements.expires_at.value = toDateInputVal(c.expires_at);
      cpnForm.elements.is_active.value = String(c.is_active === 1 ? 1 : 0);
      cpnForm.elements.description.value = c.description || '';
      if (cpnDeleteBtn) cpnDeleteBtn.hidden = false;
    } else {
      cpnState.editingId = null;
      if (ey) ey.textContent = 'New Studio Offer';
      if (ti) ti.textContent = 'Create Promo';
      if (cpnSaveBtn) cpnSaveBtn.textContent = 'Create Promo';
      cpnForm.elements.coupon_id.value = '';
      cpnForm.elements.discount_type.value = 'PERCENT';
      cpnForm.elements.discount_value.value = 10;
      cpnForm.elements.min_order_bdt.value = 0;
      cpnForm.elements.is_active.value = '1';
      if (cpnDeleteBtn) cpnDeleteBtn.hidden = true;
    }

    syncCouponFormFields();
    cpnDrawer.hidden = false;
    setTimeout(() => cpnForm.elements.code?.focus(), 60);
  }

  function closeCouponDrawer() {
    if (cpnDrawer) cpnDrawer.hidden = true;
  }

  function openDeleteCouponModal(c) {
    openModal(
      `Remove Promo ${c.code}`,
      'Delete promo code?',
      `
        <p style="margin:0 0 12px; font-size:0.93rem;"><strong>${esc(c.code)}</strong> — ${esc(c.title)}</p>
        <p style="margin:0; font-size:0.88rem; color:var(--muted);">Past orders keep their recorded promo code and discount amount. New checkouts will no longer be able to apply this code.</p>
        <div class="modal-confirm-actions">
          <button type="button" class="pill-btn" data-confirm-cancel>Cancel</button>
          <button type="button" class="danger-btn" data-confirm-cpn-del="${c.coupon_id}">Delete Promo</button>
        </div>
      `
    );
    modalBody?.querySelector('[data-confirm-cancel]')?.addEventListener('click', closeModal);
    modalBody?.querySelector('[data-confirm-cpn-del]')?.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      btn.textContent = 'Deleting…';
      try {
        const res = await fetch(`/api/admin/coupons/${c.coupon_id}`, {
          method: 'DELETE',
          credentials: 'same-origin',
        });
        const data = await res.json();
        if (res.ok && data.ok) {
          closeModal();
          closeCouponDrawer();
          if (cpnState.selectedId === c.coupon_id) cpnState.selectedId = null;
          applyCouponsPayload(data);
          renderCouponsTable();
          loadOverviewSilently();
        } else {
          btn.disabled = false;
          btn.textContent = 'Delete Promo';
        }
      } catch (_) {
        btn.disabled = false;
        btn.textContent = 'Delete Promo';
      }
    });
  }

  addCouponBtn?.addEventListener('click', () => openCouponDrawer(null));
  document.querySelectorAll('[data-cpn-drawer-close]').forEach((btn) => btn.addEventListener('click', closeCouponDrawer));
  cpnDrawer?.addEventListener('click', (e) => {
    if (e.target === cpnDrawer) closeCouponDrawer();
  });
  cpnOverviewClose?.addEventListener('click', () => {
    cpnState.selectedId = null;
    renderCouponsTable();
  });
  cpnFormType?.addEventListener('change', syncCouponFormFields);
  cpnGenBtn?.addEventListener('click', () => {
    const words = ['SKETCH', 'INK', 'PAPER', 'STUDIO', 'CRAFT'];
    const prefix = words[Math.floor(Math.random() * words.length)];
    const num = Math.floor(10 + Math.random() * 89);
    if (cpnForm?.elements.code) cpnForm.elements.code.value = `${prefix}${num}`;
  });
  cpnDeleteBtn?.addEventListener('click', () => {
    const c = cpnState.items.find((x) => x.coupon_id === cpnState.editingId);
    if (c) openDeleteCouponModal(c);
  });

  document.querySelectorAll('[data-cpn-status]').forEach((btn) => {
    btn.addEventListener('click', () => {
      cpnState.status = btn.dataset.cpnStatus || 'all';
      renderCouponsTable();
    });
  });
  cpnSearchInput?.addEventListener('input', () => {
    cpnState.search = cpnSearchInput.value;
    renderCouponsTable();
  });
  cpnTypeSelect?.addEventListener('change', () => {
    cpnState.type = cpnTypeSelect.value || 'all';
    renderCouponsTable();
  });
  cpnSortSelect?.addEventListener('change', () => {
    cpnState.sort = cpnSortSelect.value || 'newest';
    renderCouponsTable();
  });
  cpnResetBtn?.addEventListener('click', () => {
    cpnState.status = 'all';
    cpnState.type = 'all';
    cpnState.sort = 'newest';
    cpnState.search = '';
    if (cpnSearchInput) cpnSearchInput.value = '';
    if (cpnTypeSelect) cpnTypeSelect.value = 'all';
    if (cpnSortSelect) cpnSortSelect.value = 'newest';
    renderCouponsTable();
  });

  cpnForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    showCpnAlert('');

    const isEdit = Boolean(cpnState.editingId);
    const payload = {
      code: cpnForm.elements.code.value.trim().toUpperCase(),
      title: cpnForm.elements.title.value.trim(),
      discount_type: cpnForm.elements.discount_type.value,
      discount_value: Number(cpnForm.elements.discount_value.value || 0),
      min_order_bdt: Number(cpnForm.elements.min_order_bdt.value || 0),
      max_discount_bdt: cpnForm.elements.max_discount_bdt.value.trim(),
      usage_limit: cpnForm.elements.usage_limit.value.trim(),
      starts_at: cpnForm.elements.starts_at.value.trim(),
      expires_at: cpnForm.elements.expires_at.value.trim(),
      is_active: Number(cpnForm.elements.is_active.value),
      description: cpnForm.elements.description.value.trim(),
    };

    if (cpnSaveBtn) {
      cpnSaveBtn.disabled = true;
      cpnSaveBtn.textContent = isEdit ? 'Saving…' : 'Creating…';
    }
    try {
      const url = isEdit ? `/api/admin/coupons/${cpnState.editingId}` : '/api/admin/coupons';
      const res = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        showCpnAlert(data.message || 'Could not save promo code.');
        return;
      }
      applyCouponsPayload(data);
      if (data.coupon_id) cpnState.selectedId = data.coupon_id;
      renderCouponsTable();
      closeCouponDrawer();
      loadOverviewSilently();
    } catch (_) {
      showCpnAlert('Network error while saving promo code.');
    } finally {
      if (cpnSaveBtn) {
        cpnSaveBtn.disabled = false;
        cpnSaveBtn.textContent = isEdit ? 'Save Changes' : 'Create Promo';
      }
    }
  });

  // ---------- Journal & Guides Controller ----------
  function showJnAlert(msg) {
    if (!jnAlert) return;
    if (!msg) {
      jnAlert.hidden = true;
      jnAlert.textContent = '';
      return;
    }
    jnAlert.textContent = msg;
    jnAlert.hidden = false;
  }

  function setJnPreview(url) {
    const clean = String(url || '').trim();
    if (jnPreview && jnPlaceholder) {
      if (clean) {
        jnPreview.src = clean;
        jnPreview.hidden = false;
        jnPlaceholder.hidden = true;
      } else {
        jnPreview.removeAttribute('src');
        jnPreview.hidden = true;
        jnPlaceholder.hidden = false;
      }
    }
  }

  function setJnUploadStatus(msg, tone) {
    if (!jnUploadStatus) return;
    jnUploadStatus.textContent = msg || 'Auto-uploads to Cloudinary';
    jnUploadStatus.className = 'drawer-upload-status' + (tone ? ` is-${tone}` : '');
  }

  function updateJnWordCounter() {
    if (!jnForm) return;
    const text = String(jnForm.elements.body_text?.value || '').trim();
    const words = text ? text.split(/\s+/).length : 0;
    const estMin = Math.max(1, Math.round(words / 180));
    if (jnWordCount) jnWordCount.textContent = `${words} word${words === 1 ? '' : 's'} · ~${estMin} min`;
  }

  function extractHeadings(raw) {
    return String(raw || '')
      .split(/\n+/)
      .map((line) => line.trim())
      .filter((line) => line.startsWith('## '))
      .map((line) => line.slice(3).trim())
      .filter(Boolean);
  }

  function renderArticleBodyPreview(raw) {
    const str = String(raw || '').trim();
    if (!str) return '<p>No body content added yet. Switch to Inline Editor to start writing.</p>';
    return str
      .split(/\n{2,}/)
      .map((block) => block.trim())
      .filter(Boolean)
      .map((block) => {
        if (block.startsWith('## ')) {
          return `<h5>${esc(block.slice(3))}</h5>`;
        }
        if (block.startsWith('"') && block.endsWith('"') && block.length > 2) {
          return `<blockquote>${esc(block.slice(1, -1))}</blockquote>`;
        }
        const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
        if (lines.length && lines.every((l) => l.startsWith('- '))) {
          return `<ul class="jn-takeaway-list">${lines.map((l) => `<li>${esc(l.slice(2))}</li>`).join('')}</ul>`;
        }
        return `<p>${esc(block).replace(/\n/g, '<br>')}</p>`;
      })
      .join('');
  }

  function renderTopicTabs() {
    if (!jnTopicTabs) return;
    const counts = {};
    jnState.items.forEach((a) => {
      counts[a.category_tag] = (counts[a.category_tag] || 0) + 1;
    });
    const tabs = [{ key: 'all', label: 'All', count: jnState.items.length }]
      .concat(jnState.summary.categories.map((c) => ({ key: c, label: c, count: counts[c] || 0 })));
    jnTopicTabs.innerHTML = tabs
      .map(
        (t) => `<button type="button" role="tab" class="jn-topic-chip${jnState.cat === t.key ? ' is-active' : ''}" data-jn-topic="${esc(t.key)}" aria-selected="${jnState.cat === t.key}">${esc(t.label)} <em>${t.count}</em></button>`
      )
      .join('');
    jnTopicTabs.querySelectorAll('[data-jn-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        jnState.cat = btn.dataset.jnTopic || 'all';
        renderJournalStudio();
      });
    });
  }

  function applyJournalPayload(data) {
    jnState.items = Array.isArray(data.items) ? data.items : [];
    const s = data.summary || {};
    jnState.summary = {
      total: Number(s.total || 0),
      published: Number(s.published || 0),
      drafts: Number(s.drafts || 0),
      avgReadMin: Number(s.avgReadMin || 0),
      totalReadMin: Number(s.totalReadMin || 0),
      categoryCount: Number(s.categoryCount || 0),
      categories: Array.isArray(s.categories) ? s.categories : [],
    };

    if (jnSummaryLine) {
      jnSummaryLine.textContent = `${jnState.summary.published} published · ${jnState.summary.drafts} drafts · ${jnState.summary.totalReadMin} min archive`;
    }
    const sb = document.querySelector('[data-sb-journal]');
    if (sb) sb.textContent = String(jnState.summary.published);

    if (jnState.cat !== 'all' && !jnState.summary.categories.includes(jnState.cat)) {
      jnState.cat = 'all';
    }
    renderTopicTabs();
  }

  async function loadAdminJournal(preferredId) {
    if (!journalPanel) return;
    try {
      const res = await fetch('/api/admin/journal', {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
      });
      if (res.status === 401) {
        window.location.replace('/login?reason=restricted');
        return;
      }
      const data = await res.json();
      if (!res.ok || !data.ok) return;
      applyJournalPayload(data);
      if (preferredId !== undefined) jnState.selectedId = preferredId;
      renderJournalStudio();
    } catch (_) {
      // Keep current state on transient error
    }
  }

  function getFilteredJournal() {
    const q = (jnState.search || '').trim().toLowerCase();
    const list = jnState.items.filter((a) => {
      if (jnState.status === 'published' && a.is_published !== 1) return false;
      if (jnState.status === 'draft' && a.is_published !== 0) return false;
      if (jnState.cat !== 'all' && a.category_tag !== jnState.cat) return false;
      if (q) {
        const hay = `${a.title} ${a.slug} ${a.category_tag} ${a.excerpt}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    if (jnState.sort === 'read_desc') {
      list.sort((a, b) => b.read_minutes - a.read_minutes || b.article_id - a.article_id);
    } else if (jnState.sort === 'title_asc') {
      list.sort((a, b) => String(a.title).localeCompare(String(b.title)));
    }
    return list;
  }

  async function toggleArticlePublish(a, btn) {
    if (btn) btn.disabled = true;
    try {
      const res = await fetch(`/api/admin/journal/${a.article_id}/status`, {
        method: 'PATCH',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_published: a.is_published === 1 ? 0 : 1 }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        applyJournalPayload(data);
        if (jnState.selectedId === a.article_id && jnForm) {
          jnForm.elements.is_published.value = String(a.is_published === 1 ? 0 : 1);
        }
        renderJournalStudio();
        loadOverviewSilently();
      }
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function populateJnForm(a) {
    if (!jnForm) return;
    jnForm.reset();
    showJnAlert('');
    setJnUploadStatus('Auto-uploads to Cloudinary', '');
    jnState.isDirty = false;

    if (a) {
      jnState.editingId = a.article_id;
      jnState.slugTouched = true;
      jnForm.elements.article_id.value = a.article_id;
      jnForm.elements.title.value = a.title || '';
      jnForm.elements.slug.value = a.slug || '';
      jnForm.elements.category_tag.value = a.category_tag || 'Studio Guide';
      jnForm.elements.is_published.value = String(a.is_published === 0 ? 0 : 1);
      jnForm.elements.read_minutes.value = a.read_minutes || '';
      jnForm.elements.cover_image.value = a.cover_image || '';
      jnForm.elements.excerpt.value = a.excerpt || '';
      jnForm.elements.body_text.value = a.body_text || '';
      setJnPreview(a.cover_image || '');
      if (jnDeleteBtn) jnDeleteBtn.hidden = false;
      if (jnSaveBtn) jnSaveBtn.textContent = 'Save Changes';
    } else {
      jnState.editingId = null;
      jnState.slugTouched = false;
      jnForm.elements.article_id.value = '';
      jnForm.elements.category_tag.value = 'Materials';
      jnForm.elements.is_published.value = '1';
      jnForm.elements.read_minutes.value = '';
      setJnPreview('');
      if (jnDeleteBtn) jnDeleteBtn.hidden = true;
      if (jnSaveBtn) jnSaveBtn.textContent = 'Publish Article';
    }
    updateJnWordCounter();
    syncStagePill();
  }

  function syncStagePill() {
    if (!jnStagePill) return;
    if (jnState.selectedId === 'new') {
      jnStagePill.hidden = false;
      jnStagePill.textContent = 'New Draft';
    } else if (jnState.isDirty) {
      jnStagePill.hidden = false;
      jnStagePill.textContent = 'Unsaved edits';
    } else {
      jnStagePill.hidden = true;
    }
  }

  function setStageMode(mode) {
    jnState.mode = mode === 'edit' ? 'edit' : 'preview';
    jnModeBtns.forEach((btn) => {
      const active = btn.dataset.jnMode === jnState.mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (jnPreviewPane) jnPreviewPane.hidden = jnState.mode !== 'preview';
    if (jnEditorPane) jnEditorPane.hidden = jnState.mode !== 'edit';
    if (jnState.mode === 'preview') {
      renderStagePreview();
    }
  }

  function getPreviewSourceArticle() {
    if (jnForm && (jnState.selectedId === 'new' || jnState.isDirty)) {
      const bodyStr = String(jnForm.elements.body_text.value || '').trim();
      const words = bodyStr ? bodyStr.split(/\s+/).length : 0;
      return {
        article_id: jnState.editingId,
        title: jnForm.elements.title.value.trim() || 'Untitled Essay',
        slug: jnForm.elements.slug.value.trim() || 'untitled-essay',
        category_tag: jnForm.elements.category_tag.value || 'Materials',
        is_published: Number(jnForm.elements.is_published.value) === 0 ? 0 : 1,
        read_minutes: Number(jnForm.elements.read_minutes.value) || Math.max(1, Math.round(words / 180)),
        word_count: words,
        cover_image: jnForm.elements.cover_image.value.trim(),
        excerpt: jnForm.elements.excerpt.value.trim(),
        body_text: bodyStr,
        published_at: new Date().toISOString(),
      };
    }
    return jnState.items.find((x) => x.article_id === jnState.selectedId) || null;
  }

  function renderStagePreview() {
    if (!jnPreviewPane || !jnStageActions) return;
    const a = getPreviewSourceArticle();
    syncStagePill();

    if (!a) {
      jnStageActions.innerHTML = '';
      jnPreviewPane.innerHTML = '<div class="prod-empty jn-empty"><h3>Select an essay or click + Compose</h3><p>Your issue reader and inline editor live here.</p></div>';
      return;
    }

    const saved = jnState.items.find((x) => x.article_id === jnState.selectedId) || null;
    const stLabel = a.is_published === 1 ? 'Published' : 'Draft';
    const stClass = a.is_published === 1 ? 'published' : 'draft';
    const headings = extractHeadings(a.body_text);

    jnStageActions.innerHTML = saved
      ? `
        <button type="button" class="ord-act-btn ord-act-btn--ghost" data-jn-st-toggle>${saved.is_published === 1 ? 'Move to Draft' : 'Publish'}</button>
        <button type="button" class="ord-act-btn ord-act-btn--ghost" data-jn-st-copy>Copy Link</button>
        <a class="ord-act-btn ord-act-btn--ghost" href="http://localhost:8080/SKETCHIFY/journal.jsp" target="_blank" rel="noopener">Storefront &#8599;</a>
        <button type="button" class="ord-act-btn ord-act-btn--danger" data-jn-st-del>Delete</button>`
      : '';

    jnStageActions.querySelector('[data-jn-st-toggle]')?.addEventListener('click', (e) => {
      toggleArticlePublish(saved, e.currentTarget);
    });
    jnStageActions.querySelector('[data-jn-st-copy]')?.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      navigator.clipboard?.writeText(`http://localhost:8080/SKETCHIFY/journal.jsp#${saved.slug}`).catch(() => {});
      btn.textContent = 'Copied ✓';
      setTimeout(() => { btn.textContent = 'Copy Link'; }, 1400);
    });
    jnStageActions.querySelector('[data-jn-st-del]')?.addEventListener('click', () => openDeleteJournalModal(saved));

    const outlineHtml = headings.length
      ? `<div class="jn-sheet-outline"><span class="jn-outline-label">Outline</span>${headings.map((h, i) => `<span class="jn-outline-chip"><em>0${i + 1}</em>${esc(h)}</span>`).join('')}</div>`
      : '';

    jnPreviewPane.innerHTML = `
      <div class="jn-sheet-hero">
        <img class="jn-sheet-cover" src="${esc(a.cover_image || '/img/logo.png')}" alt="${esc(a.title)}">
        <div class="jn-sheet-head-copy">
          <div class="jn-sheet-badges">
            <span class="jn-topic-pill">${esc(a.category_tag)}</span>
            <span class="cust-tag jn-state--${stClass}">${stLabel}</span>
            <span>${esc(formatOrderDate(a.published_at, false))}</span>
          </div>
          <h3 class="jn-sheet-title">${esc(a.title)}</h3>
          <p class="jn-sheet-slug">/journal/${esc(a.slug)}</p>
          <div class="jn-sheet-stats">
            <div class="jn-stat-chip"><span>Read Time</span><strong>${a.read_minutes} min</strong></div>
            <div class="jn-stat-chip"><span>Words</span><strong>${a.word_count || 0}</strong></div>
            <div class="jn-stat-chip"><span>Sections</span><strong>${headings.length}</strong></div>
            <div class="jn-stat-chip"><span>Status</span><strong>${stLabel}</strong></div>
          </div>
        </div>
      </div>
      ${a.excerpt ? `<div class="jn-sheet-deck">${esc(a.excerpt)}</div>` : ''}
      ${outlineHtml}
      <div class="jn-sheet-body">${renderArticleBodyPreview(a.body_text)}</div>
    `;
  }

  function renderJournalStudio() {
    if (!jnShelfEl) return;
    const list = getFilteredJournal();

    document.querySelectorAll('[data-jn-status]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.jnStatus === jnState.status);
    });
    renderTopicTabs();

    if (jnRangeLabel) {
      jnRangeLabel.textContent = list.length === jnState.items.length
        ? `${list.length} essay${list.length === 1 ? '' : 's'}`
        : `${list.length} of ${jnState.items.length}`;
    }

    if (!list.length) {
      jnShelfEl.innerHTML = '';
      if (jnEmpty) jnEmpty.hidden = false;
      if (jnState.selectedId !== 'new') {
        jnState.selectedId = null;
        renderStagePreview();
      }
      return;
    }

    if (jnEmpty) jnEmpty.hidden = true;

    if (jnState.selectedId !== 'new' && !list.some((x) => x.article_id === jnState.selectedId)) {
      jnState.selectedId = list[0].article_id;
      populateJnForm(list[0]);
    }

    jnShelfEl.innerHTML = list
      .map((a) => {
        const active = jnState.selectedId === a.article_id;
        const stLabel = a.is_published === 1 ? 'Published' : 'Draft';
        const stClass = a.is_published === 1 ? 'published' : 'draft';
        return `
          <button type="button" class="jn-issue-card${active ? ' is-active' : ''}" data-jn-select="${a.article_id}">
            <div class="jn-issue-thumb">
              <img src="${esc(a.cover_image || '/img/logo.png')}" alt="" loading="lazy">
              <span class="jn-issue-time">${a.read_minutes}m</span>
            </div>
            <div class="jn-issue-copy">
              <div class="jn-issue-meta">
                <span class="jn-topic-pill">${esc(a.category_tag)}</span>
                <span class="cust-tag jn-state--${stClass}">${stLabel}</span>
              </div>
              <h4 class="jn-issue-title">${esc(a.title)}</h4>
              <span class="jn-issue-foot">${esc(formatOrderDate(a.published_at, false))} &middot; ${a.word_count || 0} words</span>
            </div>
          </button>`;
      })
      .join('');

    jnShelfEl.querySelectorAll('[data-jn-select]').forEach((card) => {
      card.addEventListener('click', () => {
        const aid = Number(card.dataset.jnSelect);
        const found = jnState.items.find((x) => x.article_id === aid);
        if (!found) return;
        jnState.selectedId = aid;
        populateJnForm(found);
        jnShelfEl.querySelectorAll('[data-jn-select]').forEach((c) => {
          c.classList.toggle('is-active', Number(c.dataset.jnSelect) === aid);
        });
        renderStagePreview();
      });
    });

    if (jnState.mode === 'preview') renderStagePreview();
  }

  function startNewJournalCompose() {
    jnState.selectedId = 'new';
    populateJnForm(null);
    if (jnShelfEl) {
      jnShelfEl.querySelectorAll('[data-jn-select]').forEach((c) => c.classList.remove('is-active'));
    }
    if (jnStageActions) jnStageActions.innerHTML = '';
    setStageMode('edit');
    setTimeout(() => jnForm?.elements.title?.focus(), 40);
  }

  function openDeleteJournalModal(a) {
    openModal(
      `Remove Article #${a.article_id}`,
      'Delete journal article?',
      `
        <p style="margin:0 0 10px; font-size:0.93rem;"><strong>${esc(a.title)}</strong></p>
        <p style="margin:0; font-size:0.88rem; color:var(--muted);">This permanently removes the article from Oracle (${esc(a.category_tag)}).</p>
        <div class="modal-confirm-actions">
          <button type="button" class="pill-btn" data-confirm-cancel>Cancel</button>
          <button type="button" class="danger-btn" data-confirm-jn-del="${a.article_id}">Delete Article</button>
        </div>
      `
    );
    modalBody?.querySelector('[data-confirm-cancel]')?.addEventListener('click', closeModal);
    modalBody?.querySelector('[data-confirm-jn-del]')?.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      btn.textContent = 'Deleting…';
      try {
        const res = await fetch(`/api/admin/journal/${a.article_id}`, {
          method: 'DELETE',
          credentials: 'same-origin',
        });
        const data = await res.json();
        if (res.ok && data.ok) {
          closeModal();
          jnState.selectedId = null;
          jnState.isDirty = false;
          applyJournalPayload(data);
          setStageMode('preview');
          renderJournalStudio();
          loadOverviewSilently();
        } else {
          btn.disabled = false;
          btn.textContent = 'Delete Article';
        }
      } catch (_) {
        btn.disabled = false;
        btn.textContent = 'Delete Article';
      }
    });
  }

  addJournalBtn?.addEventListener('click', startNewJournalCompose);
  jnComposeBtn?.addEventListener('click', startNewJournalCompose);
  jnModeBtns.forEach((btn) => btn.addEventListener('click', () => setStageMode(btn.dataset.jnMode)));

  jnCancelBtn?.addEventListener('click', () => {
    if (jnState.selectedId === 'new') {
      jnState.selectedId = jnState.items[0]?.article_id || null;
    }
    const cur = jnState.items.find((x) => x.article_id === jnState.selectedId) || null;
    populateJnForm(cur);
    setStageMode('preview');
    renderJournalStudio();
  });

  jnDeleteBtn?.addEventListener('click', () => {
    const a = jnState.items.find((x) => x.article_id === jnState.editingId);
    if (a) openDeleteJournalModal(a);
  });

  document.querySelectorAll('[data-jn-status]').forEach((btn) => {
    btn.addEventListener('click', () => {
      jnState.status = btn.dataset.jnStatus || 'all';
      renderJournalStudio();
    });
  });
  jnSearchInput?.addEventListener('input', () => {
    jnState.search = jnSearchInput.value;
    renderJournalStudio();
  });
  jnSortSelect?.addEventListener('change', () => {
    jnState.sort = jnSortSelect.value || 'newest';
    renderJournalStudio();
  });
  jnResetBtn?.addEventListener('click', () => {
    jnState.status = 'all';
    jnState.cat = 'all';
    jnState.sort = 'newest';
    jnState.search = '';
    if (jnSearchInput) jnSearchInput.value = '';
    if (jnSortSelect) jnSortSelect.value = 'newest';
    renderJournalStudio();
  });

  jnImgUrl?.addEventListener('input', () => {
    jnState.isDirty = true;
    setJnPreview(jnImgUrl.value);
    syncStagePill();
  });
  jnFile?.addEventListener('change', () => {
    const file = jnFile.files && jnFile.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setJnUploadStatus('Select an image file', 'err');
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result || '');
      setJnPreview(dataUrl);
      setJnUploadStatus('Uploading to Cloudinary…', '');
      if (jnSaveBtn) jnSaveBtn.disabled = true;
      try {
        const res = await fetch('/api/admin/upload-image', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ filename: file.name, dataUrl }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          setJnUploadStatus(data.message || 'Upload failed', 'err');
          return;
        }
        if (jnImgUrl) jnImgUrl.value = data.url;
        jnState.isDirty = true;
        setJnPreview(data.url);
        setJnUploadStatus('Uploaded to Cloudinary', 'ok');
        syncStagePill();
      } catch (_) {
        setJnUploadStatus('Upload failed — paste URL instead', 'err');
      } finally {
        if (jnSaveBtn) jnSaveBtn.disabled = false;
        jnFile.value = '';
      }
    };
    reader.readAsDataURL(file);
  });

  if (jnForm) {
    const markDirty = () => {
      if (jnState.selectedId !== 'new') jnState.isDirty = true;
      syncStagePill();
    };
    jnForm.elements.title?.addEventListener('input', () => {
      if (!jnState.editingId && !jnState.slugTouched && jnForm.elements.slug) {
        jnForm.elements.slug.value = slugifyLocal(jnForm.elements.title.value).slice(0, 110);
      }
      markDirty();
    });
    jnForm.elements.slug?.addEventListener('input', () => {
      jnState.slugTouched = true;
      markDirty();
    });
    jnForm.elements.category_tag?.addEventListener('change', markDirty);
    jnForm.elements.read_minutes?.addEventListener('input', markDirty);
    jnForm.elements.excerpt?.addEventListener('input', markDirty);
    jnForm.elements.body_text?.addEventListener('input', () => {
      updateJnWordCounter();
      markDirty();
    });
    jnForm.elements.is_published?.addEventListener('change', () => {
      if (!jnState.editingId && jnSaveBtn) {
        jnSaveBtn.textContent = jnForm.elements.is_published.value === '0' ? 'Save Draft' : 'Publish Article';
      }
      markDirty();
    });

    jnForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      showJnAlert('');

      const isEdit = Boolean(jnState.editingId);
      const title = jnForm.elements.title.value.trim();
      if (!title) {
        showJnAlert('Please enter an article title.');
        return;
      }

      const payload = {
        title,
        slug: jnForm.elements.slug.value.trim(),
        category_tag: jnForm.elements.category_tag.value,
        is_published: Number(jnForm.elements.is_published.value),
        read_minutes: jnForm.elements.read_minutes.value.trim() ? Number(jnForm.elements.read_minutes.value) : undefined,
        cover_image: jnForm.elements.cover_image.value.trim(),
        excerpt: jnForm.elements.excerpt.value.trim(),
        body_text: jnForm.elements.body_text.value.trim(),
      };

      if (jnSaveBtn) {
        jnSaveBtn.disabled = true;
        jnSaveBtn.textContent = isEdit ? 'Saving…' : 'Publishing…';
      }
      try {
        const url = isEdit ? `/api/admin/journal/${jnState.editingId}` : '/api/admin/journal';
        const res = await fetch(url, {
          method: isEdit ? 'PUT' : 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          showJnAlert(data.message || 'Could not save article.');
          return;
        }
        applyJournalPayload(data);
        const savedId = data.article_id || jnState.editingId;
        jnState.selectedId = savedId;
        jnState.isDirty = false;
        const savedObj = jnState.items.find((x) => x.article_id === savedId) || null;
        populateJnForm(savedObj);
        setStageMode('preview');
        renderJournalStudio();
        loadOverviewSilently();
      } catch (_) {
        showJnAlert('Network error while saving article.');
      } finally {
        if (jnSaveBtn) {
          jnSaveBtn.disabled = false;
          jnSaveBtn.textContent = isEdit ? 'Save Changes' : 'Publish Article';
        }
      }
    });
  }

  // ---------- Reviews & Q&A Moderation Desk ----------
  const rqStarPills = document.querySelector('[data-rq-star-pills]');
  const rqStreamEl = document.querySelector('[data-rq-stream]');
  const rqEmptyEl = document.querySelector('[data-rq-empty]');
  const rqResetBtn = document.querySelector('[data-rq-reset]');
  const rqActiveChip = document.querySelector('[data-rq-active-chip]');
  const rqProdFilter = document.querySelector('[data-rq-prod-filter]');
  const rqSearchInput = document.querySelector('[data-rq-search]');
  const rqSortSelect = document.querySelector('[data-rq-sort]');
  const rqFaqDrawer = document.querySelector('[data-rq-faq-drawer]');
  const rqFaqForm = document.querySelector('[data-rq-faq-form]');
  const rqFaqProdSelect = document.querySelector('[data-rq-faq-product-select]');
  const rqFaqAlert = document.querySelector('[data-rq-faq-alert]');
  const rqFaqSave = document.querySelector('[data-rq-faq-save]');

  const rqState = {
    reviews: [],
    questions: [],
    discussedProducts: [],
    productsCatalog: [],
    summary: {
      reviewsTotal: 0,
      reviewsPending: 0,
      reviewsApproved: 0,
      avgRating: 0,
      starDist: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
      questionsTotal: 0,
      questionsUnanswered: 0,
      questionsAnswered: 0,
      answeredRatePct: 100,
      livePublishedCount: 0,
      actionQueueCount: 0,
    },
    stream: 'all',
    status: 'all',
    starFilter: 0,
    productIdFilter: null,
    sort: 'priority',
    search: '',
    activeComposer: null, // { kind: 'review' | 'qa', id: number }
  };

  function rqStarsHtml(rating) {
    const n = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
    return '★'.repeat(n) + '☆'.repeat(5 - n);
  }

  function rqFormatDate(iso) {
    if (!iso) return 'Recent';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return 'Recent';
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function showRqFaqAlert(msg) {
    if (!rqFaqAlert) return;
    rqFaqAlert.textContent = msg || '';
    rqFaqAlert.hidden = !msg;
  }

  function openRqFaqDrawer() {
    if (!rqFaqDrawer) return;
    showRqFaqAlert('');
    rqFaqDrawer.hidden = false;
    setTimeout(() => rqFaqProdSelect?.focus(), 60);
  }

  function closeRqFaqDrawer() {
    if (rqFaqDrawer) rqFaqDrawer.hidden = true;
  }

  function applyReviewsQnaPayload(data) {
    if (!data) return;
    rqState.reviews = Array.isArray(data.reviews) ? data.reviews : [];
    rqState.questions = Array.isArray(data.questions) ? data.questions : [];
    rqState.discussedProducts = Array.isArray(data.discussedProducts) ? data.discussedProducts : [];
    if (Array.isArray(data.productsCatalog) && data.productsCatalog.length) {
      rqState.productsCatalog = data.productsCatalog;
      renderRqFaqProdSelect();
    }
    if (data.summary) rqState.summary = data.summary;

    const s = rqState.summary;
    const setTxt = (sel, v) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = String(v);
    };
    setTxt('[data-sb-reviews]', s.actionQueueCount);
    setTxt('[data-rq-avg]', Number(s.avgRating || 0).toFixed(1));
    setTxt('[data-rq-stars]', rqStarsHtml(Math.round(s.avgRating || 0)));
    setTxt('[data-rq-rev-sub]', `${s.reviewsTotal} reviews · ${s.questionsTotal} Q&A`);
    setTxt('[data-rq-pending-cnt]', s.reviewsPending);
    setTxt('[data-rq-unanswered-cnt]', s.questionsUnanswered);
    setTxt('[data-rq-resp-rate]', `${s.answeredRatePct}% Q&A answered`);
    setTxt('[data-rq-live-cnt]', s.livePublishedCount);
    setTxt('[data-rq-cnt-all]', s.reviewsTotal + s.questionsTotal);
    setTxt('[data-rq-cnt-rev]', s.reviewsTotal);
    setTxt('[data-rq-cnt-qa]', s.questionsTotal);

    renderRqStarPills();
    renderRqProductSelect();
    renderRqActiveChip();
    renderRqStream();
  }

  function renderRqFaqProdSelect() {
    if (!rqFaqProdSelect) return;
    const prev = rqFaqProdSelect.value;
    rqFaqProdSelect.innerHTML = ['<option value="">Select a product…</option>']
      .concat(rqState.productsCatalog.map((p) => `<option value="${p.product_id}">${esc(p.title)}</option>`))
      .join('');
    if (prev) rqFaqProdSelect.value = prev;
  }

  function renderRqStarPills() {
    if (!rqStarPills) return;
    const dist = rqState.summary.starDist || { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    const pills = [5, 4, 3, 2, 1]
      .filter((star) => Number(dist[star] || 0) > 0)
      .map((star) => {
        const cnt = Number(dist[star] || 0);
        const active = rqState.starFilter === star;
        return `<button type="button" class="rq-star-pill${active ? ' is-active' : ''}" data-rq-star-filter="${star}" aria-pressed="${active}">${star}★ · ${cnt}</button>`;
      });
    rqStarPills.innerHTML = pills.join('');

    rqStarPills.querySelectorAll('[data-rq-star-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const star = Number(btn.dataset.rqStarFilter);
        rqState.starFilter = rqState.starFilter === star ? 0 : star;
        if (rqState.starFilter > 0 && rqState.stream === 'qa') {
          rqState.stream = 'reviews';
          syncRqStreamTabs();
        }
        renderRqStarPills();
        renderRqActiveChip();
        renderRqStream();
      });
    });
  }

  function renderRqProductSelect() {
    if (!rqProdFilter) return;
    const curVal = rqState.productIdFilter != null ? String(rqState.productIdFilter) : 'all';
    const opts = ['<option value="all">All Products</option>'].concat(
      rqState.discussedProducts.map((p) => {
        const total = p.reviewCount + p.questionCount;
        return `<option value="${p.product_id}">${esc(p.title)} (${total})</option>`;
      })
    );
    rqProdFilter.innerHTML = opts.join('');
    rqProdFilter.value = rqState.discussedProducts.some((p) => String(p.product_id) === curVal) ? curVal : 'all';
  }

  function renderRqActiveChip() {
    if (!rqActiveChip) return;
    if (rqState.starFilter <= 0) {
      rqActiveChip.hidden = true;
      return;
    }
    rqActiveChip.textContent = `${rqState.starFilter}★ rating ×`;
    rqActiveChip.hidden = false;
  }

  function syncRqStreamTabs() {
    document.querySelectorAll('[data-rq-stream-tab]').forEach((btn) => {
      const on = btn.dataset.rqStreamTab === rqState.stream;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', String(on));
    });
  }

  function syncRqStatusPills() {
    document.querySelectorAll('[data-rq-status]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.rqStatus === rqState.status);
    });
  }

  function buildRqFilteredStream() {
    const q = rqState.search.trim().toLowerCase();
    const list = [];

    if (rqState.stream === 'all' || rqState.stream === 'reviews') {
      rqState.reviews.forEach((r) => {
        const isPending = r.is_approved === 0;
        if (rqState.status === 'action' && !isPending) return;
        if (rqState.status === 'live' && isPending) return;
        if (rqState.status === 'hidden' && !isPending) return;
        if (rqState.starFilter > 0 && Math.round(r.rating) !== rqState.starFilter) return;
        if (rqState.productIdFilter != null && r.product_id !== rqState.productIdFilter) return;
        if (q) {
          const hay = `${r.product_title} ${r.author_name} ${r.surface_tag} ${r.review_text} ${r.admin_reply}`.toLowerCase();
          if (!hay.includes(q)) return;
        }
        list.push({ kind: 'review', item: r, priority: isPending ? 0 : 1, rating: r.rating, ts: new Date(r.created_at || 0).getTime() });
      });
    }

    if (rqState.stream === 'all' || rqState.stream === 'qa') {
      if (rqState.starFilter === 0) {
        rqState.questions.forEach((qa) => {
          const hasAnswer = qa.answer_text.trim().length > 0;
          const isHidden = qa.is_published === 0;
          if (rqState.status === 'action' && hasAnswer) return;
          if (rqState.status === 'live' && (!hasAnswer || isHidden)) return;
          if (rqState.status === 'hidden' && !isHidden) return;
          if (rqState.productIdFilter != null && qa.product_id !== rqState.productIdFilter) return;
          if (q) {
            const hay = `${qa.product_title} ${qa.asker_name} ${qa.question_text} ${qa.answer_text}`.toLowerCase();
            if (!hay.includes(q)) return;
          }
          list.push({ kind: 'qa', item: qa, priority: !hasAnswer ? 0 : 1, rating: 3, ts: new Date(qa.created_at || 0).getTime() });
        });
      }
    }

    list.sort((a, b) => {
      if (rqState.sort === 'newest') return b.ts - a.ts;
      if (rqState.sort === 'lowest') return a.rating - b.rating || b.ts - a.ts;
      if (rqState.sort === 'highest') return b.rating - a.rating || b.ts - a.ts;
      return a.priority - b.priority || b.ts - a.ts;
    });
    return list;
  }

  function isComposerOpen(kind, id) {
    return Boolean(rqState.activeComposer && rqState.activeComposer.kind === kind && rqState.activeComposer.id === id);
  }

  function renderRqStream() {
    if (!rqStreamEl || !rqEmptyEl) return;
    const entries = buildRqFilteredStream();
    if (!entries.length) {
      rqStreamEl.innerHTML = '';
      rqEmptyEl.hidden = false;
      return;
    }
    rqEmptyEl.hidden = true;

    rqStreamEl.innerHTML = entries
      .map((entry) => {
        if (entry.kind === 'review') {
          const r = entry.item;
          const isPending = r.is_approved === 0;
          const replyOpen = isComposerOpen('review', r.review_id);

          return `<article class="dash-card rq-card${isPending ? ' rq-card--pending' : ''}" data-rq-rev-card="${r.review_id}">
            <div class="rq-card-head">
              <div class="rq-prod-meta">
                <img class="rq-prod-thumb" src="${esc(r.product_image || '/assets/img/logo.png')}" alt="" loading="lazy">
                <div class="rq-prod-text">
                  <span class="rq-prod-title">${esc(r.product_title)}</span>
                  <span class="rq-prod-sub">Review · ${esc(rqFormatDate(r.created_at))}</span>
                </div>
              </div>
              <span class="rq-status-badge ${isPending ? 'rq-status-badge--pending' : 'rq-status-badge--live'}">${isPending ? 'Pending' : 'Live'}</span>
            </div>

            <div class="rq-card-body">
              <div class="rq-meta-stars">
                <span>${rqStarsHtml(r.rating)}</span>
                <span>· Tested on ${esc(r.surface_tag || 'Sketchbook')}</span>
              </div>
              <p class="rq-quote">“${esc(r.review_text)}”</p>

              ${r.admin_reply && !replyOpen
                ? `<div class="rq-reply-box">
                    <div class="rq-reply-head">
                      <strong>Sketchify Studio</strong>
                      <span>${esc(rqFormatDate(r.replied_at))}</span>
                    </div>
                    <p>${esc(r.admin_reply)}</p>
                  </div>`
                : ''}

              ${replyOpen
                ? `<div class="rq-inline-composer" data-rq-rev-composer="${r.review_id}">
                    <textarea class="rq-composer-textarea" data-rq-rev-textarea="${r.review_id}" placeholder="Write a warm studio reply to ${esc(r.author_name)}…">${esc(r.admin_reply || '')}</textarea>
                    <div class="rq-composer-foot">
                      <button type="button" class="rq-link-btn" data-rq-cancel-composer>Cancel</button>
                      <button type="button" class="rq-cta-btn" data-rq-rev-save-reply="${r.review_id}">Save Reply</button>
                      ${isPending ? `<button type="button" class="rq-cta-btn rq-cta-btn--sage" data-rq-rev-approve-reply="${r.review_id}">Approve &amp; Reply</button>` : ''}
                    </div>
                  </div>`
                : ''}
            </div>

            <div class="rq-card-foot">
              <span class="rq-author-line"><strong>${esc(r.author_name)}</strong> · ${esc(r.skill_level || 'Artist')}</span>
              <div class="rq-actions">
                ${isPending
                  ? `<button type="button" class="rq-cta-btn rq-cta-btn--sage" data-rq-rev-status="${r.review_id}" data-next-status="1">Approve</button>`
                  : `<button type="button" class="rq-link-btn" data-rq-rev-status="${r.review_id}" data-next-status="0">Hide</button>`}
                <button type="button" class="rq-link-btn" data-rq-rev-toggle-reply="${r.review_id}">${r.admin_reply ? 'Edit Reply' : 'Reply'}</button>
                <button type="button" class="rq-link-btn rq-link-btn--danger" data-rq-rev-delete="${r.review_id}">Delete</button>
              </div>
            </div>
          </article>`;
        }

        const q = entry.item;
        const hasAnswer = q.answer_text.trim().length > 0;
        const isHidden = q.is_published === 0;
        const editorOpen = isComposerOpen('qa', q.question_id);
        const cardCls = !hasAnswer ? ' rq-card--unanswered' : isHidden ? ' rq-card--hidden' : '';
        const statusCls = !hasAnswer ? 'rq-status-badge--unanswered' : isHidden ? 'rq-status-badge--hidden' : 'rq-status-badge--live';
        const statusLabel = !hasAnswer ? 'Needs Answer' : isHidden ? 'Hidden' : 'Live';

        return `<article class="dash-card rq-card${cardCls}" data-rq-qa-card="${q.question_id}">
          <div class="rq-card-head">
            <div class="rq-prod-meta">
              <img class="rq-prod-thumb" src="${esc(q.product_image || '/assets/img/logo.png')}" alt="" loading="lazy">
              <div class="rq-prod-text">
                <span class="rq-prod-title">${esc(q.product_title)}</span>
                <span class="rq-prod-sub">Buyer Q&amp;A · ${esc(rqFormatDate(q.created_at))}</span>
              </div>
            </div>
            <span class="rq-status-badge ${statusCls}">${statusLabel}</span>
          </div>

          <div class="rq-card-body">
            <h4 class="rq-question-text">${esc(q.question_text)}</h4>

            ${hasAnswer && !editorOpen
              ? `<div class="rq-reply-box">
                  <div class="rq-reply-head">
                    <strong>${esc(q.answered_by || 'Sketchify Studio')}</strong>
                    <span>${esc(rqFormatDate(q.answered_at))}</span>
                  </div>
                  <p>${esc(q.answer_text)}</p>
                </div>`
              : ''}

            ${!hasAnswer && !editorOpen
              ? '<p class="rq-unanswered-note">No studio answer published yet.</p>'
              : ''}

            ${editorOpen
              ? `<div class="rq-inline-composer" data-rq-qa-composer="${q.question_id}">
                  <textarea class="rq-composer-textarea" data-rq-qa-textarea="${q.question_id}" placeholder="Write the official studio answer shown on the product page…">${esc(q.answer_text || '')}</textarea>
                  <div class="rq-composer-foot">
                    <button type="button" class="rq-link-btn" data-rq-cancel-composer>Cancel</button>
                    <button type="button" class="rq-cta-btn" data-rq-qa-publish="${q.question_id}">${hasAnswer ? 'Save Answer' : 'Publish Answer'}</button>
                  </div>
                </div>`
              : ''}
          </div>

          <div class="rq-card-foot">
            <span class="rq-author-line">Asked by <strong>${esc(q.asker_name)}</strong></span>
            <div class="rq-actions">
              ${!hasAnswer && !editorOpen
                ? `<button type="button" class="rq-cta-btn" data-rq-qa-edit="${q.question_id}">Write Answer</button>`
                : ''}
              ${hasAnswer && !editorOpen
                ? `<button type="button" class="rq-link-btn" data-rq-qa-edit="${q.question_id}">Edit</button>`
                : ''}
              ${hasAnswer
                ? `<button type="button" class="rq-link-btn" data-rq-qa-vis="${q.question_id}" data-next-pub="${isHidden ? '1' : '0'}">${isHidden ? 'Publish' : 'Hide'}</button>`
                : ''}
              <button type="button" class="rq-link-btn rq-link-btn--danger" data-rq-qa-delete="${q.question_id}">Delete</button>
            </div>
          </div>
        </article>`;
      })
      .join('');

    bindRqStreamEvents();
  }

  function bindRqStreamEvents() {
    if (!rqStreamEl) return;

    rqStreamEl.querySelectorAll('[data-rq-cancel-composer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        rqState.activeComposer = null;
        renderRqStream();
      });
    });

    // Review status toggle
    rqStreamEl.querySelectorAll('[data-rq-rev-status]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const rid = Number(btn.dataset.rqRevStatus);
        const nextStatus = Number(btn.dataset.nextStatus);
        btn.disabled = true;
        try {
          const res = await fetch(`/api/admin/reviews/${rid}/status`, {
            method: 'PATCH',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ is_approved: nextStatus }),
          });
          const data = await res.json();
          if (res.ok && data.ok) {
            applyReviewsQnaPayload(data);
            loadOverviewSilently();
          }
        } finally {
          btn.disabled = false;
        }
      });
    });

    // Review reply open & submit
    rqStreamEl.querySelectorAll('[data-rq-rev-toggle-reply]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rid = Number(btn.dataset.rqRevToggleReply);
        rqState.activeComposer = isComposerOpen('review', rid) ? null : { kind: 'review', id: rid };
        renderRqStream();
        if (rqState.activeComposer) {
          rqStreamEl.querySelector(`[data-rq-rev-textarea="${rid}"]`)?.focus();
        }
      });
    });

    const saveRevReply = async (rid, approve, btn) => {
      const ta = rqStreamEl.querySelector(`[data-rq-rev-textarea="${rid}"]`);
      const reply = (ta?.value || '').trim();
      btn.disabled = true;
      try {
        const res = await fetch(`/api/admin/reviews/${rid}/reply`, {
          method: 'PATCH',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ admin_reply: reply, approve }),
        });
        const data = await res.json();
        if (res.ok && data.ok) {
          rqState.activeComposer = null;
          applyReviewsQnaPayload(data);
          loadOverviewSilently();
        }
      } finally {
        btn.disabled = false;
      }
    };

    rqStreamEl.querySelectorAll('[data-rq-rev-save-reply]').forEach((btn) => {
      btn.addEventListener('click', () => saveRevReply(Number(btn.dataset.rqRevSaveReply), false, btn));
    });
    rqStreamEl.querySelectorAll('[data-rq-rev-approve-reply]').forEach((btn) => {
      btn.addEventListener('click', () => saveRevReply(Number(btn.dataset.rqRevApproveReply), true, btn));
    });

    rqStreamEl.querySelectorAll('[data-rq-rev-delete]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const rid = Number(btn.dataset.rqRevDelete);
        if (!window.confirm('Delete this customer review permanently?')) return;
        btn.disabled = true;
        try {
          const res = await fetch(`/api/admin/reviews/${rid}`, { method: 'DELETE', credentials: 'same-origin' });
          const data = await res.json();
          if (res.ok && data.ok) {
            if (isComposerOpen('review', rid)) rqState.activeComposer = null;
            applyReviewsQnaPayload(data);
            loadOverviewSilently();
          }
        } finally {
          btn.disabled = false;
        }
      });
    });

    // Q&A events
    rqStreamEl.querySelectorAll('[data-rq-qa-edit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = Number(btn.dataset.rqQaEdit);
        rqState.activeComposer = isComposerOpen('qa', qid) ? null : { kind: 'qa', id: qid };
        renderRqStream();
        if (rqState.activeComposer) {
          rqStreamEl.querySelector(`[data-rq-qa-textarea="${qid}"]`)?.focus();
        }
      });
    });

    rqStreamEl.querySelectorAll('[data-rq-qa-publish]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const qid = Number(btn.dataset.rqQaPublish);
        const ta = rqStreamEl.querySelector(`[data-rq-qa-textarea="${qid}"]`);
        const answer = (ta?.value || '').trim();
        if (!answer) {
          ta?.focus();
          return;
        }
        btn.disabled = true;
        try {
          const res = await fetch(`/api/admin/questions/${qid}`, {
            method: 'PATCH',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ answer_text: answer, is_published: 1 }),
          });
          const data = await res.json();
          if (res.ok && data.ok) {
            rqState.activeComposer = null;
            applyReviewsQnaPayload(data);
            loadOverviewSilently();
          }
        } finally {
          btn.disabled = false;
        }
      });
    });

    rqStreamEl.querySelectorAll('[data-rq-qa-vis]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const qid = Number(btn.dataset.rqQaVis);
        const nextPub = Number(btn.dataset.nextPub);
        btn.disabled = true;
        try {
          const res = await fetch(`/api/admin/questions/${qid}`, {
            method: 'PATCH',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ is_published: nextPub }),
          });
          const data = await res.json();
          if (res.ok && data.ok) {
            applyReviewsQnaPayload(data);
            loadOverviewSilently();
          }
        } finally {
          btn.disabled = false;
        }
      });
    });

    rqStreamEl.querySelectorAll('[data-rq-qa-delete]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const qid = Number(btn.dataset.rqQaDelete);
        if (!window.confirm('Delete this Q&A thread permanently?')) return;
        btn.disabled = true;
        try {
          const res = await fetch(`/api/admin/questions/${qid}`, { method: 'DELETE', credentials: 'same-origin' });
          const data = await res.json();
          if (res.ok && data.ok) {
            if (isComposerOpen('qa', qid)) rqState.activeComposer = null;
            applyReviewsQnaPayload(data);
            loadOverviewSilently();
          }
        } finally {
          btn.disabled = false;
        }
      });
    });
  }

  async function loadAdminReviewsQna() {
    try {
      const res = await fetch('/api/admin/reviews-qna', { credentials: 'same-origin', cache: 'no-store' });
      if (res.status === 401) {
        window.location.replace('/login?reason=restricted');
        return;
      }
      const data = await res.json();
      if (res.ok && data.ok) applyReviewsQnaPayload(data);
    } catch (_) {}
  }

  document.querySelectorAll('[data-rq-stream-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      rqState.stream = btn.dataset.rqStreamTab || 'all';
      rqState.activeComposer = null;
      syncRqStreamTabs();
      renderRqStream();
    });
  });

  document.querySelectorAll('[data-rq-status]').forEach((btn) => {
    btn.addEventListener('click', () => {
      rqState.status = btn.dataset.rqStatus || 'all';
      rqState.activeComposer = null;
      syncRqStatusPills();
      renderRqStream();
    });
  });

  document.querySelectorAll('[data-rq-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.rqJump;
      rqState.productIdFilter = null;
      rqState.starFilter = 0;
      rqState.search = '';
      rqState.activeComposer = null;
      if (rqSearchInput) rqSearchInput.value = '';
      rqState.stream = target === 'unanswered-qa' ? 'qa' : 'reviews';
      rqState.status = 'action';
      syncRqStreamTabs();
      syncRqStatusPills();
      renderRqStarPills();
      renderRqProductSelect();
      renderRqActiveChip();
      renderRqStream();
    });
  });

  rqProdFilter?.addEventListener('change', () => {
    rqState.productIdFilter = rqProdFilter.value === 'all' ? null : Number(rqProdFilter.value);
    rqState.activeComposer = null;
    renderRqStream();
  });

  rqActiveChip?.addEventListener('click', () => {
    rqState.starFilter = 0;
    renderRqStarPills();
    renderRqActiveChip();
    renderRqStream();
  });

  rqSearchInput?.addEventListener('input', () => {
    rqState.search = rqSearchInput.value;
    renderRqStream();
  });

  rqSortSelect?.addEventListener('change', () => {
    rqState.sort = rqSortSelect.value;
    renderRqStream();
  });

  rqResetBtn?.addEventListener('click', () => {
    rqState.stream = 'all';
    rqState.status = 'all';
    rqState.starFilter = 0;
    rqState.productIdFilter = null;
    rqState.search = '';
    rqState.activeComposer = null;
    if (rqSearchInput) rqSearchInput.value = '';
    syncRqStreamTabs();
    syncRqStatusPills();
    renderRqStarPills();
    renderRqProductSelect();
    renderRqActiveChip();
    renderRqStream();
  });

  addFaqBtn?.addEventListener('click', openRqFaqDrawer);
  document.querySelectorAll('[data-rq-faq-close]').forEach((btn) => btn.addEventListener('click', closeRqFaqDrawer));
  rqFaqDrawer?.addEventListener('click', (e) => {
    if (e.target === rqFaqDrawer) closeRqFaqDrawer();
  });

  rqFaqForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    showRqFaqAlert('');
    const productId = Number(rqFaqProdSelect?.value);
    if (!Number.isInteger(productId) || productId <= 0) {
      showRqFaqAlert('Select a product from the dropdown.');
      return;
    }
    const questionText = rqFaqForm.elements.question_text.value.trim();
    const answerText = rqFaqForm.elements.answer_text.value.trim();
    const askerName = rqFaqForm.elements.asker_name.value.trim() || 'Studio FAQ';
    const isPublished = Number(rqFaqForm.elements.is_published.value);
    if (questionText.length < 5) {
      showRqFaqAlert('Enter a clear question (at least 5 characters).');
      return;
    }

    if (rqFaqSave) {
      rqFaqSave.disabled = true;
      rqFaqSave.textContent = 'Publishing…';
    }
    try {
      const res = await fetch('/api/admin/questions', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_id: productId,
          asker_name: askerName,
          question_text: questionText,
          answer_text: answerText,
          is_published: isPublished,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        showRqFaqAlert(data.message || 'Could not publish FAQ.');
        return;
      }
      rqFaqForm.reset();
      rqFaqForm.elements.asker_name.value = 'Studio FAQ';
      closeRqFaqDrawer();
      rqState.stream = 'qa';
      rqState.status = 'all';
      rqState.activeComposer = null;
      syncRqStreamTabs();
      syncRqStatusPills();
      applyReviewsQnaPayload(data);
      loadOverviewSilently();
    } catch (_) {
      showRqFaqAlert('Network error while publishing FAQ.');
    } finally {
      if (rqFaqSave) {
        rqFaqSave.disabled = false;
        rqFaqSave.textContent = 'Publish FAQ';
      }
    }
  });

  // ---------- Feedback Inbox · Spacious 2-Pane Mailroom ----------
  const fbTopicSelect = document.querySelector('[data-fb-topic-select]');
  const fbSearchInput = document.querySelector('[data-fb-search]');
  const fbSortSelect = document.querySelector('[data-fb-sort]');
  const fbThreadList = document.querySelector('[data-fb-thread-list]');
  const fbListEmpty = document.querySelector('[data-fb-list-empty]');
  const fbResetBtn = document.querySelector('[data-fb-reset]');
  const fbReaderEmpty = document.querySelector('[data-fb-reader-empty]');
  const fbReaderMain = document.querySelector('[data-fb-reader-main]');
  const fbTopicPill = document.querySelector('[data-fb-topic-pill]');
  const fbDetailBadge = document.querySelector('[data-fb-detail-badge]');
  const fbToggleNoteBtn = document.querySelector('[data-fb-toggle-note]');
  const fbDetailStar = document.querySelector('[data-fb-detail-star]');
  const fbDetailStatus = document.querySelector('[data-fb-detail-status]');
  const fbDetailDelete = document.querySelector('[data-fb-detail-delete]');
  const fbDetailSubject = document.querySelector('[data-fb-detail-subject]');
  const fbAvatar = document.querySelector('[data-fb-avatar]');
  const fbSenderName = document.querySelector('[data-fb-sender-name]');
  const fbSenderEmailLink = document.querySelector('[data-fb-sender-email-link]');
  const fbMemberPill = document.querySelector('[data-fb-member-pill]');
  const fbReceivedAt = document.querySelector('[data-fb-received-at]');
  const fbMemoRow = document.querySelector('[data-fb-memo-row]');
  const fbNoteInput = document.querySelector('[data-fb-note-input]');
  const fbSaveNoteBtn = document.querySelector('[data-fb-save-note]');
  const fbMessageBody = document.querySelector('[data-fb-message-body]');
  const fbSentBlock = document.querySelector('[data-fb-sent-block]');
  const fbSentMeta = document.querySelector('[data-fb-sent-meta]');
  const fbSentBody = document.querySelector('[data-fb-sent-body]');
  const fbDockCompact = document.querySelector('[data-fb-dock-compact]');
  const fbMailtoCompact = document.querySelector('[data-fb-mailto-compact]');
  const fbCloseCompactBtn = document.querySelector('[data-fb-close-compact]');
  const fbEditReplyBtn = document.querySelector('[data-fb-edit-reply]');
  const fbDockEditor = document.querySelector('[data-fb-dock-editor]');
  const fbTemplateSel = document.querySelector('[data-fb-template]');
  const fbReplyInput = document.querySelector('[data-fb-reply-input]');
  const fbMailtoLink = document.querySelector('[data-fb-mailto]');
  const fbCancelReplyBtn = document.querySelector('[data-fb-cancel-reply]');
  const fbCloseThreadBtn = document.querySelector('[data-fb-close-thread]');
  const fbSendReplyBtn = document.querySelector('[data-fb-send-reply]');
  const fbDrawer = document.querySelector('[data-fb-drawer]');
  const fbForm = document.querySelector('[data-fb-form]');
  const fbAlert = document.querySelector('[data-fb-alert]');
  const fbSaveBtn = document.querySelector('[data-fb-save]');

  const FB_TOPIC_LABELS = {
    GIFTING: 'Custom Gifting',
    RESTOCK: 'Product & Restock',
    ORDER_HELP: 'Order Care',
    STUDIO: 'Studio & Collab',
  };

  const FB_STATUS_LABELS = {
    OPEN: 'Open',
    REPLIED: 'Replied',
    CLOSED: 'Closed',
  };

  const FB_TEMPLATES = {
    gifting: 'Thank you for reaching out! We would love to put together a hand-wrapped gift parcel for you. Share your preferred palette or budget and a short note—we will omit prices on the packing slip and tuck in a handwritten studio card.',
    restock: 'Thanks so much for checking in! We have noted this piece on our upcoming restock list and will share availability as soon as the fresh shipment arrives at our Dhaka desk.',
    delivery: 'Our Dhaka studio courier dispatches within 1–2 business days (Tk. 70, complimentary on orders Tk. 1,600+). Leave your preferred delivery window in the parcel note at checkout and we will coordinate with the rider.',
    workshop: 'We love partnering with campus clubs and small studios! We can curate matched beginner bundles with group pricing and single-point Dhaka delivery. Reply with your attendee count and date so we can reserve stock.',
  };

  const fbState = {
    items: [],
    summary: { total: 0, open: 0, replied: 0, closed: 0, starred: 0, handledPct: 100, byTopic: {} },
    folder: 'all',
    topic: 'all',
    sort: 'priority',
    search: '',
    selectedId: null,
    editingReply: false,
    noteOpen: false,
  };

  function fbShortDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  }

  function fbFullDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    return d.toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  function showFbAlert(msg) {
    if (!fbAlert) return;
    fbAlert.textContent = msg || '';
    fbAlert.hidden = !msg;
  }

  function openFbDrawer() {
    if (!fbDrawer || !fbForm) return;
    fbForm.reset();
    showFbAlert('');
    fbDrawer.hidden = false;
    setTimeout(() => fbForm.elements.sender_name?.focus(), 60);
  }

  function closeFbDrawer() {
    if (fbDrawer) fbDrawer.hidden = true;
  }

  function getSelectedFbItem() {
    return fbState.items.find((x) => x.feedback_id === fbState.selectedId) || null;
  }

  function updateFbMailto(item) {
    if (!item) return;
    const subj = encodeURIComponent(`Re: ${item.subject}`);
    const body = encodeURIComponent(fbReplyInput?.value.trim() || item.reply_text || '');
    const href = `mailto:${encodeURIComponent(item.sender_email)}?subject=${subj}${body ? `&body=${body}` : ''}`;
    if (fbMailtoLink) fbMailtoLink.href = href;
    if (fbMailtoCompact) fbMailtoCompact.href = href;
  }

  function syncFbFolderTabs() {
    document.querySelectorAll('[data-fb-folder]').forEach((b) => {
      const on = b.dataset.fbFolder === fbState.folder;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
  }

  function getFilteredFbItems() {
    const q = fbState.search.trim().toLowerCase();
    const list = fbState.items.filter((it) => {
      if (fbState.folder === 'STARRED' && it.is_starred !== 1) return false;
      if (['OPEN', 'REPLIED', 'CLOSED'].includes(fbState.folder) && it.status !== fbState.folder) return false;
      if (fbState.topic !== 'all' && it.category_tag !== fbState.topic) return false;
      if (q) {
        const hay = `${it.sender_name} ${it.sender_email} ${it.subject} ${it.message} ${it.internal_note}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const rankStatus = { OPEN: 0, REPLIED: 1, CLOSED: 2 };
    list.sort((a, b) => {
      const tsA = new Date(a.created_at || 0).getTime();
      const tsB = new Date(b.created_at || 0).getTime();
      if (fbState.sort === 'newest') return tsB - tsA;
      if (fbState.sort === 'starred') return (b.is_starred - a.is_starred) || (tsB - tsA);
      return (rankStatus[a.status] - rankStatus[b.status]) || (b.is_starred - a.is_starred) || (tsB - tsA);
    });
    return list;
  }

  function applyFeedbackPayload(data) {
    if (!data) return;
    fbState.items = Array.isArray(data.items) ? data.items : [];
    const s = data.summary || {};
    fbState.summary = {
      total: Number(s.total || 0),
      open: Number(s.open || 0),
      replied: Number(s.replied || 0),
      closed: Number(s.closed || 0),
      starred: Number(s.starred || 0),
      handledPct: Number(s.handledPct ?? 100),
      byTopic: s.byTopic || {},
    };

    const setTxt = (sel, v) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = String(v);
    };
    setTxt('[data-sb-feedback]', fbState.summary.open);
    setTxt('[data-fb-cnt="all"]', fbState.summary.total);
    setTxt('[data-fb-cnt="OPEN"]', fbState.summary.open);
    setTxt('[data-fb-cnt="REPLIED"]', fbState.summary.replied);
    setTxt('[data-fb-cnt="STARRED"]', fbState.summary.starred);
    setTxt('[data-fb-cnt="CLOSED"]', fbState.summary.closed);

    renderFeedbackMailroom();
  }

  function renderFeedbackMailroom() {
    if (!fbThreadList || !fbListEmpty) return;
    const list = getFilteredFbItems();

    if (!list.some((x) => x.feedback_id === fbState.selectedId)) {
      fbState.selectedId = list[0]?.feedback_id || null;
      fbState.editingReply = false;
      fbState.noteOpen = false;
    }

    if (!list.length) {
      fbThreadList.innerHTML = '';
      fbListEmpty.hidden = false;
      renderFbReader(null);
      return;
    }
    fbListEmpty.hidden = true;

    fbThreadList.innerHTML = list
      .map((it) => {
        const selected = it.feedback_id === fbState.selectedId;
        const topicLabel = FB_TOPIC_LABELS[it.category_tag] || it.category_tag;
        return `<div class="fb-thread-item${selected ? ' is-selected' : ''}" role="button" tabindex="0" data-fb-row="${it.feedback_id}">
          <div class="fb-row-top">
            <span class="fb-sender-line">
              ${it.status === 'OPEN' ? '<i class="fb-unread-dot" aria-hidden="true"></i>' : ''}
              <span class="fb-row-sender">${esc(it.sender_name)}</span>
            </span>
            <span class="fb-row-date">${esc(fbShortDate(it.created_at))}</span>
          </div>
          <div class="fb-row-mid">
            <span class="fb-row-subject">${esc(it.subject)}</span>
            <button type="button" class="fb-row-star${it.is_starred ? ' is-on' : ''}" data-fb-row-star="${it.feedback_id}" aria-label="${it.is_starred ? 'Unstar' : 'Star'} thread">${it.is_starred ? '★' : '☆'}</button>
          </div>
          <span class="fb-row-preview">${esc(it.message)}</span>
          <div class="fb-row-meta">
            <span class="fb-topic-chip fb-topic-chip--${esc(it.category_tag)}">${esc(topicLabel)}</span>
            <span class="fb-row-state">${esc(FB_STATUS_LABELS[it.status] || it.status)}</span>
          </div>
        </div>`;
      })
      .join('');

    fbThreadList.querySelectorAll('[data-fb-row]').forEach((row) => {
      const select = () => {
        const nextId = Number(row.dataset.fbRow);
        if (nextId !== fbState.selectedId) {
          fbState.selectedId = nextId;
          fbState.editingReply = false;
          fbState.noteOpen = false;
        }
        renderFeedbackMailroom();
      };
      row.addEventListener('click', (e) => {
        if (e.target.closest('[data-fb-row-star]')) return;
        select();
      });
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          select();
        }
      });
    });

    fbThreadList.querySelectorAll('[data-fb-row-star]').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const fid = Number(btn.dataset.fbRowStar);
        const it = fbState.items.find((x) => x.feedback_id === fid);
        if (!it) return;
        await patchFbThread(fid, { is_starred: it.is_starred ? 0 : 1 });
      });
    });

    renderFbReader(getSelectedFbItem());
  }

  function renderFbReader(item) {
    if (!fbReaderEmpty || !fbReaderMain) return;
    if (!item) {
      fbReaderEmpty.hidden = false;
      fbReaderMain.hidden = true;
      return;
    }
    fbReaderEmpty.hidden = true;
    fbReaderMain.hidden = false;

    if (fbTopicPill) {
      fbTopicPill.textContent = FB_TOPIC_LABELS[item.category_tag] || item.category_tag;
      fbTopicPill.className = `fb-topic-chip fb-topic-chip--${item.category_tag}`;
    }
    if (fbDetailStatus) fbDetailStatus.value = item.status;
    if (fbDetailBadge) {
      fbDetailBadge.textContent = FB_STATUS_LABELS[item.status] || item.status;
      fbDetailBadge.className = `fb-status-pill fb-status-pill--${item.status}`;
    }
    if (fbDetailStar) {
      fbDetailStar.textContent = item.is_starred ? '★' : '☆';
      fbDetailStar.classList.toggle('is-on', item.is_starred === 1);
      fbDetailStar.setAttribute('aria-pressed', String(item.is_starred === 1));
    }
    if (fbDetailSubject) fbDetailSubject.textContent = item.subject;
    if (fbAvatar) fbAvatar.textContent = (item.sender_name || 'S').trim().charAt(0).toUpperCase();
    if (fbSenderName) fbSenderName.textContent = item.sender_name;
    if (fbSenderEmailLink) {
      fbSenderEmailLink.textContent = item.sender_email;
      fbSenderEmailLink.href = `mailto:${encodeURIComponent(item.sender_email)}`;
    }
    if (fbMemberPill) {
      if (item.matched_user_id) {
        fbMemberPill.textContent = item.member_skill ? `Member · ${item.member_skill}` : 'Member';
        fbMemberPill.hidden = false;
      } else {
        fbMemberPill.hidden = true;
      }
    }
    if (fbReceivedAt) fbReceivedAt.textContent = fbFullDate(item.created_at);
    if (fbMessageBody) fbMessageBody.textContent = item.message;

    const showMemo = Boolean(item.internal_note) || fbState.noteOpen;
    if (fbMemoRow) fbMemoRow.hidden = !showMemo;
    if (fbToggleNoteBtn) fbToggleNoteBtn.textContent = item.internal_note ? 'Desk Note' : '+ Desk Note';
    if (fbNoteInput) fbNoteInput.value = item.internal_note || '';

    if (fbSentBlock && fbSentMeta && fbSentBody) {
      if (item.reply_text) {
        fbSentBlock.hidden = false;
        fbSentMeta.textContent = `${item.replied_by || 'Sketchify Studio'} · ${fbFullDate(item.replied_at)}`;
        fbSentBody.textContent = item.reply_text;
      } else {
        fbSentBlock.hidden = true;
      }
    }

    const showCompactDock = Boolean(item.reply_text) && !fbState.editingReply;
    if (fbDockCompact) fbDockCompact.hidden = !showCompactDock;
    if (fbDockEditor) fbDockEditor.hidden = showCompactDock;
    if (fbCloseCompactBtn) fbCloseCompactBtn.hidden = item.status === 'CLOSED';
    if (fbCloseThreadBtn) fbCloseThreadBtn.hidden = item.status === 'CLOSED';
    if (fbCancelReplyBtn) fbCancelReplyBtn.hidden = !item.reply_text;

    if (fbReplyInput) fbReplyInput.value = item.reply_text || '';
    if (fbTemplateSel) fbTemplateSel.value = '';
    if (fbSendReplyBtn) fbSendReplyBtn.textContent = item.reply_text ? 'Update Reply' : 'Send Studio Reply';
    updateFbMailto(item);
  }

  async function patchFbThread(fid, body) {
    try {
      const res = await fetch(`/api/admin/feedback/${fid}`, {
        method: 'PATCH',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        applyFeedbackPayload(data);
        loadOverviewSilently();
      }
      return data;
    } catch (_) {
      return null;
    }
  }

  async function loadAdminFeedback() {
    try {
      const res = await fetch('/api/admin/feedback', { credentials: 'same-origin', cache: 'no-store' });
      if (res.status === 401) {
        window.location.replace('/login?reason=restricted');
        return;
      }
      const data = await res.json();
      if (res.ok && data.ok) applyFeedbackPayload(data);
    } catch (_) {}
  }

  document.querySelectorAll('[data-fb-folder]').forEach((btn) => {
    btn.addEventListener('click', () => {
      fbState.folder = btn.dataset.fbFolder || 'all';
      fbState.editingReply = false;
      syncFbFolderTabs();
      renderFeedbackMailroom();
    });
  });

  fbTopicSelect?.addEventListener('change', () => {
    fbState.topic = fbTopicSelect.value || 'all';
    fbState.editingReply = false;
    renderFeedbackMailroom();
  });

  fbSearchInput?.addEventListener('input', () => {
    fbState.search = fbSearchInput.value;
    renderFeedbackMailroom();
  });

  fbSortSelect?.addEventListener('change', () => {
    fbState.sort = fbSortSelect.value;
    renderFeedbackMailroom();
  });

  fbResetBtn?.addEventListener('click', () => {
    fbState.folder = 'all';
    fbState.topic = 'all';
    fbState.search = '';
    fbState.editingReply = false;
    if (fbSearchInput) fbSearchInput.value = '';
    if (fbTopicSelect) fbTopicSelect.value = 'all';
    syncFbFolderTabs();
    renderFeedbackMailroom();
  });

  fbToggleNoteBtn?.addEventListener('click', () => {
    const it = getSelectedFbItem();
    if (!it) return;
    if (it.internal_note) {
      fbNoteInput?.focus();
      return;
    }
    fbState.noteOpen = !fbState.noteOpen;
    renderFbReader(it);
    if (fbState.noteOpen) fbNoteInput?.focus();
  });

  fbDetailStatus?.addEventListener('change', () => {
    const it = getSelectedFbItem();
    if (it) patchFbThread(it.feedback_id, { status: fbDetailStatus.value });
  });

  fbDetailStar?.addEventListener('click', () => {
    const it = getSelectedFbItem();
    if (it) patchFbThread(it.feedback_id, { is_starred: it.is_starred ? 0 : 1 });
  });

  fbDetailDelete?.addEventListener('click', async () => {
    const it = getSelectedFbItem();
    if (!it || !window.confirm('Delete this correspondence thread permanently?')) return;
    const res = await fetch(`/api/admin/feedback/${it.feedback_id}`, { method: 'DELETE', credentials: 'same-origin' });
    const data = await res.json();
    if (res.ok && data.ok) {
      fbState.selectedId = null;
      fbState.editingReply = false;
      fbState.noteOpen = false;
      applyFeedbackPayload(data);
      loadOverviewSilently();
    }
  });

  fbSaveNoteBtn?.addEventListener('click', async () => {
    const it = getSelectedFbItem();
    if (!it) return;
    fbSaveNoteBtn.disabled = true;
    const val = (fbNoteInput?.value || '').trim();
    await patchFbThread(it.feedback_id, { internal_note: val });
    fbState.noteOpen = Boolean(val);
    fbSaveNoteBtn.textContent = 'Saved';
    fbSaveNoteBtn.disabled = false;
    setTimeout(() => { fbSaveNoteBtn.textContent = 'Save'; }, 1200);
  });

  fbEditReplyBtn?.addEventListener('click', () => {
    const it = getSelectedFbItem();
    if (!it) return;
    fbState.editingReply = true;
    renderFbReader(it);
    fbReplyInput?.focus();
  });

  fbCancelReplyBtn?.addEventListener('click', () => {
    const it = getSelectedFbItem();
    if (!it) return;
    fbState.editingReply = false;
    renderFbReader(it);
  });

  fbTemplateSel?.addEventListener('change', () => {
    const tpl = FB_TEMPLATES[fbTemplateSel.value];
    if (!tpl || !fbReplyInput) return;
    fbReplyInput.value = tpl;
    fbTemplateSel.value = '';
    fbReplyInput.focus();
    const it = getSelectedFbItem();
    if (it) updateFbMailto(it);
  });

  fbReplyInput?.addEventListener('input', () => {
    const it = getSelectedFbItem();
    if (it) updateFbMailto(it);
  });

  fbCloseCompactBtn?.addEventListener('click', () => {
    const it = getSelectedFbItem();
    if (it) patchFbThread(it.feedback_id, { status: 'CLOSED' });
  });

  fbCloseThreadBtn?.addEventListener('click', () => {
    const it = getSelectedFbItem();
    if (it) patchFbThread(it.feedback_id, { status: 'CLOSED' });
  });

  fbSendReplyBtn?.addEventListener('click', async () => {
    const it = getSelectedFbItem();
    const replyText = (fbReplyInput?.value || '').trim();
    if (!it || !replyText) {
      fbReplyInput?.focus();
      return;
    }
    fbSendReplyBtn.disabled = true;
    fbSendReplyBtn.textContent = 'Sending…';
    fbState.editingReply = false;
    await patchFbThread(it.feedback_id, { reply_text: replyText });
    fbSendReplyBtn.disabled = false;
  });

  addFeedbackBtn?.addEventListener('click', openFbDrawer);
  document.querySelectorAll('[data-fb-drawer-close]').forEach((btn) => btn.addEventListener('click', closeFbDrawer));
  fbDrawer?.addEventListener('click', (e) => {
    if (e.target === fbDrawer) closeFbDrawer();
  });

  fbForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    showFbAlert('');
    const senderName = fbForm.elements.sender_name.value.trim();
    const senderEmail = fbForm.elements.sender_email.value.trim();
    const subject = fbForm.elements.subject.value.trim();
    const message = fbForm.elements.message.value.trim();
    if (!senderName || !senderEmail.includes('@') || !subject || !message) {
      showFbAlert('Fill in sender name, valid email, subject, and message.');
      return;
    }
    if (fbSaveBtn) {
      fbSaveBtn.disabled = true;
      fbSaveBtn.textContent = 'Saving…';
    }
    try {
      const res = await fetch('/api/admin/feedback', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender_name: senderName,
          sender_email: senderEmail,
          subject,
          category_tag: fbForm.elements.category_tag.value,
          is_starred: Number(fbForm.elements.is_starred.value),
          message,
          internal_note: fbForm.elements.internal_note.value.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        showFbAlert(data.message || 'Could not log inquiry.');
        return;
      }
      fbState.selectedId = data.feedback_id;
      fbState.folder = 'all';
      fbState.topic = 'all';
      fbState.editingReply = false;
      fbState.noteOpen = false;
      if (fbTopicSelect) fbTopicSelect.value = 'all';
      syncFbFolderTabs();
      closeFbDrawer();
      applyFeedbackPayload(data);
      loadOverviewSilently();
    } catch (_) {
      showFbAlert('Network error while logging inquiry.');
    } finally {
      if (fbSaveBtn) {
        fbSaveBtn.disabled = false;
        fbSaveBtn.textContent = 'Log Inquiry';
      }
    }
  });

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
