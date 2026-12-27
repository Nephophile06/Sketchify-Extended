(function () {
  "use strict";

  var body = document.body;
  var PRODUCT = {
    id: Number(body.dataset.productId) || 7,
    slug: body.dataset.productSlug || "enmy-acrylic-marker-studio-case-48-shades",
    title: body.dataset.productTitle || "ENMY Acrylic Marker Studio Case — 48 Shades",
    price: Number(body.dataset.productPrice) || 2850,
    stock: Number(body.dataset.productStock) || 0,
    img: body.dataset.productImg || "",
    cat: body.dataset.productCat || "Pens & Markers",
    rating: Number(body.dataset.productRating) || 4.9
  };

  var API_BASE = window.location.port === "4100" ? "" : "http://127.0.0.1:4100";
  var REV_STORE_KEY = "sketchify.reviews." + PRODUCT.slug;
  var QA_STORE_KEY = "sketchify.qa." + PRODUCT.slug;
  var WISH_KEY = "sketchify.wish";

  function esc(val) {
    return String(val == null ? "" : val).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function money(n) {
    return "Tk. " + Number(n || 0).toLocaleString("en-US");
  }

  function starsSvg(count) {
    var html = "";
    var n = Math.max(1, Math.min(5, Math.round(Number(count) || 5)));
    for (var i = 0; i < n; i++) {
      html += '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-star"></use></svg>';
    }
    return html;
  }

  /* -------------------------------------------------------
     1. Image Thumb Switcher
     ------------------------------------------------------- */
  var mainImg = document.querySelector("[data-pd-main-img]");
  var figLabel = document.querySelector("[data-pd-fig-label]");
  var plateBtns = Array.from(document.querySelectorAll("[data-plate-src]"));

  plateBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      plateBtns.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      if (figLabel && btn.getAttribute("data-plate-fig")) {
        figLabel.textContent = btn.getAttribute("data-plate-fig");
      }
      if (mainImg) {
        mainImg.classList.add("is-swapping");
        setTimeout(function () {
          mainImg.src = btn.getAttribute("data-plate-src");
          mainImg.alt = btn.getAttribute("data-plate-alt") || PRODUCT.title;
          mainImg.classList.remove("is-swapping");
        }, 110);
      }
    });
  });

  /* -------------------------------------------------------
     2. Inline 48-Shade Swatch Bar
     ------------------------------------------------------- */
  var SWATCH_FAMILIES = {
    botanicals: [
      { id: "#01", name: "Olive Moss", hex: "#6F7D56", note: "Two-coat 98% opacity · Velvet matte botanical base" },
      { id: "#02", name: "Matcha Leaf", hex: "#93A876", note: "Vivid pastel green even on black kraft card" },
      { id: "#03", name: "Eucalyptus Mist", hex: "#9DB5A3", note: "Muted sage for foliage & journal headers" },
      { id: "#04", name: "Pine Needle", hex: "#354A3E", note: "Single-pass opaque forest shade for outlines" },
      { id: "#05", name: "Celadon Wash", hex: "#BED0BF", note: "Airy mint-grey ideal for soft highlights" },
      { id: "#06", name: "Seafoam Glass", hex: "#76A89E", note: "Coastal teal with quick 45s dry time" },
      { id: "#07", name: "Lichen Tint", hex: "#A8AC87", note: "Soft olive-oat for dried botanical sketches" },
      { id: "#08", name: "Fern Shadow", hex: "#4B634C", note: "Flat dark green without glossy streaks" },
      { id: "#09", name: "Pistachio Cream", hex: "#CFE0AC", note: "Bright highlight over dark acrylic layers" },
      { id: "#10", name: "Bay Teal", hex: "#3E6D70", note: "Mid-dark accent for ceramics & vases" },
      { id: "#11", name: "Pistachio Sage", hex: "#8FA68B", note: "Smooth laydown on 160–300 gsm cotton paper" },
      { id: "#12", name: "Cedar Bark", hex: "#595E47", note: "Grounded olive-charcoal for stems & frames" }
    ],
    ochre: [
      { id: "#13", name: "Buttercream", hex: "#F2DFAC", note: "Opaque pale yellow that pops over deep plum" },
      { id: "#14", name: "Honey Ochre", hex: "#D6A154", note: "Warm golden coat with zero alcohol bleed" },
      { id: "#15", name: "Terracotta Clay", hex: "#BD6B51", note: "Earthy favourite for pottery & warm spreads" },
      { id: "#16", name: "Raw Linen", hex: "#DBC6A4", note: "Neutral parchment tone for flat backgrounds" },
      { id: "#17", name: "Burnt Sienna", hex: "#9E523B", note: "Rich rust pigment, waterproof once cured" },
      { id: "#18", name: "Cinnamon Toast", hex: "#A67252", note: "Warm brown for coffee cups & wood grain" },
      { id: "#19", name: "Apricot Glaze", hex: "#E6A984", note: "Soft peach-clay for skies & warm portraits" },
      { id: "#20", name: "Marigold Spark", hex: "#E39B3B", note: "Bright citrus in two quick matte coats" },
      { id: "#21", name: "Warm Sand", hex: "#E8D7BD", note: "Clean matte oat for minimal borders" },
      { id: "#22", name: "Cocoa Bean", hex: "#5C4033", note: "Velvet dark brown alternative to pure black" },
      { id: "#23", name: "Spiced Fig", hex: "#854C42", note: "Earthy mauve-brown for shaded petals" },
      { id: "#24", name: "Chai Latte", hex: "#C2A184", note: "Soft neutral mid-tone with even coverage" }
    ],
    blush: [
      { id: "#25", name: "Dusty Rose", hex: "#C77D83", note: "Soft signature rose with matte velvet finish" },
      { id: "#26", name: "Petal Blush", hex: "#EAC4C3", note: "High-opacity pastel pink for dark cardstock" },
      { id: "#27", name: "Peony Coral", hex: "#D97F78", note: "Muted coral with crisp bullet edges" },
      { id: "#28", name: "Studio Plum", hex: "#68465F", note: "Deep velvety plum—single-pass solid fill" },
      { id: "#29", name: "Wisteria Mist", hex: "#B9A4C4", note: "Dusty lavender for soft twilight accents" },
      { id: "#30", name: "Powder Sky", hex: "#A8C3D4", note: "Opaque pale blue that stays clean on black" },
      { id: "#31", name: "Mauve Velvet", hex: "#9E788E", note: "Vintage berry for florals & ribbon studies" },
      { id: "#32", name: "Cherry Clay", hex: "#9E4752", note: "Warm crimson without feathering on paper" },
      { id: "#33", name: "Shell Pink", hex: "#F4DBD8", note: "Delicate blush tint for card highlights" },
      { id: "#34", name: "Dusk Periwinkle", hex: "#7E8BB3", note: "Soft slate-blue for night illustrations" },
      { id: "#35", name: "Plum Wine", hex: "#523449", note: "Deep editorial ink for bold headlines" },
      { id: "#36", name: "Cloud Lilac", hex: "#D7C9DE", note: "Light pastel purple for sticker outlines" }
    ],
    graphite: [
      { id: "4H", name: "4H Crisp Sketch", hex: "#CFCBC7", note: "Light architectural underdrawing · Holds a sharp point" },
      { id: "2H", name: "2H Layout Line", hex: "#BEB8B3", note: "Clean pale guideline that erases cleanly" },
      { id: "H", name: "H Fine Contour", hex: "#ABA49E", note: "Firm everyday contour for delicate shading" },
      { id: "HB", name: "HB Balanced Core", hex: "#948D88", note: "All-round writing & preliminary sketchbook notes" },
      { id: "B", name: "B Soft Graphite", hex: "#7F7773", note: "Smooth tonal mid-grey with gentle tooth" },
      { id: "2B", name: "2B Everyday Shade", hex: "#6B635F", note: "Rich mid-dark tone for portrait & botanical studies" },
      { id: "3B", name: "3B Velvet Mid", hex: "#5C5451", note: "Effortless blending without pressing hard" },
      { id: "4B", name: "4B Deep Shadow", hex: "#4D4644", note: "Dense matte graphite for expressive contrast" },
      { id: "5B", name: "5B Soft Core", hex: "#3F3937", note: "Broad velvety strokes on textured cotton paper" },
      { id: "6B", name: "6B Rich Dark", hex: "#322C2B", note: "Deep charcoal-like tone with low glare" },
      { id: "7B", name: "7B Charcoal Depth", hex: "#262121", note: "Ultra-soft core for dramatic dark accents" },
      { id: "8B", name: "8B Jet Graphite", hex: "#1B1717", note: "Deepest velvety black for final shadow passes" }
    ],
    ink: [
      { id: "#37", name: "Chalk White", hex: "#FFF9F4", note: "High-pigment matte white for highlights" },
      { id: "#38", name: "Titanium Snow", hex: "#FFFFFF", note: "Pure bright white—best in two quick passes" },
      { id: "#39", name: "Stone Grey", hex: "#B9B2AD", note: "Warm neutral grey for soft drop shadows" },
      { id: "#40", name: "Dove Slate", hex: "#8B8A91", note: "Cool architectural grey for shading" },
      { id: "#41", name: "Graphite Ink", hex: "#4D464A", note: "Soft dark charcoal like a thick 6B pencil" },
      { id: "#42", name: "Lamp Black", hex: "#1F1A1D", note: "Crisp opaque matte black with zero glare" },
      { id: "#43", name: "Midnight Navy", hex: "#2A3652", note: "Deep indigo base for night spreads" },
      { id: "#44", name: "Slate Cobalt", hex: "#455F87", note: "Balanced mid-blue for denim & water studies" },
      { id: "#45", name: "Antique Gold", hex: "#B89B5E", note: "Subtle metallic sheen for card accents" },
      { id: "#46", name: "Brushed Silver", hex: "#C2C5C8", note: "Soft silver visible on dark covers" },
      { id: "#47", name: "Pebble Taupe", hex: "#9E9187", note: "Muted grey-brown for calm journaling" },
      { id: "#48", name: "Espresso Ink", hex: "#38292B", note: "Warm near-black for fine line details" }
    ]
  };

  var swatchLab = document.querySelector("[data-swatch-lab]");
  var swatchGrid = document.querySelector("[data-swatch-grid]");
  var readoutChip = document.querySelector("[data-readout-chip]");
  var readoutStroke = document.querySelector("[data-readout-stroke]");
  var readoutName = document.querySelector("[data-readout-name]");
  var readoutNote = document.querySelector("[data-readout-note]");

  function setSwatchReadout(item) {
    if (!item) return;
    if (readoutChip) readoutChip.style.background = item.hex;
    if (readoutStroke) readoutStroke.style.color = item.hex;
    if (readoutName) readoutName.textContent = item.id + " " + item.name;
    if (readoutNote) readoutNote.textContent = item.note;
  }

  function renderSwatchFamily(key) {
    var list = SWATCH_FAMILIES[key] || SWATCH_FAMILIES.botanicals;
    if (!swatchGrid) return;
    swatchGrid.innerHTML = list.map(function (s, idx) {
      return '<button type="button" class="pd-dot-btn' + (idx === 0 ? " is-active" : "") + '"' +
        ' data-swatch-idx="' + idx + '"' +
        ' aria-label="' + esc(s.id + " " + s.name) + '" title="' + esc(s.id + " " + s.name) + '">' +
        '<span class="pd-dot-fill" style="background:' + s.hex + '"></span>' +
        '<span class="pd-dot-code">' + esc(s.id) + '</span>' +
        '</button>';
    }).join("");
    setSwatchReadout(list[0]);

    swatchGrid.querySelectorAll("[data-swatch-idx]").forEach(function (btn) {
      var activate = function () {
        swatchGrid.querySelectorAll(".pd-dot-btn").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        setSwatchReadout(list[Number(btn.getAttribute("data-swatch-idx"))]);
      };
      btn.addEventListener("click", activate);
      btn.addEventListener("mouseenter", activate);
    });
  }

  document.querySelectorAll("[data-paper-tone]").forEach(function (btn) {
    if (btn.tagName !== "BUTTON") return;
    btn.addEventListener("click", function () {
      var tone = btn.getAttribute("data-paper-tone");
      if (swatchLab) swatchLab.setAttribute("data-paper-tone", tone);
      document.querySelectorAll("button[data-paper-tone]").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
    });
  });

  document.querySelectorAll("[data-family]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-family");
      document.querySelectorAll("[data-family]").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", String(on));
      });
      renderSwatchFamily(key);
    });
  });
  var initialFamilyBtn = document.querySelector("[data-family].is-active");
  renderSwatchFamily(initialFamilyBtn ? initialFamilyBtn.getAttribute("data-family") : "botanicals");

  /* -------------------------------------------------------
     3. Quantity Stepper, Add to Bag & Wishlist
     ------------------------------------------------------- */
  var qty = 1;
  var qtyMax = Math.max(1, PRODUCT.stock || 25);
  var qtyOut = document.querySelector("[data-pd-qty-val]");
  var qtyDec = document.querySelector("[data-pd-qty-dec]");
  var qtyInc = document.querySelector("[data-pd-qty-inc]");
  var addBagBtn = document.querySelector("[data-pd-add-bag]");
  var addLabel = document.querySelector("[data-pd-add-label]");

  function syncQtyUI() {
    if (qtyOut) qtyOut.textContent = String(qty);
    if (qtyDec) qtyDec.disabled = qty <= 1;
    if (qtyInc) qtyInc.disabled = qty >= qtyMax;
    if (addLabel && PRODUCT.stock > 0) {
      addLabel.textContent = qty > 1 ? ("Add to Bag · " + money(PRODUCT.price * qty)) : "Add to Bag";
    }
  }

  if (qtyDec) qtyDec.addEventListener("click", function () { if (qty > 1) { qty -= 1; syncQtyUI(); } });
  if (qtyInc) qtyInc.addEventListener("click", function () { if (qty < qtyMax) { qty += 1; syncQtyUI(); } });
  syncQtyUI();

  if (addBagBtn) {
    addBagBtn.addEventListener("click", function () {
      if (window.SketchifyBag) {
        window.SketchifyBag.add({
          id: PRODUCT.id,
          slug: PRODUCT.slug,
          name: PRODUCT.title,
          title: PRODUCT.title,
          numPrice: PRODUCT.price,
          price: money(PRODUCT.price),
          label: PRODUCT.cat,
          img: PRODUCT.img,
          alt: PRODUCT.title
        }, qty);
      }
      if (window.SketchifyToast) {
        window.SketchifyToast(qty + " × " + PRODUCT.title + " added to your bag.", {
          actionLabel: "View bag",
          actionHref: "cart.jsp"
        });
      }
    });
  }

  var wishBtn = document.querySelector("[data-pd-wish]");
  var wishLabel = document.querySelector("[data-pd-wish-label]");

  function readWish() {
    try {
      var list = JSON.parse(localStorage.getItem(WISH_KEY) || "[]");
      return Array.isArray(list) ? list : [];
    } catch (_) { return []; }
  }

  function syncWishUI() {
    var saved = readWish().some(function (it) { return it && it.name === PRODUCT.title; });
    if (wishBtn) {
      var label = saved ? "Remove from wishlist" : "Save to wishlist";
      wishBtn.setAttribute("aria-pressed", String(saved));
      wishBtn.setAttribute("aria-label", label);
      wishBtn.title = label;
    }
    if (wishLabel) wishLabel.textContent = saved ? "Saved" : "Save";
  }

  if (wishBtn) {
    wishBtn.addEventListener("click", function () {
      var list = readWish();
      var idx = list.findIndex(function (it) { return it && it.name === PRODUCT.title; });
      if (idx > -1) {
        list.splice(idx, 1);
        if (window.SketchifyToast) window.SketchifyToast("Removed from wishlist.");
      } else {
        list.unshift({
          name: PRODUCT.title,
          title: PRODUCT.title,
          price: money(PRODUCT.price),
          numPrice: PRODUCT.price,
          label: PRODUCT.cat,
          img: PRODUCT.img,
          alt: PRODUCT.title
        });
        if (window.SketchifyToast) {
          window.SketchifyToast("Saved to wishlist.", { actionLabel: "View wishlist", actionHref: "wishlist.jsp" });
        }
      }
      try { localStorage.setItem(WISH_KEY, JSON.stringify(list)); } catch (_) {}
      syncWishUI();
    });
  }
  syncWishUI();

  var ratingJump = document.querySelector("[data-pd-rating-jump]");
  if (ratingJump) {
    ratingJump.addEventListener("click", function () {
      var sec = document.getElementById("reviews");
      if (sec) sec.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* -------------------------------------------------------
     4. Matched Combo Selector
     ------------------------------------------------------- */
  var comboChecks = Array.from(document.querySelectorAll("[data-combo-check]"));
  var comboCountEl = document.querySelector("[data-combo-count]");
  var comboTotalEl = document.querySelector("[data-combo-total]");
  var comboAddBtn = document.querySelector("[data-combo-add]");

  function syncComboUI() {
    var count = 1;
    var total = PRODUCT.price;
    comboChecks.forEach(function (chk) {
      if (chk.checked) {
        count += 1;
        total += Number(chk.getAttribute("data-price")) || 0;
      }
    });
    if (comboCountEl) comboCountEl.textContent = count + (count === 1 ? " piece selected" : " pieces selected");
    if (comboTotalEl) comboTotalEl.textContent = money(total);
  }

  comboChecks.forEach(function (chk) {
    chk.addEventListener("change", syncComboUI);
  });
  syncComboUI();

  if (comboAddBtn) {
    comboAddBtn.addEventListener("click", function () {
      var items = [{
        id: PRODUCT.id,
        slug: PRODUCT.slug,
        name: PRODUCT.title,
        title: PRODUCT.title,
        numPrice: PRODUCT.price,
        price: money(PRODUCT.price),
        label: PRODUCT.cat,
        img: PRODUCT.img,
        qty: 1
      }];
      comboChecks.forEach(function (chk) {
        if (!chk.checked) return;
        var price = Number(chk.getAttribute("data-price")) || 0;
        var title = chk.getAttribute("data-title") || "";
        items.push({
          id: Number(chk.getAttribute("data-id")) || null,
          slug: chk.getAttribute("data-slug") || "",
          name: title,
          title: title,
          numPrice: price,
          price: money(price),
          label: chk.getAttribute("data-cat") || "Combo pick",
          img: chk.getAttribute("data-img") || "",
          qty: 1
        });
      });
      if (window.SketchifyBag) window.SketchifyBag.addMany(items);
      if (window.SketchifyToast) {
        window.SketchifyToast(items.length + " matched pieces added to your bag.", {
          actionLabel: "View bag",
          actionHref: "cart.jsp"
        });
      }
    });
  }

  /* -------------------------------------------------------
     5. Compact Relevant Product Cards Add Buttons
     ------------------------------------------------------- */
  document.querySelectorAll("[data-mini-add]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var price = Number(btn.getAttribute("data-price")) || 0;
      var title = btn.getAttribute("data-title") || "";
      if (window.SketchifyBag) {
        window.SketchifyBag.add({
          id: Number(btn.getAttribute("data-id")) || null,
          slug: btn.getAttribute("data-slug") || "",
          name: title,
          title: title,
          numPrice: price,
          price: money(price),
          label: btn.getAttribute("data-cat") || "Collection",
          img: btn.getAttribute("data-img") || ""
        }, 1);
      }
      if (window.SketchifyToast) {
        window.SketchifyToast(title + " added to your bag.", { actionLabel: "View bag", actionHref: "cart.jsp" });
      }
    });
  });

  /* -------------------------------------------------------
     6. Reviews & Q&A
     ------------------------------------------------------- */
  var IS_ENMY = PRODUCT.slug === "enmy-acrylic-marker-studio-case-48-shades";

  var BASE_REVIEWS = IS_ENMY ? [
    {
      id: "r1",
      author: "Farhana Rahman",
      skill: "Intermediate",
      surface: "Sketchbook",
      rating: 5,
      date: "6 days ago",
      body: "Finally a paint marker set that doesn’t smell like chemicals or chew through 160 gsm paper. The dusty rose, olive moss, and buttercream dry completely velvety matte—zero glossy streaks even when I layer highlights twice.",
      helpful: 14
    },
    {
      id: "r2",
      author: "Nusrat Chowdhury",
      skill: "Illustrator",
      surface: "Black Card",
      rating: 5,
      date: "2 weeks ago",
      body: "Bought this primarily for black kraft birthday cards. White and pastel pink pop brightly after two quick passes once the base rests 45 seconds. The removable divider trays keep everything neat on my desk.",
      helpful: 9
    },
    {
      id: "r3",
      author: "Tanvir Ahmed",
      skill: "Advanced",
      surface: "Canvas",
      rating: 5,
      date: "1 month ago",
      body: "Direct-ink feed saves so much stress—no valve pumping until ink floods a finished panel. Bullet tips hold crisp lines on primed canvas for adding botanical detail over dry acrylic backgrounds.",
      helpful: 7
    },
    {
      id: "r4",
      author: "Sadia Karim",
      skill: "Beginner",
      surface: "Sketchbook",
      rating: 4,
      date: "1 month ago",
      body: "Lovely muted palette right out of the box—no loud neon filler shades. Taking one star off only because I’d love a finer 1 mm nib included for tiny lettering, otherwise an easy desk staple.",
      helpful: 5
    }
  ] : [];

  var BASE_QA = IS_ENMY ? [
    {
      q: "Do I need to shake or pump the nib before using these?",
      a: "No. They use a direct-feed water-based acrylic core—simply uncap and draw with smooth flow right away."
    },
    {
      q: "Will they bleed through a 120 gsm bullet journal?",
      a: "Unlike alcohol markers, these sit on top of the page. On 160–300 gsm sketchbooks there is zero bleed; on 120 gsm sheets use light single passes."
    },
    {
      q: "Can I use them on ceramics, terracotta, or canvas totes?",
      a: "Yes for display ceramics and terracotta—seal with a clear matte varnish if hand-washing frequently. On canvas totes, gentle cold hand-washing works best."
    },
    {
      q: "How should I store the case so tips last?",
      a: "Click caps firmly and lay the case horizontally away from harsh direct sun so pigment stays balanced at every nib."
    }
  ] : [
    {
      q: "Is this suitable for beginners or gift sets?",
      a: "Yes — every piece in our studio is checked for smooth handling out of the box, and you can add gift wrapping at checkout."
    },
    {
      q: "How quickly does it ship?",
      a: "Orders dispatch from our studio in 1–2 days inside Dhaka and 3–5 days nationwide."
    }
  ];

  function readLocal(key) {
    try {
      var arr = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (_) { return []; }
  }

  var reviews = readLocal(REV_STORE_KEY).concat(BASE_REVIEWS);
  var qaList = readLocal(QA_STORE_KEY).concat(BASE_QA);
  var activeSurface = "all";
  var votedIds = {};

  var revListEl = document.querySelector("[data-pd-reviews-list]");
  var qaPanelEl = document.querySelector("[data-pd-qa-panel]");
  var qaListEl = document.querySelector("[data-pd-qa-list]");
  var surfaceFiltersEl = document.querySelector("[data-surface-filters]");
  var barsEl = document.querySelector("[data-pd-bars]");

  function computeStats() {
    var dist = IS_ENMY ? { 5: 12, 4: 2, 3: 0, 2: 0, 1: 0 } : { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(function (r) {
      var k = Math.max(1, Math.min(5, Math.round(Number(r.rating) || 5)));
      dist[k] += 1;
    });
    var total = dist[5] + dist[4] + dist[3] + dist[2] + dist[1];
    var sum = dist[5] * 5 + dist[4] * 4 + dist[3] * 3 + dist[2] * 2 + dist[1];
    return { dist: dist, total: total, avg: total ? (sum / total).toFixed(1) : PRODUCT.rating.toFixed(1) };
  }

  function renderRatingsSummary() {
    var st = computeStats();
    var avgTop = document.querySelector("[data-pd-avg-top]");
    var avgBig = document.querySelector("[data-pd-avg-big]");
    var cntTop = document.querySelector("[data-pd-count-top]");
    var cntSub = document.querySelector("[data-pd-count-sub]");
    var commRevCnt = document.querySelector("[data-comm-rev-cnt]");
    var commQaCnt = document.querySelector("[data-comm-qa-cnt]");

    if (avgTop) avgTop.textContent = st.avg;
    if (avgBig) avgBig.textContent = st.avg;
    if (cntTop) cntTop.textContent = String(st.total);
    if (cntSub) cntSub.textContent = st.total ? ("Based on " + st.total + " artist notes") : "No written reviews yet";
    if (commRevCnt) commRevCnt.textContent = String(reviews.length);
    if (commQaCnt) commQaCnt.textContent = String(qaList.length);

    if (barsEl) {
      barsEl.innerHTML = [5, 4, 3, 2, 1].map(function (star) {
        var pct = st.total ? Math.round((st.dist[star] / st.total) * 100) : 0;
        return '<div class="pd-bar-row">' +
          '<span>' + star + ' &#9733;</span>' +
          '<div class="pd-bar-track"><div class="pd-bar-fill" style="width:' + pct + '%"></div></div>' +
          '<span style="text-align:right">' + pct + '%</span>' +
          '</div>';
      }).join("");
    }
  }

  function renderReviews() {
    if (!revListEl) return;
    var filtered = reviews.filter(function (r) {
      return activeSurface === "all" || r.surface === activeSurface;
    });
    if (!filtered.length) {
      revListEl.innerHTML = '<p class="pd-rev-body" style="padding:18px 0;color:var(--muted)">No reviews yet — be the first to share your studio note.</p>';
      return;
    }
    revListEl.innerHTML = filtered.map(function (r) {
      var voted = Boolean(votedIds[r.id]);
      return '<article class="pd-rev-card">' +
        '<div class="pd-rev-top">' +
          '<div class="pd-rev-author">' +
            '<strong>' + esc(r.author) + '</strong>' +
            '<span>' + esc(r.skill || "Verified Buyer") + '</span>' +
          '</div>' +
          '<div class="pd-rev-meta">' +
            '<span class="pd-rev-surface">' + esc(r.surface || "Sketchbook") + '</span>' +
            '<span class="pd-stars">' + starsSvg(r.rating) + '</span>' +
          '</div>' +
        '</div>' +
        '<p class="pd-rev-body">' + esc(r.body) + '</p>' +
        (r.adminReply
          ? '<div class="pd-rev-reply"><strong>Sketchify Studio</strong><p>' + esc(r.adminReply) + '</p></div>'
          : '') +
        '<div class="pd-rev-foot">' +
          '<span>' + esc(r.date || "Just now") + '</span>' +
          '<button type="button" class="pd-helpful-btn' + (voted ? " is-voted" : "") + '" data-help-id="' + esc(r.id) + '">' +
            'Helpful (' + (Number(r.helpful || 0) + (voted ? 1 : 0)) + ')' +
          '</button>' +
        '</div>' +
      '</article>';
    }).join("");

    revListEl.querySelectorAll("[data-help-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-help-id");
        votedIds[id] = !votedIds[id];
        renderReviews();
      });
    });
  }

  function renderQa() {
    if (!qaListEl) return;
    qaListEl.innerHTML = qaList.map(function (item) {
      return '<article class="pd-qa-card">' +
        '<h4>' + esc(item.q) + '</h4>' +
        '<p>' + esc(item.a) + '</p>' +
      '</article>';
    }).join("");
  }

  document.querySelectorAll("[data-comm-mode]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var mode = btn.getAttribute("data-comm-mode");
      document.querySelectorAll("[data-comm-mode]").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", String(on));
      });
      var isQa = mode === "qa";
      if (revListEl) revListEl.hidden = isQa;
      if (surfaceFiltersEl) surfaceFiltersEl.hidden = isQa;
      if (qaPanelEl) qaPanelEl.hidden = !isQa;
    });
  });

  document.querySelectorAll("[data-surface]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeSurface = btn.getAttribute("data-surface");
      document.querySelectorAll("[data-surface]").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      renderReviews();
    });
  });

  var reviewToggleBtn = document.querySelector("[data-toggle-review-form]");
  var reviewForm = document.querySelector("[data-pd-review-form]");
  if (reviewToggleBtn && reviewForm) {
    reviewToggleBtn.addEventListener("click", function () {
      var open = reviewForm.hidden;
      reviewForm.hidden = !open;
      reviewToggleBtn.setAttribute("aria-expanded", String(open));
      reviewToggleBtn.textContent = open ? "Cancel" : "+ Write a review";
    });
  }

  var selectedRating = 5;
  var starBtns = Array.from(document.querySelectorAll("[data-star-pick]"));
  starBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectedRating = Number(btn.getAttribute("data-star-pick")) || 5;
      starBtns.forEach(function (b) {
        b.classList.toggle("is-on", Number(b.getAttribute("data-star-pick")) <= selectedRating);
      });
    });
  });

  var charCountEl = document.querySelector("[data-pd-char-count]");
  if (reviewForm) {
    try {
      var prof = JSON.parse(localStorage.getItem("sketchify.profile") || "null");
      if (prof && prof.name && reviewForm.elements.author && !reviewForm.elements.author.value) {
        reviewForm.elements.author.value = prof.name;
      }
    } catch (_) {}

    if (reviewForm.elements.body && charCountEl) {
      reviewForm.elements.body.addEventListener("input", function () {
        charCountEl.textContent = reviewForm.elements.body.value.length + " / 500";
      });
    }

    reviewForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var author = (reviewForm.elements.author.value || "").trim();
      var surface = reviewForm.elements.surface.value || "Sketchbook";
      var bodyText = (reviewForm.elements.body.value || "").trim();
      if (!author || bodyText.length < 4) {
        if (window.SketchifyToast) window.SketchifyToast("Please enter your name and a short review.");
        return;
      }

      var newRev = {
        id: "u-" + Date.now(),
        author: author,
        skill: "Verified Buyer",
        surface: surface,
        rating: selectedRating,
        date: "Just now",
        body: bodyText,
        helpful: 0
      };
      reviews.unshift(newRev);
      var localRevs = readLocal(REV_STORE_KEY);
      localRevs.unshift(newRev);
      try { localStorage.setItem(REV_STORE_KEY, JSON.stringify(localRevs.slice(0, 20))); } catch (_) {}

      fetch(API_BASE + "/api/products/" + encodeURIComponent(PRODUCT.slug) + "/reviews", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author_name: author,
          surface_tag: surface,
          rating: selectedRating,
          review_text: bodyText
        })
      }).catch(function () {});

      reviewForm.elements.body.value = "";
      if (charCountEl) charCountEl.textContent = "0 / 500";
      reviewForm.hidden = true;
      if (reviewToggleBtn) {
        reviewToggleBtn.setAttribute("aria-expanded", "false");
        reviewToggleBtn.textContent = "+ Write a review";
      }
      renderRatingsSummary();
      renderReviews();
      if (window.SketchifyToast) window.SketchifyToast("Thanks — your review has been posted.");
    });
  }

  var qaForm = document.querySelector("[data-pd-qa-form]");
  if (qaForm) {
    qaForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (qaForm.elements.name.value || "").trim();
      var email = (qaForm.elements.email.value || "").trim();
      var q = (qaForm.elements.question.value || "").trim();
      if (!name || !email || q.length < 5) {
        if (window.SketchifyToast) window.SketchifyToast("Please fill in your name, email, and question.");
        return;
      }

      var newQa = {
        q: q,
        a: "Thanks, " + name + " — our team will reply here shortly."
      };
      qaList.unshift(newQa);
      var localQa = readLocal(QA_STORE_KEY);
      localQa.unshift(newQa);
      try { localStorage.setItem(QA_STORE_KEY, JSON.stringify(localQa.slice(0, 10))); } catch (_) {}

      fetch(API_BASE + "/api/products/" + encodeURIComponent(PRODUCT.slug) + "/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          asker_name: name,
          asker_email: email,
          question_text: q
        })
      }).catch(function () {});

      qaForm.reset();
      renderRatingsSummary();
      renderQa();
      if (window.SketchifyToast) window.SketchifyToast("Question sent.");
    });
  }

  fetch(API_BASE + "/api/products/" + encodeURIComponent(PRODUCT.slug) + "/reviews")
    .then(function (r) { return r.json(); })
    .then(function (data) {
      if (!data || !data.ok || !Array.isArray(data.items) || !data.items.length) return;
      data.items.forEach(function (row) {
        var txt = String(row.REVIEW_TEXT || "").trim();
        if (!txt) return;
        var normTxt = txt.toLowerCase();
        var existing = reviews.find(function (x) { return String(x.body || "").trim().toLowerCase() === normTxt; });
        var adminReply = String(row.ADMIN_REPLY || "").trim();
        if (existing) {
          if (adminReply) existing.adminReply = adminReply;
          if (row.SURFACE_TAG) existing.surface = row.SURFACE_TAG;
          if (row.HELPFUL_COUNT != null) existing.helpful = Math.max(Number(existing.helpful || 0), Number(row.HELPFUL_COUNT || 0));
          return;
        }
        reviews.unshift({
          id: "db-" + row.REVIEW_ID,
          author: row.AUTHOR_NAME || "Customer",
          skill: row.SKILL_LEVEL || "Artist",
          surface: row.SURFACE_TAG || "Sketchbook",
          rating: Number(row.RATING || 5),
          date: row.CREATED_AT ? new Date(row.CREATED_AT).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "Recent",
          body: txt,
          adminReply: adminReply,
          helpful: Number(row.HELPFUL_COUNT || 0)
        });
      });
      renderRatingsSummary();
      renderReviews();
    })
    .catch(function () {});

  fetch(API_BASE + "/api/products/" + encodeURIComponent(PRODUCT.slug) + "/questions")
    .then(function (r) { return r.json(); })
    .then(function (data) {
      if (!data || !data.ok || !Array.isArray(data.items) || !data.items.length) return;
      data.items.forEach(function (row) {
        var qText = String(row.QUESTION_TEXT || "").trim();
        var aText = String(row.ANSWER_TEXT || "").trim();
        if (!qText || !aText) return;
        var normQ = qText.toLowerCase();
        var existing = qaList.find(function (x) { return String(x.q || "").trim().toLowerCase() === normQ; });
        if (existing) {
          existing.a = aText;
          return;
        }
        qaList.unshift({
          id: "dbq-" + row.QUESTION_ID,
          q: qText,
          a: aText
        });
      });
      renderRatingsSummary();
      renderQa();
    })
    .catch(function () {});

  renderRatingsSummary();
  renderReviews();
  renderQa();
})();
