(function () {
  var PROFILE_KEY = "sketchify.profile";
  var ORDERS_KEY = "sketchify.orders";
  var WISH_KEY = "sketchify.wish";
  var API_BASE = (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
    ? "http://127.0.0.1:4100"
    : "";

  var DEFAULT_PROFILE = {
    name: "Anika Rahman",
    handle: "@anika.sketches",
    email: "anika@sketchify.local",
    phone: "01711-000001",
    bday: "2001-11-14",
    ritual: "Late afternoon graphite thumbnails beside a warm cup of tea.",
    bio: "Learning botanical ink sketching and soft gouache layering one small notebook at a time.",
    avatar: "monogram",
    mood: "sage",
    stampedAt: "",
    prefs: {
      mediums: ["sketching", "notebooks"],
      level: "beginner",
      gsm: "130-160",
      budget: "mid",
      palette: "sage",
      wrap: true,
      careCard: true,
      restock: false,
      journalNote: true,
      wishNote: ""
    },
    addresses: [
      {
        id: "addr-1",
        label: "Home Desk",
        zone: "dhaka",
        street: "House 14, Road 6, Dhanmondi",
        area: "Dhaka",
        postcode: "1209",
        isDefault: true
      }
    ]
  };

  var SAMPLE_ORDERS = [
    {
      id: "SK-2026-4182",
      date: "14 Dec 2026",
      status: "ON_THE_WAY",
      recipient: "Anika Rahman",
      address: "House 14, Road 6, Dhanmondi, Dhaka",
      zone: "Inside Dhaka",
      payment: "Cash on Delivery",
      total: 1290,
      items: [
        {
          name: "CHIISEN A5 Spiral Sketch Pad — 160 gsm",
          title: "CHIISEN A5 Spiral Sketch Pad — 160 gsm",
          qty: 1,
          numPrice: 420,
          img: "assets/img/products/chiisen-a5-sketch-pad.jpg",
          label: "Sketchbooks & Paper"
        },
        {
          name: "Artist Gouache & Acrylic Paint Set — 12 Tubes",
          title: "Artist Gouache & Acrylic Paint Set — 12 Tubes",
          qty: 1,
          numPrice: 870,
          img: "assets/img/products/playlist-gouache-12.jpg",
          label: "Painting"
        }
      ]
    },
    {
      id: "SK-2026-3905",
      date: "02 Dec 2026",
      status: "DELIVERED",
      recipient: "Anika Rahman",
      address: "House 14, Road 6, Dhanmondi, Dhaka",
      zone: "Inside Dhaka",
      payment: "bKash / Nagad",
      total: 720,
      items: [
        {
          name: "Faber-Castell Graphite Pencils —Tin of 12",
          title: "Faber-Castell Graphite Pencils — Tin of 12",
          qty: 1,
          numPrice: 720,
          img: "assets/img/products/faber-castell-graphite-12.jpg",
          label: "Pencils & Sketching"
        }
      ]
    }
  ];

  function esc(val) {
    return String(val == null ? "" : val).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function firstLetterOf(name) {
    var clean = String(name || "S").trim();
    return clean ? clean[0].toUpperCase() : "S";
  }

  function readProfile() {
    try {
      var raw = localStorage.getItem(PROFILE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_PROFILE));
      var parsed = JSON.parse(raw);
      return {
        name: parsed.name || DEFAULT_PROFILE.name,
        handle: parsed.handle || DEFAULT_PROFILE.handle,
        email: parsed.email || DEFAULT_PROFILE.email,
        phone: parsed.phone || DEFAULT_PROFILE.phone,
        bday: /^\d{4}-\d{2}-\d{2}$/.test(parsed.bday || "") ? parsed.bday : DEFAULT_PROFILE.bday,
        ritual: parsed.ritual || DEFAULT_PROFILE.ritual,
        bio: parsed.bio || DEFAULT_PROFILE.bio,
        avatar: parsed.avatar || "monogram",
        mood: parsed.mood || "sage",
        stampedAt: parsed.stampedAt || "",
        prefs: Object.assign({}, DEFAULT_PROFILE.prefs, parsed.prefs || {}),
        addresses: Array.isArray(parsed.addresses) && parsed.addresses.length
          ? parsed.addresses
          : JSON.parse(JSON.stringify(DEFAULT_PROFILE.addresses))
      };
    } catch (err) {
      return JSON.parse(JSON.stringify(DEFAULT_PROFILE));
    }
  }

  function writeProfile(prof) {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(prof));
    } catch (err) {
      /* storage unavailable */
    }
  }

  function readOrders() {
    try {
      var raw = localStorage.getItem(ORDERS_KEY);
      if (!raw) {
        localStorage.setItem(ORDERS_KEY, JSON.stringify(SAMPLE_ORDERS));
        return JSON.parse(JSON.stringify(SAMPLE_ORDERS));
      }
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return JSON.parse(JSON.stringify(SAMPLE_ORDERS));
    }
  }

  function writeOrders(list) {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(list));
    } catch (err) {
      /* storage unavailable */
    }
  }

  function readWish() {
    try {
      var raw = localStorage.getItem(WISH_KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (err) {
      return [];
    }
  }

  function initProfile() {
    var Bag = window.SketchifyBag;
    var profile = readProfile();
    var orders = readOrders();
    var mainEl = document.querySelector(".pf-main");
    var bannerEl = document.querySelector("[data-pf-banner]");

    /* 1. Mood switcher */
    function applyMood(mood) {
      profile.mood = mood || "sage";
      if (mainEl) mainEl.setAttribute("data-pf-mood", profile.mood);
      document.querySelectorAll("[data-mood-pick]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-mood-pick") === profile.mood));
      });
      writeProfile(profile);
    }

    document.querySelectorAll("[data-mood-pick]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyMood(btn.getAttribute("data-mood-pick"));
      });
    });

    /* Interactive fanned triptych with entrance bloom & orbital swap (zero idle GPU) */
    var vignetteEl = document.querySelector("[data-pf-vignette]");
    var vFrames = Array.from(document.querySelectorAll("[data-v-frame]"));
    var fanDots = Array.from(document.querySelectorAll("[data-fan-dot]"));
    var reduceFan = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function focusFanIndex(centerIdx, withSheen) {
      var leftIdx = (centerIdx + 2) % 3;
      var rightIdx = (centerIdx + 1) % 3;
      vFrames.forEach(function (f, i) {
        f.style.setProperty("--fan-delay", "0ms");
        var slot = i === centerIdx ? "center" : (i === leftIdx ? "left" : "right");
        f.setAttribute("data-slot", slot);
        if (withSheen && !reduceFan && i === centerIdx) {
          f.classList.remove("is-sheen");
          void f.offsetWidth;
          f.classList.add("is-sheen");
        }
      });
      fanDots.forEach(function (d, i) {
        d.setAttribute("aria-pressed", String(i === centerIdx));
      });
    }

    if (vignetteEl && vFrames.length === 3) {
      if (reduceFan) {
        vignetteEl.classList.add("is-fanned");
        vFrames.forEach(function (f) { f.style.setProperty("--fan-delay", "0ms"); });
      } else {
        window.setTimeout(function () {
          vignetteEl.classList.add("is-fanned");
        }, 110);
        window.setTimeout(function () {
          vFrames.forEach(function (f) { f.style.setProperty("--fan-delay", "0ms"); });
        }, 980);
      }

      vFrames.forEach(function (frame, idx) {
        frame.addEventListener("click", function () {
          focusFanIndex(idx, true);
        });
      });
      fanDots.forEach(function (dot, idx) {
        dot.addEventListener("click", function () {
          focusFanIndex(idx, true);
        });
      });
    }

    /* 2. Render Passport & Completion Ring */
    function renderPassport() {
      var first = (profile.name || "Friend").trim().split(/\s+/)[0];
      var greetEl = document.querySelector("[data-pf-greeting-name]");
      if (greetEl) greetEl.textContent = first;

      var setT = function (sel, val) {
        var el = document.querySelector(sel);
        if (el) el.textContent = val;
      };
      setT("[data-pf-card-name]", profile.name);
      setT("[data-pf-card-handle]", profile.handle);

      var lvlMap = {
        beginner: "Beginner Studio",
        intermediate: "Intermediate Studio",
        advanced: "Studio Practitioner",
        all: "Gift Curator"
      };
      setT("[data-pf-card-level]", lvlMap[profile.prefs.level] || "Studio Member");

      var firstLetter = firstLetterOf(profile.name);
      var avatarBox = document.querySelector("[data-pf-avatar-preview]");
      if (avatarBox) avatarBox.textContent = firstLetter;

      /* Readiness % based on real details, address, and preferences */
      var pts = 0;
      if (profile.name) pts += 15;
      if (profile.email) pts += 15;
      if (profile.phone) pts += 15;
      if (profile.bday) pts += 10;
      if (profile.bio) pts += 10;
      if (profile.addresses && profile.addresses.length) pts += 20;
      if (profile.prefs.mediums && profile.prefs.mediums.length) pts += 15;
      var pct = Math.min(100, pts);

      var detailsDone = Boolean(profile.name && profile.email && profile.phone);
      var addressDone = Boolean(profile.addresses && profile.addresses.length);
      var prefsDone = Boolean(profile.prefs.mediums && profile.prefs.mediums.length);

      var readyBar = document.querySelector("[data-pf-ready-bar]");
      var pctEl = document.querySelector("[data-pf-pct]");
      if (readyBar) readyBar.style.width = pct + "%";
      if (pctEl) pctEl.textContent = pct + "%";

      var setCheck = function (key, on) {
        var chip = document.querySelector('[data-ready-check="' + key + '"]');
        if (chip) chip.classList.toggle("is-done", on);
      };
      setCheck("details", detailsDone);
      setCheck("address", addressDone);
      setCheck("prefs", prefsDone);

      setT("[data-pf-foot-email]", profile.email || "guest@sketchify.local");

      /* Live Metrics */
      setT("[data-stat-orders]", String(orders.length));
      setT("[data-stat-wish]", String(readWish().length));
      setT("[data-stat-bag]", String(Bag ? Bag.totalCount() : 0));
    }

    /* 3. Tabs + Deep-link hash */
    var tabBtns = Array.from(document.querySelectorAll("[data-pf-tab]"));
    var panels = Array.from(document.querySelectorAll("[data-pf-panel]"));

    function openTab(key, updateHash) {
      var target = tabBtns.some(function (t) { return t.getAttribute("data-pf-tab") === key; }) ? key : "personal";
      tabBtns.forEach(function (btn) {
        btn.setAttribute("aria-selected", String(btn.getAttribute("data-pf-tab") === target));
      });
      panels.forEach(function (p) {
        var on = p.getAttribute("data-pf-panel") === target;
        p.hidden = !on;
        if (on) {
          p.classList.remove("is-entering");
          void p.offsetWidth;
          p.classList.add("is-entering");
        }
      });
      if (updateHash && window.history.replaceState) {
        window.history.replaceState(null, "", target === "personal" ? window.location.pathname : "#" + target);
      }
    }

    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        openTab(btn.getAttribute("data-pf-tab"), true);
      });
    });

    document.querySelectorAll("[data-stat-jump]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openTab(btn.getAttribute("data-stat-jump"), true);
      });
    });

    var signoutBtn = document.querySelector("[data-pf-signout]");
    if (signoutBtn) {
      signoutBtn.addEventListener("click", function () {
        if (window.SketchifyToast) window.SketchifyToast("Signed out of studio session.");
        window.setTimeout(function () {
          window.location.href = "login.jsp";
        }, 550);
      });
    }

    var initialHash = (window.location.hash || "").replace("#", "");
    if (initialHash) openTab(initialHash, false);

    /* 4. Personal Info Read / Edit */
    var readView = document.querySelector("[data-pf-read-view]");
    var editForm = document.querySelector("[data-pf-edit-form]");
    var editToggle = document.querySelector("[data-pf-edit-toggle]");
    var editCancel = document.querySelector("[data-pf-edit-cancel]");

    function syncCharCounters() {
      document.querySelectorAll("[data-char-count]").forEach(function (badge) {
        var id = badge.getAttribute("data-char-count");
        var field = document.getElementById(id);
        if (!field) return;
        var max = parseInt(field.getAttribute("maxlength"), 10) || 120;
        var len = (field.value || "").length;
        badge.textContent = len + " / " + max;
        badge.classList.toggle("is-near", len >= Math.floor(max * 0.85));
      });
    }

    ["pf-in-ritual", "pf-in-bio"].forEach(function (id) {
      var field = document.getElementById(id);
      if (field) field.addEventListener("input", syncCharCounters);
    });

    function formatBirthday(val) {
      if (!val) return "Not set";
      var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(val).trim());
      if (!m) return String(val);
      var d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
      if (isNaN(d.getTime())) return String(val);
      return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
    }

    function syncPersonalView() {
      ["name", "handle", "email", "phone", "bday", "ritual", "bio"].forEach(function (k) {
        var el = document.querySelector('[data-view="' + k + '"]');
        if (el) el.textContent = k === "bday" ? formatBirthday(profile[k]) : (profile[k] || "Not set");
        if (editForm && editForm.elements[k]) {
          if (k === "bday") {
            editForm.elements[k].value = /^\d{4}-\d{2}-\d{2}$/.test(profile[k] || "") ? profile[k] : "";
          } else {
            editForm.elements[k].value = profile[k] || "";
          }
        }
      });
      syncCharCounters();
    }

    function toggleEdit(open) {
      if (!readView || !editForm) return;
      readView.hidden = open;
      editForm.hidden = !open;
      if (editToggle) editToggle.textContent = open ? "Editing..." : "Edit details";
    }

    if (editToggle) {
      editToggle.addEventListener("click", function () {
        syncPersonalView();
        toggleEdit(editForm.hidden);
      });
    }
    if (editCancel) {
      editCancel.addEventListener("click", function () {
        toggleEdit(false);
      });
    }
    if (editForm) {
      editForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!editForm.reportValidity()) return;
        ["name", "handle", "email", "phone", "bday", "ritual", "bio"].forEach(function (k) {
          if (editForm.elements[k]) profile[k] = editForm.elements[k].value.trim();
        });
        if (profile.handle && profile.handle[0] !== "@") profile.handle = "@" + profile.handle;
        writeProfile(profile);
        syncPersonalView();
        renderPassport();
        toggleEdit(false);
        if (window.SketchifyToast) window.SketchifyToast("Personal details updated.");
      });
    }

    /* Password toggle + prototype save */
    var pwToggle = document.querySelector("[data-pf-pw-toggle]");
    var pwForm = document.querySelector("[data-pf-pw-form]");
    if (pwToggle && pwForm) {
      pwToggle.addEventListener("click", function () {
        pwForm.hidden = !pwForm.hidden;
        pwToggle.textContent = pwForm.hidden ? "Change password" : "Close";
      });
      pwForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!pwForm.reportValidity()) return;
        var n = pwForm.elements["next"].value;
        var c = pwForm.elements["confirm"].value;
        if (n !== c) {
          if (window.SketchifyToast) window.SketchifyToast("New passwords do not match yet.");
          return;
        }
        pwForm.reset();
        pwForm.hidden = true;
        pwToggle.textContent = "Change password";
        if (window.SketchifyToast) window.SketchifyToast("Password update validated cleanly.");
      });
    }

    document.querySelectorAll("[data-pw-eye]").forEach(function (btn) {
      var input = document.getElementById(btn.getAttribute("data-pw-eye"));
      if (!input) return;
      btn.addEventListener("click", function () {
        var show = input.type === "password";
        input.type = show ? "text" : "password";
        var use = btn.querySelector("use");
        if (use) use.setAttribute("href", show ? "#i-eye-off" : "#i-eye");
      });
    });

    /* 5. Order Tracking */
    var orderListEl = document.querySelector("[data-pf-orders-list]");
    var orderQueryInput = document.querySelector("[data-order-query]");
    var orderStatusFilter = "ALL";

    function statusLabel(st) {
      return {
        PROCESSING: "Processing",
        ON_THE_WAY: "On the way",
        DELIVERED: "Delivered",
        CANCELLED: "Cancelled"
      }[st] || st;
    }

    function stepIndex(st) {
      return { PROCESSING: 2, ON_THE_WAY: 3, DELIVERED: 4, CANCELLED: 1 }[st] || 1;
    }

    function renderOrders() {
      if (!orderListEl) return;
      var q = orderQueryInput ? orderQueryInput.value.trim().toLowerCase() : "";
      var filtered = orders.filter(function (ord) {
        if (orderStatusFilter !== "ALL" && ord.status !== orderStatusFilter) return false;
        if (q) {
          var hay = (ord.id + " " + (ord.items || []).map(function (i) { return i.title || i.name; }).join(" ")).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      if (!filtered.length) {
        orderListEl.innerHTML = '<div class="empty-state" style="padding: 36px 20px;"><h3>No matching orders</h3><p>Place an order through checkout or reset your search filter.</p></div>';
        return;
      }

      orderListEl.innerHTML = filtered.map(function (ord) {
        var activeStep = stepIndex(ord.status);
        var cancelled = ord.status === "CANCELLED";
        var steps = ["Order logged", "Hand-wrapped", "On the way", "Delivered"];
        var timelineHTML = '<div class="pf-timeline">' + steps.map(function (lbl, idx) {
          var cls = "pf-t-step" + (cancelled && idx === 0 ? " is-cancelled" : (!cancelled && idx < activeStep ? " is-done" : ""));
          return '<div class="' + cls + '">' + esc(cancelled && idx === 0 ? "Order cancelled" : lbl) + '</div>';
        }).join("") + '</div>';

        var itemsHTML = (ord.items || []).map(function (it) {
          return '<div class="pf-order-line"><span>' + esc(it.title || it.name) + ' &times; ' + esc(it.qty) + '</span><strong>' + esc(Bag ? Bag.money((it.numPrice || 0) * (it.qty || 1)) : "") + '</strong></div>';
        }).join("");

        var cancelBtn = ord.status === "PROCESSING"
          ? '<button class="pf-btn-soft" type="button" data-cancel-order="' + esc(ord.id) + '" style="color: var(--rose-deep);">Cancel order</button>'
          : "";

        return (
          '<article class="pf-order-card">' +
            '<div class="pf-order-top">' +
              '<div><span class="pf-order-ref">' + esc(ord.id) + '</span><span class="pf-order-date">' + esc(ord.date) + '</span></div>' +
              '<span class="pf-status-badge pf-status-badge--' + esc(ord.status) + '">' + esc(statusLabel(ord.status)) + '</span>' +
            '</div>' +
            timelineHTML +
            '<div class="pf-order-items-mini">' + itemsHTML + '</div>' +
            '<div class="pf-order-meta">' +
              '<span>' + esc(ord.address || "Dhaka") + ' &middot; ' + esc(ord.payment || "Cash on Delivery") + '</span>' +
              '<strong>Total ' + esc(Bag ? Bag.money(ord.total || 0) : "Tk. " + ord.total) + '</strong>' +
            '</div>' +
            '<div class="pf-order-actions">' +
              '<button class="pf-btn-soft" type="button" data-reorder="' + esc(ord.id) + '">Reorder to bag</button>' +
              cancelBtn +
            '</div>' +
          '</article>'
        );
      }).join("");
    }

    if (orderQueryInput) orderQueryInput.addEventListener("input", renderOrders);
    document.querySelectorAll("[data-order-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        orderStatusFilter = btn.getAttribute("data-order-filter");
        document.querySelectorAll("[data-order-filter]").forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        renderOrders();
      });
    });

    if (orderListEl) {
      orderListEl.addEventListener("click", function (e) {
        var reBtn = e.target.closest("[data-reorder]");
        if (reBtn && Bag) {
          var id = reBtn.getAttribute("data-reorder");
          var found = orders.find(function (o) { return o.id === id; });
          if (found && found.items && found.items.length) {
            Bag.addMany(found.items.map(function (it) {
              return {
                name: it.name,
                title: it.title || it.name,
                qty: it.qty || 1,
                numPrice: it.numPrice || 0,
                img: it.img || "",
                label: it.label || "Reorder"
              };
            }));
            renderPassport();
            if (window.SketchifyToast) {
              window.SketchifyToast("Items from " + id + " added to bag.", { actionLabel: "View bag", actionHref: "cart.jsp" });
            }
          }
          return;
        }
        var canBtn = e.target.closest("[data-cancel-order]");
        if (canBtn) {
          var cid = canBtn.getAttribute("data-cancel-order");
          orders = orders.map(function (o) {
            return o.id === cid ? Object.assign({}, o, { status: "CANCELLED" }) : o;
          });
          writeOrders(orders);
          renderOrders();
          if (window.SketchifyToast) window.SketchifyToast("Order " + cid + " marked as cancelled.");
        }
      });
    }

    /* 6. Preferences & Live Studio Match */
    var matchSummaryEl = document.querySelector("[data-pf-match-summary]");
    var matchLinkEl = document.querySelector("[data-pf-match-link]");
    var wishNoteEl = document.querySelector("[data-pref-wish-note]");

    function syncPrefsUI() {
      var p = profile.prefs;
      document.querySelectorAll('input[name="mediums"]').forEach(function (inp) {
        inp.checked = p.mediums.indexOf(inp.value) > -1;
      });
      ["prefLevel", "prefGsm", "prefBudget", "prefPalette"].forEach(function (name) {
        var val = name === "prefLevel" ? p.level : name === "prefGsm" ? p.gsm : name === "prefBudget" ? p.budget : p.palette;
        document.querySelectorAll('input[name="' + name + '"]').forEach(function (inp) {
          inp.checked = inp.value === val;
        });
      });
      document.querySelectorAll(".pf-opt-card").forEach(function (card) {
        var inp = card.querySelector("input");
        card.classList.toggle("is-selected", !!(inp && inp.checked));
      });
      document.querySelectorAll("[data-pref-switch]").forEach(function (sw) {
        var key = sw.getAttribute("data-pref-switch");
        sw.checked = Boolean(p[key]);
      });
      if (wishNoteEl) wishNoteEl.value = p.wishNote || "";

      /* Update live studio match banner & collection URL */
      var medNames = {
        sketching: "Graphite & Sketching",
        painting: "Watercolour & Gouache",
        notebooks: "Daily Journaling",
        pens: "Brush Lettering",
        "craft-tools": "Desk Craft",
        cameras: "Instant Cameras"
      };
      var bdgNames = {
        under: "Under Tk. 500",
        mid: "Tk. 500 - 1,000",
        high: "Tk. 1,000 - 2,000",
        over: "Over Tk. 2,000"
      };
      var chosenMed = p.mediums.map(function (m) { return medNames[m] || m; }).join(", ") || "All creative supplies";
      if (matchSummaryEl) {
        matchSummaryEl.textContent = "Matched to " + chosenMed + " \u00b7 " + (p.level || "beginner") + " level \u00b7 " + (bdgNames[p.budget] || "flexible") + " (" + p.gsm + " gsm sheet feel).";
      }
      if (matchLinkEl) {
        var params = [];
        if (p.mediums.length === 1) params.push("cat=" + encodeURIComponent(p.mediums[0]));
        if (p.level && p.level !== "all") params.push("level=" + encodeURIComponent(p.level));
        if (p.budget) params.push("price=" + encodeURIComponent(p.budget));
        matchLinkEl.setAttribute("href", "collection.jsp" + (params.length ? "?" + params.join("&") : ""));
      }
    }

    function savePrefs(showToast) {
      profile.prefs.mediums = Array.from(document.querySelectorAll('input[name="mediums"]:checked')).map(function (i) { return i.value; });
      var g = function (n) { var c = document.querySelector('input[name="' + n + '"]:checked'); return c ? c.value : ""; };
      profile.prefs.level = g("prefLevel") || "beginner";
      profile.prefs.gsm = g("prefGsm") || "130-160";
      profile.prefs.budget = g("prefBudget") || "mid";
      profile.prefs.palette = g("prefPalette") || "sage";
      document.querySelectorAll("[data-pref-switch]").forEach(function (sw) {
        profile.prefs[sw.getAttribute("data-pref-switch")] = Boolean(sw.checked);
      });
      if (wishNoteEl) profile.prefs.wishNote = wishNoteEl.value.trim();
      writeProfile(profile);
      syncPrefsUI();
      renderPassport();
      if (showToast && window.SketchifyToast) window.SketchifyToast("Creative preferences saved.");
    }

    document.querySelectorAll('#panel-prefs input').forEach(function (inp) {
      inp.addEventListener("change", function () { savePrefs(false); });
    });
    var savePrefsBtn = document.querySelector("[data-pf-save-prefs]");
    if (savePrefsBtn) savePrefsBtn.addEventListener("click", function () { savePrefs(true); });

    /* 7. Saved Addresses & Wishlist Mini Preview */
    var addrListEl = document.querySelector("[data-pf-addr-list]");
    var addrToggleBtn = document.querySelector("[data-addr-toggle]");
    var addrCancelBtn = document.querySelector("[data-addr-cancel]");
    var addrForm = document.querySelector("[data-pf-addr-form]");

    function renderAddresses() {
      if (!addrListEl) return;
      addrListEl.innerHTML = (profile.addresses || []).map(function (a) {
        return (
          '<article class="pf-addr-card' + (a.isDefault ? " is-default" : "") + '">' +
            '<div class="pf-addr-top">' +
              '<span class="pf-addr-label">' + esc(a.label) + '</span>' +
              '<span class="pf-id-badge">' + (a.isDefault ? "Default" : (a.zone === "outside" ? "Outside Dhaka" : "Inside Dhaka")) + '</span>' +
            '</div>' +
            '<p class="pf-addr-text">' + esc(a.street) + '<br>' + esc(a.area) + (a.postcode ? " - " + esc(a.postcode) : "") + '</p>' +
            '<div class="pf-addr-actions">' +
              (!a.isDefault ? '<button type="button" data-addr-default="' + esc(a.id) + '">Set default</button>' : '') +
              '<button type="button" class="is-danger" data-addr-del="' + esc(a.id) + '">Remove</button>' +
            '</div>' +
          '</article>'
        );
      }).join("");
    }

    if (addrListEl) {
      addrListEl.addEventListener("click", function (e) {
        var defBtn = e.target.closest("[data-addr-default]");
        if (defBtn) {
          var id = defBtn.getAttribute("data-addr-default");
          profile.addresses = profile.addresses.map(function (a) {
            return Object.assign({}, a, { isDefault: a.id === id });
          });
          writeProfile(profile);
          renderAddresses();
          if (window.SketchifyToast) window.SketchifyToast("Default delivery address updated.");
          return;
        }
        var delBtn = e.target.closest("[data-addr-del]");
        if (delBtn) {
          var did = delBtn.getAttribute("data-addr-del");
          profile.addresses = profile.addresses.filter(function (a) { return a.id !== did; });
          if (profile.addresses.length && !profile.addresses.some(function (a) { return a.isDefault; })) {
            profile.addresses[0].isDefault = true;
          }
          writeProfile(profile);
          renderAddresses();
          renderPassport();
        }
      });
    }

    if (addrToggleBtn && addrForm) {
      addrToggleBtn.addEventListener("click", function () { addrForm.hidden = !addrForm.hidden; });
      if (addrCancelBtn) addrCancelBtn.addEventListener("click", function () { addrForm.hidden = true; });
      addrForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!addrForm.reportValidity()) return;
        profile.addresses.push({
          id: "addr-" + Date.now(),
          label: addrForm.elements["label"].value.trim(),
          zone: addrForm.elements["zone"].value,
          street: addrForm.elements["street"].value.trim(),
          area: addrForm.elements["area"].value.trim(),
          postcode: addrForm.elements["postcode"].value.trim(),
          isDefault: profile.addresses.length === 0
        });
        writeProfile(profile);
        addrForm.reset();
        addrForm.hidden = true;
        renderAddresses();
        renderPassport();
        if (window.SketchifyToast) window.SketchifyToast("New address saved for checkout.");
      });
    }

    var noteForm = document.querySelector("[data-pf-note-form]");
    var inqListEl = document.querySelector("[data-pf-inquiries-list]");
    var inqRefreshBtn = document.querySelector("[data-pf-inq-refresh]");

    function renderInquiries(items, unauth) {
      if (!inqListEl) return;
      if (unauth) {
        inqListEl.innerHTML = '<p class="pf-inq-empty">Sign in with your Sketchify account (<a href="login.jsp">go to Sign in</a>) to view replies from the studio team.</p>';
        return;
      }
      if (!items || !items.length) {
        inqListEl.innerHTML = '<p class="pf-inq-empty">You haven’t sent any studio notes yet. Write to us above whenever you need supply advice or help with a parcel.</p>';
        return;
      }
      var statusMap = { OPEN: "Open", REPLIED: "Replied", CLOSED: "Closed" };
      inqListEl.innerHTML = items.map(function (it) {
        var dt = it.created_at ? new Date(it.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
        var repDt = it.replied_at ? new Date(it.replied_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
        var replyHtml = it.reply_text
          ? '<div class="pf-inq-reply">' +
              '<div class="pf-inq-reply-head"><strong>' + esc(it.replied_by || "Sketchify Studio") + '</strong><span>' + esc(repDt) + '</span></div>' +
              '<p>' + esc(it.reply_text) + '</p>' +
            '</div>'
          : "";
        return (
          '<article class="pf-inq-card">' +
            '<div class="pf-inq-top">' +
              '<div>' +
                '<h3 class="pf-inq-subject">' + esc(it.subject) + '</h3>' +
                '<span class="pf-inq-date">' + esc(dt) + '</span>' +
              '</div>' +
              '<span class="pf-inq-status pf-inq-status--' + esc(it.status) + '">' + esc(statusMap[it.status] || it.status) + '</span>' +
            '</div>' +
            '<p class="pf-inq-msg">' + esc(it.message) + '</p>' +
            replyHtml +
          '</article>'
        );
      }).join("");
    }

    function loadInquiries() {
      if (!inqListEl) return;
      fetch(API_BASE + "/api/customer/inquiries", { credentials: "include", cache: "no-store" })
        .then(function (r) {
          if (r.status === 401) {
            renderInquiries([], true);
            return null;
          }
          return r.json();
        })
        .then(function (data) {
          if (!data) return;
          if (data.ok) renderInquiries(data.items || [], false);
        })
        .catch(function () {});
    }

    if (inqRefreshBtn) inqRefreshBtn.addEventListener("click", loadInquiries);

    if (noteForm) {
      noteForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!noteForm.reportValidity()) return;
        var topic = noteForm.elements["topic"].value;
        var customSubj = (noteForm.elements["subject"] ? noteForm.elements["subject"].value : "").trim();
        var subject = customSubj || topic;
        var message = noteForm.elements["message"].value.trim();
        var tagMap = {
          "Supply pairing advice": "STUDIO",
          "Order support": "ORDER_HELP",
          "Request a stationery item": "RESTOCK",
          "Bulk or gift boxes": "GIFTING"
        };
        var categoryTag = tagMap[topic] || "STUDIO";

        fetch(API_BASE + "/api/customer/inquiries", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ subject: subject, category_tag: categoryTag, message: message })
        })
          .then(function (r) {
            if (r.status === 401) {
              return fetch(API_BASE + "/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  sender_name: profile.name || "Customer",
                  sender_email: profile.email || "guest@sketchify.local",
                  subject: subject,
                  category_tag: categoryTag,
                  message: message
                })
              }).then(function (pr) { return pr.json().then(function (pd) { return { guest: true, data: pd }; }); });
            }
            return r.json().then(function (d) { return { guest: false, data: d }; });
          })
          .then(function (res) {
            if (!res || !res.data || !res.data.ok) {
              if (window.SketchifyToast) window.SketchifyToast((res && res.data && res.data.message) || "Could not send note.");
              return;
            }
            noteForm.reset();
            if (!res.guest && Array.isArray(res.data.items)) {
              renderInquiries(res.data.items, false);
            } else {
              loadInquiries();
            }
            if (window.SketchifyToast) window.SketchifyToast("Studio note sent — replies will appear right below.");
          })
          .catch(function () {
            if (window.SketchifyToast) window.SketchifyToast("Network error while sending note.");
          });
      });
    }

    window.addEventListener("sketchify:bagchange", renderPassport);

    applyMood(profile.mood);
    syncPersonalView();
    syncPrefsUI();
    renderOrders();
    renderAddresses();
    renderPassport();
    loadInquiries();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initProfile);
  } else {
    initProfile();
  }
})();
