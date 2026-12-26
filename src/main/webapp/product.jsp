<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ page import="java.util.*, java.text.NumberFormat, com.sketchify.dao.ProductDao, com.sketchify.model.Product" %>
<%!
  private static String esc(String s) {
    if (s == null) return "";
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\"", "&quot;").replace("'", "&#39;");
  }

  private static Product findBySlugInList(List<Product> list, String slug) {
    for (Product p : list) {
      if (slug.equals(p.getSlug())) return p;
    }
    return null;
  }
%>
<%
  String defaultSlug = "enmy-acrylic-marker-studio-case-48-shades";
  String slugParam = request.getParameter("slug");
  String activeSlug = (slugParam != null && !slugParam.isBlank()) ? slugParam.trim() : defaultSlug;

  ProductDao dao = new ProductDao();
  Product product = dao.findBySlug(activeSlug);
  if (product == null) {
    product = dao.findBySlug(defaultSlug);
  }
  List<Product> allProducts = dao.findProducts(null, null, null);
  if (product == null && !allProducts.isEmpty()) {
    product = allProducts.get(0);
  }

  String currentSlug = product != null ? product.getSlug() : "";
  boolean isEnmy = "enmy-acrylic-marker-studio-case-48-shades".equals(currentSlug);
  String prodCatSlugRaw = product != null ? product.getCategorySlug() : "pens";
  Set<String> usedSlugs = new HashSet<>();
  usedSlugs.add(currentSlug);

  // Category archetype for dynamic specs, How It Works, How to Use, and Combo pairings
  String archetype = "lifestyle";
  if ("pens".equals(prodCatSlugRaw) || "painting".equals(prodCatSlugRaw) || "sketching".equals(prodCatSlugRaw)) {
    archetype = "colour";
  } else if ("art-paper".equals(prodCatSlugRaw) || "notebooks".equals(prodCatSlugRaw) || "notes-cards".equals(prodCatSlugRaw)) {
    archetype = "paper";
  } else if ("kits".equals(prodCatSlugRaw) || "craft-tools".equals(prodCatSlugRaw) || "desk-storage".equals(prodCatSlugRaw)) {
    archetype = "tools";
  }

  // Matched combo add-ons
  List<Product> comboItems = new ArrayList<>();
  List<String> comboReasons = new ArrayList<>();
  if (isEnmy) {
    String[] comboSlugs = {
      "canson-xl-kraft-sketch-pad-a5",
      "waterproof-pigment-fineliners-set-of-6"
    };
    String[] comboNotes = {
      "Toned kraft pages make pastel, white & ochre acrylic shades pop immediately.",
      "Waterproof pigment nibs for crisp outlines over dried acrylic layers."
    };
    for (int i = 0; i < comboSlugs.length; i++) {
      Product found = findBySlugInList(allProducts, comboSlugs[i]);
      if (found != null && !usedSlugs.contains(found.getSlug())) {
        comboItems.add(found);
        comboReasons.add(comboNotes[i]);
        usedSlugs.add(found.getSlug());
      }
    }
  } else {
    String[] targetCats;
    String[] targetNotes;
    if ("colour".equals(archetype)) {
      targetCats = new String[]{"art-paper", "pens"};
      targetNotes = new String[]{"Heavyweight sheet built to hold wet & layered media cleanly.", "Crisp line companion for outlines and detail work."};
    } else if ("paper".equals(archetype)) {
      targetCats = new String[]{"pens", "sketching"};
      targetNotes = new String[]{"Clean-flowing ink that pairs smoothly with this paper texture.", "Balanced dry media for sketching and tonal studies."};
    } else if ("tools".equals(archetype)) {
      targetCats = new String[]{"notebooks", "pens"};
      targetNotes = new String[]{"Everyday studio book to put your desk setup to work.", "Reliable everyday pen for notes and sketching."};
    } else {
      targetCats = new String[]{"notes-cards", "notebooks"};
      targetNotes = new String[]{"Tactile paper accents for gifting or daily desk notes.", "Clean companion notebook for your carry or workspace."};
    }
    for (int i = 0; i < targetCats.length; i++) {
      for (Product cand : allProducts) {
        if (!usedSlugs.contains(cand.getSlug()) && cand.isInStock() && targetCats[i].equals(cand.getCategorySlug())) {
          comboItems.add(cand);
          comboReasons.add(targetNotes[i]);
          usedSlugs.add(cand.getSlug());
          break;
        }
      }
    }
  }
  if (comboItems.size() < 2) {
    for (Product cand : allProducts) {
      if (comboItems.size() >= 2) break;
      if (!usedSlugs.contains(cand.getSlug()) && cand.isInStock()) {
        comboItems.add(cand);
        comboReasons.add("Tested studio companion piece from our collection.");
        usedSlugs.add(cand.getSlug());
      }
    }
  }

  // Compact relevant products (3 small cards — same category first, then complementary)
  List<Product> relevant = new ArrayList<>();
  if (isEnmy) {
    String[] relSlugs = {
      "opaque-acrylic-paint-markers-set-of-24",
      "acrylic-brush-markers-coastal-10",
      "arteza-acrylic-pad-400-gsm-16-sheets"
    };
    for (String rs : relSlugs) {
      Product found = findBySlugInList(allProducts, rs);
      if (found != null && !usedSlugs.contains(found.getSlug())) {
        relevant.add(found);
        usedSlugs.add(found.getSlug());
      }
    }
  }
  for (Product cand : allProducts) {
    if (relevant.size() >= 3) break;
    if (!usedSlugs.contains(cand.getSlug()) && cand.isInStock() && prodCatSlugRaw.equals(cand.getCategorySlug())) {
      relevant.add(cand);
      usedSlugs.add(cand.getSlug());
    }
  }
  if (relevant.size() < 3) {
    for (Product cand : allProducts) {
      if (relevant.size() >= 3) break;
      if (!usedSlugs.contains(cand.getSlug()) && cand.isInStock()) {
        relevant.add(cand);
        usedSlugs.add(cand.getSlug());
      }
    }
  }

  NumberFormat nf = NumberFormat.getIntegerInstance(Locale.US);
  long roundedPrice = product != null ? Math.round(product.getPriceBdt()) : 2850;
  int stockQty = product != null ? Math.max(0, product.getStockQty()) : 0;
  double ratingVal = product != null ? product.getRating() : 4.9;
  String mainImg = product != null ? product.getImagePath() : "https://res.cloudinary.com/lhbfjru9/image/upload/f_auto,q_auto/v1798178535/sketchify/products/enmy-markers.jpg";
  String mainAlt = (product != null && product.getImageAlt() != null && !product.getImageAlt().isBlank())
      ? product.getImageAlt()
      : "Open case of ENMY acrylic paint markers arranged by colour beside a shade card.";
  String prodTitle = product != null ? product.getTitle() : "ENMY Acrylic Marker Studio Case — 48 Shades";
  String titleMain = prodTitle;
  String titleAccent = "";
  int dashIdx = prodTitle.indexOf(" \u2014 ");
  if (dashIdx < 0) dashIdx = prodTitle.indexOf(" - ");
  if (dashIdx > 0) {
    titleMain = prodTitle.substring(0, dashIdx).trim();
    titleAccent = prodTitle.substring(dashIdx).trim();
  }
  String prodCat = product != null ? product.getCategoryName() : "Pens & Markers";
  String prodCatSlug = product != null ? product.getCategorySlug() : "pens";
  String prodBadge = (product != null && product.getBadgeLabel() != null && !product.getBadgeLabel().isBlank())
      ? product.getBadgeLabel()
      : "Studio box";
  String prodSkill = (product != null && product.getSkillLevel() != null && !product.getSkillLevel().isBlank()) ? product.getSkillLevel() : "all";
  String prodSkillLabel = "all".equalsIgnoreCase(prodSkill)
      ? "All Levels"
      : (prodSkill.substring(0, 1).toUpperCase(Locale.US) + prodSkill.substring(1));
  String prodShortDesc = (product != null && product.getShortDesc() != null && !product.getShortDesc().isBlank())
      ? product.getShortDesc()
      : "Curated studio essential tested for clean everyday handling and consistent results.";
  String prodHowToUse = (product != null && product.getHowToUse() != null && !product.getHowToUse().isBlank())
      ? product.getHowToUse()
      : "Keep your workspace clean, pair with compatible paper or tools, and store flat away from direct heat.";
  int prodId = product != null ? product.getProductId() : 7;

  // Dynamic 4-spec grid labels/values
  String[][] specPairs;
  if (isEnmy) {
    specPairs = new String[][]{
      {"Nib", "2.0 mm bullet fibre"},
      {"Ink", "Odourless water-based"},
      {"Finish", "Velvet matte \u00b7 45s dry"},
      {"Case", "4-tier snap tray + card"}
    };
  } else if ("colour".equals(archetype)) {
    specPairs = new String[][]{
      {"Category", prodCat},
      {"Skill Level", prodSkillLabel},
      {"Application", "Smooth studio laydown"},
      {"Storage", "Keep capped & flat"}
    };
  } else if ("paper".equals(archetype)) {
    specPairs = new String[][]{
      {"Category", prodCat},
      {"Skill Level", prodSkillLabel},
      {"Compatibility", "Dry & light wet media"},
      {"Care", "Store flat & dry"}
    };
  } else if ("tools".equals(archetype)) {
    specPairs = new String[][]{
      {"Category", prodCat},
      {"Skill Level", prodSkillLabel},
      {"Build", "Studio-grade finish"},
      {"Use", "Everyday desk & craft"}
    };
  } else {
    specPairs = new String[][]{
      {"Category", prodCat},
      {"Edition", prodBadge},
      {"Finish", "Tactile studio pick"},
      {"Care", "Gentle wipe / hand care"}
    };
  }

  long initialComboTotal = roundedPrice;
  for (Product cp : comboItems) initialComboTotal += Math.round(cp.getPriceBdt());
%>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><%= esc(prodTitle) %> — Sketchify</title>
  <meta name="description" content="Explore how ENMY Acrylic Marker Studio Case works, how to layer it cleanly, matched pairings, and artist reviews.">
  <link rel="icon" type="image/png" href="assets/img/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;0,700;1,400;1,600&amp;family=Source+Sans+3:ital,wght@0,300..700;1,300..600&amp;family=Style+Script&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/main.css">
  <link rel="stylesheet" href="assets/css/product.css">
  <script src="assets/js/site.js" defer></script>
  <script src="assets/js/product.js" defer></script>
</head>
<body data-page="collection"
      data-product-id="<%= prodId %>"
      data-product-slug="<%= esc(currentSlug) %>"
      data-product-title="<%= esc(prodTitle) %>"
      data-product-price="<%= roundedPrice %>"
      data-product-stock="<%= stockQty %>"
      data-product-img="<%= esc(mainImg) %>"
      data-product-cat="<%= esc(prodCat) %>"
      data-product-rating="<%= String.format(Locale.US, "%.1f", ratingVal) %>">
  <div data-site-header></div>

  <main id="main" class="pd-main">
    <!-- ==================== HERO: 2-COLUMN EDITORIAL GALLERY + DETAILS + COLOUR STRIP ==================== -->
    <section class="pd-hero">
      <div class="wrap">
        <!-- Top Utility Bar -->
        <div class="pd-top-meta">
          <nav class="crumbs pd-crumbs" aria-label="Breadcrumb">
            <a href="index.jsp">Home</a>
            <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron-right"></use></svg>
            <a href="collection.jsp">Collection</a>
            <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron-right"></use></svg>
            <a href="collection.jsp?cat=<%= esc(prodCatSlug) %>"><%= esc(prodCat) %></a>
            <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron-right"></use></svg>
            <span><%= esc(titleMain) %></span>
          </nav>

          <span class="pd-stock-pill <%= stockQty > 0 ? "is-in" : "is-out" %>">
            <i aria-hidden="true"></i>
            <%= stockQty > 0 ? ("In stock \u00b7 " + stockQty + " available") : "Out of stock" %>
          </span>
        </div>

        <!-- Main 2-Zone Grid: Portrait Lookbook Gallery Left · Name, Details & Buy Right -->
        <div class="pd-hero-grid">
          <div class="pd-gallery">
            <div class="pd-stage-media">
              <img class="pd-main-img" data-pd-main-img
                   src="<%= esc(mainImg) %>"
                   width="736" height="920"
                   alt="<%= esc(mainAlt) %>">
            </div>

            <div class="pd-rail" role="group" aria-label="Product views">
              <button type="button" class="pd-rail-btn is-active"
                      data-plate-src="<%= esc(mainImg) %>"
                      data-plate-alt="<%= esc(mainAlt) %>"
                      aria-label="View 01">
                <img src="<%= esc(mainImg) %>" alt="<%= esc(mainAlt) %>" loading="eager">
                <span class="pd-rail-idx">01</span>
              </button>
              <button type="button" class="pd-rail-btn"
                      data-plate-src="<%= esc(mainImg) %>"
                      data-plate-alt="<%= esc(mainAlt) %>"
                      aria-label="View 02">
                <img src="<%= esc(mainImg) %>" alt="<%= esc(mainAlt) %>" loading="lazy">
                <span class="pd-rail-idx">02</span>
              </button>
              <button type="button" class="pd-rail-btn"
                      data-plate-src="<%= esc(mainImg) %>"
                      data-plate-alt="<%= esc(mainAlt) %>"
                      aria-label="View 03">
                <img src="<%= esc(mainImg) %>" alt="<%= esc(mainAlt) %>" loading="lazy">
                <span class="pd-rail-idx">03</span>
              </button>
            </div>
          </div>

          <div class="pd-details-col">
            <div class="pd-meta-bar">
              <ul class="pd-tag-list" aria-label="Product highlights">
                <li><%= esc(prodBadge) %></li>
                <li><%= esc(prodSkillLabel) %></li>
                <li><%= esc(isEnmy ? "48 Shades" : prodCat) %></li>
              </ul>

              <button type="button" class="pd-rating-link" data-pd-rating-jump>
                <span class="pd-stars" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><use href="#i-star"></use></svg>
                  <svg viewBox="0 0 24 24"><use href="#i-star"></use></svg>
                  <svg viewBox="0 0 24 24"><use href="#i-star"></use></svg>
                  <svg viewBox="0 0 24 24"><use href="#i-star"></use></svg>
                  <svg viewBox="0 0 24 24"><use href="#i-star"></use></svg>
                </span>
                <strong data-pd-avg-top><%= String.format(Locale.US, "%.1f", ratingVal) %></strong>
                <span class="pd-rating-cnt">(<span data-pd-count-top><%= isEnmy ? 18 : 0 %></span> reviews)</span>
              </button>
            </div>

            <h1 class="pd-title"><%= esc(titleMain) %><% if (!titleAccent.isEmpty()) { %> <em><%= esc(titleAccent) %></em><% } %></h1>

            <p class="pd-lead"><%= esc(isEnmy ? "Opaque, water-based acrylic paint markers organized in a 4-tier snap case — built for clean, brush-free layering across heavy sketchbooks, black kraft cardstock, primed canvas, and terracotta." : prodShortDesc) %></p>

            <dl class="pd-spec-grid" aria-label="Specifications">
              <% for (String[] sp : specPairs) { %>
              <div>
                <dt><%= esc(sp[0]) %></dt>
                <dd><%= esc(sp[1]) %></dd>
              </div>
              <% } %>
            </dl>

            <div class="pd-buy-block">
              <div class="pd-buy-top">
                <strong class="pd-price">Tk. <%= nf.format(roundedPrice) %></strong>
                <span class="pd-price-sub"><%= esc(isEnmy ? "48 markers + colour card" : (prodCat + " \u00b7 " + prodSkillLabel)) %></span>
              </div>

              <div class="pd-buy-cta-row">
                <div class="pd-stepper" aria-label="Select quantity">
                  <button type="button" data-pd-qty-dec aria-label="Decrease quantity">&minus;</button>
                  <output data-pd-qty-val>1</output>
                  <button type="button" data-pd-qty-inc aria-label="Increase quantity">+</button>
                </div>

                <button type="button" class="btn btn-primary pd-add-btn" data-pd-add-bag <%= stockQty <= 0 ? "disabled" : "" %>>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-bag"></use></svg>
                  <span data-pd-add-label>Add to Bag</span>
                </button>

                <button type="button" class="btn btn-ghost pd-wish-btn" data-pd-wish aria-pressed="false" aria-label="Save to wishlist" title="Save to wishlist">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-heart"></use></svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Full-Width Studio Strip (Shade Card for Colour/Sketching · Material Strip for Paper/Tools/Lifestyle) -->
        <% if ("colour".equals(archetype)) { %>
        <div class="pd-palette-strip" data-swatch-lab>
          <div class="pd-pal-bar">
            <div class="pd-family-tabs" role="tablist" aria-label="Colour families">
              <% if ("sketching".equals(prodCatSlugRaw)) { %>
              <button type="button" role="tab" class="pd-family-btn is-active" data-family="graphite" aria-selected="true">Graphite &amp; Charcoal</button>
              <button type="button" role="tab" class="pd-family-btn" data-family="ink" aria-selected="false">Ink &amp; Chalk</button>
              <% } else { %>
              <button type="button" role="tab" class="pd-family-btn is-active" data-family="botanicals" aria-selected="true">Botanicals</button>
              <button type="button" role="tab" class="pd-family-btn" data-family="ochre" aria-selected="false">Ochre &amp; Clay</button>
              <button type="button" role="tab" class="pd-family-btn" data-family="blush" aria-selected="false">Blush &amp; Mist</button>
              <button type="button" role="tab" class="pd-family-btn" data-family="ink" aria-selected="false">Ink &amp; Chalk</button>
              <% } %>
            </div>

            <div class="pd-swatch-readout">
              <span class="pd-swatch-chip" data-readout-chip></span>
              <strong data-readout-name><%= "sketching".equals(prodCatSlugRaw) ? "4H Crisp Sketch" : "#01 Olive Moss" %></strong>
              <span class="pd-readout-sep" aria-hidden="true">&mdash;</span>
              <span data-readout-note><%= "sketching".equals(prodCatSlugRaw) ? "Light architectural underdrawing · Holds a sharp point" : "Two-coat 98% opacity · Velvet matte botanical base" %></span>
            </div>
          </div>

          <div class="pd-swatch-stage">
            <div class="pd-swatch-grid" data-swatch-grid role="group" aria-label="Shade colour card"></div>
          </div>
        </div>
        <% } else { %>
        <div class="pd-palette-strip pd-highlight-strip">
          <div class="pd-pal-bar">
            <span class="pd-strip-kicker"><%= "paper".equals(archetype) ? "Paper &amp; Format Profile" : ("tools".equals(archetype) ? "Studio Build &amp; Handling" : "Everyday Desk Profile") %></span>
            <span class="pd-strip-note"><%= esc(prodTitle) %> &middot; <%= esc(prodCat) %></span>
          </div>
          <dl class="pd-highlight-grid">
            <% if ("paper".equals(archetype)) { %>
            <div><dt>Surface Feel</dt><dd>Smooth-to-cold-press tooth</dd></div>
            <div><dt>Ink Control</dt><dd>Clean edge &amp; low ghosting</dd></div>
            <div><dt>Best Pairing</dt><dd>Fineliners, graphite &amp; brush pens</dd></div>
            <div><dt>Handling</dt><dd>Lay-flat studio binding</dd></div>
            <% } else if ("tools".equals(archetype)) { %>
            <div><dt>Construction</dt><dd>Studio-grade everyday hardware</dd></div>
            <div><dt>Ergonomics</dt><dd>Balanced grip for long sessions</dd></div>
            <div><dt>Workspace Fit</dt><dd>Compact footprint on desk</dd></div>
            <div><dt>Skill Level</dt><dd><%= esc(prodSkillLabel) %></dd></div>
            <% } else { %>
            <div><dt>Collection</dt><dd><%= esc(prodCat) %></dd></div>
            <div><dt>Finish</dt><dd>Warm tactile everyday pick</dd></div>
            <div><dt>Gifting</dt><dd>Optional wrap at checkout</dd></div>
            <div><dt>Availability</dt><dd><%= stockQty > 0 ? "Ready to dispatch" : "Restocking soon" %></dd></div>
            <% } %>
          </dl>
        </div>
        <% } %>
      </div>
    </section>

    <!-- ==================== 01 · HOW IT WORKS (Mechanism & Surface Behaviour) ==================== -->
    <section class="pd-sec pd-works">
      <div class="wrap">
        <% if (isEnmy) { %>
        <div class="pd-sec-head">
          <span class="pd-sec-num">01 &middot; How It Works</span>
          <h2>Opaque paint flow, minus the valve-pumping mess.</h2>
        </div>

        <div class="pd-works-grid">
          <div class="pd-mech-list">
            <div class="pd-mech-item">
              <h3>Direct capillary ink core</h3>
              <p>Pigment sits ready at the fibre tip the moment you uncap. Unlike spring-valve paint pens, there is no shaking or pressing down—and no sudden ink blobs ruining finished pages.</p>
            </div>
            <div class="pd-mech-item">
              <h3>Surface-sitting acrylic binder</h3>
              <p>Alcohol markers soak <em>through</em> paper fibres. Water-based acrylic binds <em>on top</em> of the sheet in an opaque film, letting pastels cover dark colours while keeping 160 gsm+ backs clean.</p>
            </div>
            <div class="pd-mech-item">
              <h3>45-second waterproof cure</h3>
              <p>Ink stays workable for a few seconds to soften edges, then dries into a flat velvet-matte coat that won&rsquo;t lift or turn muddy when you layer lighter tones over it.</p>
            </div>
          </div>

          <div class="pd-surface-col">
            <p class="pd-sub-label">Surface &amp; bleed behaviour</p>
            <ul class="pd-score-rows">
              <li>
                <div class="pd-score-head">
                  <strong>160&ndash;300 gsm Sketchbooks</strong>
                  <span>5 / 5 &middot; Zero bleed</span>
                </div>
                <div class="pd-meter" aria-hidden="true"><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i></div>
              </li>
              <li>
                <div class="pd-score-head">
                  <strong>Black &amp; Kraft Cardstock</strong>
                  <span>5 / 5 &middot; Bright pop</span>
                </div>
                <div class="pd-meter" aria-hidden="true"><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i></div>
              </li>
              <li>
                <div class="pd-score-head">
                  <strong>Primed Canvas &amp; Wood</strong>
                  <span>5 / 5 &middot; Opaque coat</span>
                </div>
                <div class="pd-meter" aria-hidden="true"><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i></div>
              </li>
              <li>
                <div class="pd-score-head">
                  <strong>Ceramic, Glass &amp; Terracotta</strong>
                  <span>4 / 5 &middot; Seal to wash</span>
                </div>
                <div class="pd-meter" aria-hidden="true"><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i></i></div>
              </li>
              <li>
                <div class="pd-score-head">
                  <strong>Thin 80 gsm Notebook Paper</strong>
                  <span>3 / 5 &middot; Light passes</span>
                </div>
                <div class="pd-meter" aria-hidden="true"><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i></i><i></i></div>
              </li>
            </ul>

            <div class="pd-accordions">
              <details class="pd-details">
                <summary>What&rsquo;s inside the case</summary>
                <p>48 markers grouped in 4 removable snap trays (botanicals, ochres, pastels, deep inks &amp; metallics) plus 1 thick blank swatch reference card.</p>
              </details>
              <details class="pd-details">
                <summary>Pigment &amp; safety specs</summary>
                <p>Water-based, acid-free, xylene-free, and alcohol-free. Conforms to EN71-3 and ASTM D-4236 non-toxic safety standards.</p>
              </details>
            </div>
          </div>
        </div>
        <% } else { %>
        <div class="pd-sec-head">
          <span class="pd-sec-num">01 &middot; How It Works</span>
          <h2><%= "colour".equals(archetype) ? "Consistent pigment flow &amp; clean surface control." : ("paper".equals(archetype) ? "Balanced paper tooth built for everyday layering." : ("tools".equals(archetype) ? "Reliable studio ergonomics for daily making." : "Thoughtful everyday finish for your desk &amp; carry.")) %></h2>
        </div>

        <div class="pd-works-grid">
          <div class="pd-mech-list">
            <div class="pd-mech-item">
              <h3><%= "colour".equals(archetype) ? "Controlled mark delivery" : ("paper".equals(archetype) ? "Even fibre sizing" : "Built for steady handling") %></h3>
              <p><%= esc(prodShortDesc) %></p>
            </div>
            <div class="pd-mech-item">
              <h3><%= "colour".equals(archetype) ? "Layer-friendly drying" : ("paper".equals(archetype) ? "Minimal ghosting &amp; feathering" : "Clean desk integration") %></h3>
              <p><%= "colour".equals(archetype) ? "Formulated to sit cleanly on sketchbook sheets without chewing up paper fibres or muddying adjacent tones." : ("paper".equals(archetype) ? "Sized to keep ink edges crisp on the surface while resisting bleed-through across everyday pen and brush work." : "Designed to stay tidy on your desk or inside a studio pouch alongside your daily sketchbook.") %></p>
            </div>
            <div class="pd-mech-item">
              <h3>Studio-checked quality</h3>
              <p>Each piece in <%= esc(prodCat) %> is inspected before dispatch so you get consistent texture, hardware, and finish out of the box.</p>
            </div>
          </div>

          <div class="pd-surface-col">
            <p class="pd-sub-label">Studio performance profile</p>
            <ul class="pd-score-rows">
              <li>
                <div class="pd-score-head">
                  <strong>Everyday Sketching &amp; Notes</strong>
                  <span>5 / 5 &middot; Reliable</span>
                </div>
                <div class="pd-meter" aria-hidden="true"><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i></div>
              </li>
              <li>
                <div class="pd-score-head">
                  <strong>Beginner Friendliness</strong>
                  <span>5 / 5 &middot; Easy start</span>
                </div>
                <div class="pd-meter" aria-hidden="true"><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i></div>
              </li>
              <li>
                <div class="pd-score-head">
                  <strong>Durability &amp; Storage</strong>
                  <span>4 / 5 &middot; Long-lasting</span>
                </div>
                <div class="pd-meter" aria-hidden="true"><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i></i></div>
              </li>
            </ul>

            <div class="pd-accordions">
              <details class="pd-details">
                <summary>Product summary</summary>
                <p><%= esc(prodTitle) %> &mdash; <%= esc(prodShortDesc) %></p>
              </details>
              <details class="pd-details">
                <summary>Care &amp; storage</summary>
                <p><%= esc(prodHowToUse) %></p>
              </details>
            </div>
          </div>
        </div>
        <% } %>
      </div>
    </section>

    <!-- ==================== 02 · HOW TO USE (Practical Step-by-Step Routine) ==================== -->
    <section class="pd-sec pd-usage">
      <div class="wrap">
        <div class="pd-sec-head">
          <span class="pd-sec-num">02 &middot; How to Use</span>
          <h2><%= isEnmy ? "Four simple habits from uncapping to storage." : "How to get the best out of it." %></h2>
        </div>

        <div class="pd-usage-grid">
          <% if (isEnmy) { %>
          <article class="pd-usage-step">
            <span class="pd-step-idx">01</span>
            <h3>Swatch the tray card</h3>
            <p>Acrylic dries slightly deeper than its cap colour. Fill the included card once so you always grab the exact matte shade you want.</p>
          </article>
          <article class="pd-usage-step">
            <span class="pd-step-idx">02</span>
            <h3>Glide, don&rsquo;t scrub</h3>
            <p>Move in slow, light strokes. The direct-feed nib lays smooth colour on contact without roughing up softer sketchbook paper.</p>
          </article>
          <article class="pd-usage-step">
            <span class="pd-step-idx">03</span>
            <h3>Wait 45s before layering</h3>
            <p>Let the wet sheen turn completely matte before adding white highlights, blush petals, or lettering straight over dark fills.</p>
          </article>
          <article class="pd-usage-step">
            <span class="pd-step-idx">04</span>
            <h3>Snap shut &amp; store flat</h3>
            <p>Press each cap until it clicks and keep the case horizontal away from harsh sun so pigment stays balanced at the tip.</p>
          </article>
          <% } else { %>
          <article class="pd-usage-step">
            <span class="pd-step-idx">01</span>
            <h3>Studio note</h3>
            <p><%= esc(prodHowToUse) %></p>
          </article>
          <article class="pd-usage-step">
            <span class="pd-step-idx">02</span>
            <h3>Start light</h3>
            <p>Test on a corner scrap or margin first to feel the pressure, flow, or surface texture before working on a finished spread.</p>
          </article>
          <article class="pd-usage-step">
            <span class="pd-step-idx">03</span>
            <h3>Pair thoughtfully</h3>
            <p>Combine with compatible tools from <%= esc(prodCat) %> or our matched pairings below for cleaner, more consistent results.</p>
          </article>
          <article class="pd-usage-step">
            <span class="pd-step-idx">04</span>
            <h3>Put away clean</h3>
            <p>Wipe dust or excess pigment and store flat away from dampness or direct midday sun so it stays ready for your next session.</p>
          </article>
          <% } %>
        </div>
      </div>
    </section>

    <!-- ==================== 03 · MATCHED COMBO SUGGESTIONS ==================== -->
    <section class="pd-sec pd-combo">
      <div class="wrap">
        <div class="pd-combo-layout">
          <div class="pd-combo-intro">
            <span class="pd-sec-num">03 &middot; Matched Combo</span>
            <h2><%= isEnmy ? "Pair it with the right surface &amp; liner." : "Complete the desk pairing." %></h2>
            <p><%= isEnmy ? "Acrylic markers shine brightest on toned or thicker paper paired with a waterproof black outline pen. Uncheck anything you already own." : "Hand-picked studio companions that pair naturally with this piece. Uncheck anything you already own." %></p>
          </div>

          <div class="pd-combo-panel" data-pd-combo>
            <ul class="pd-combo-list">
              <li class="pd-combo-row is-base">
                <span class="pd-combo-pin" aria-hidden="true">&#10003;</span>
                <img src="<%= esc(mainImg) %>" alt="<%= esc(prodTitle) %>" loading="lazy">
                <div class="pd-combo-meta">
                  <strong><%= esc(prodTitle) %></strong>
                  <span>Base set &middot; Included in this combo</span>
                </div>
                <strong class="pd-combo-price">Tk. <%= nf.format(roundedPrice) %></strong>
              </li>
              <%
                for (int i = 0; i < comboItems.size(); i++) {
                  Product cp = comboItems.get(i);
                  long cpPrice = Math.round(cp.getPriceBdt());
              %>
              <li class="pd-combo-row">
                <label class="pd-combo-check-wrap">
                  <input type="checkbox" checked
                         data-combo-check
                         data-id="<%= cp.getProductId() %>"
                         data-slug="<%= esc(cp.getSlug()) %>"
                         data-title="<%= esc(cp.getTitle()) %>"
                         data-price="<%= cpPrice %>"
                         data-img="<%= esc(cp.getImagePath()) %>"
                         data-cat="<%= esc(cp.getCategoryName()) %>">
                </label>
                <img src="<%= esc(cp.getImagePath()) %>" alt="<%= esc(cp.getTitle()) %>" loading="lazy">
                <div class="pd-combo-meta">
                  <strong><%= esc(cp.getTitle()) %></strong>
                  <span><%= esc(comboReasons.get(i)) %></span>
                </div>
                <strong class="pd-combo-price">Tk. <%= nf.format(cpPrice) %></strong>
              </li>
              <% } %>
            </ul>

            <div class="pd-combo-foot">
              <div class="pd-combo-total">
                <span data-combo-count><%= 1 + comboItems.size() %> pieces selected</span>
                <strong data-combo-total>Tk. <%= nf.format(initialComboTotal) %></strong>
              </div>
              <button type="button" class="btn btn-dark btn-small pd-combo-btn" data-combo-add>
                Add Combo to Bag
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 04 · REVIEWS & Q&A ==================== -->
    <section class="pd-sec pd-community" id="reviews">
      <div class="wrap">
        <div class="pd-comm-grid">
          <div class="pd-score-col">
            <span class="pd-sec-num">04 &middot; Reviews &amp; Q&amp;A</span>
            <div class="pd-score-big-row">
              <strong class="pd-score-big" data-pd-avg-big><%= String.format(Locale.US, "%.1f", ratingVal) %></strong>
              <div>
                <div class="pd-stars pd-stars--lg" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><use href="#i-star"></use></svg>
                  <svg viewBox="0 0 24 24"><use href="#i-star"></use></svg>
                  <svg viewBox="0 0 24 24"><use href="#i-star"></use></svg>
                  <svg viewBox="0 0 24 24"><use href="#i-star"></use></svg>
                  <svg viewBox="0 0 24 24"><use href="#i-star"></use></svg>
                </div>
                <span class="pd-score-sub" data-pd-count-sub>Based on 18 artist notes</span>
              </div>
            </div>

            <div class="pd-bars" data-pd-bars></div>

            <p class="pd-stat-line"><%= isEnmy ? "94% report zero bleed on 160 gsm+ paper" : "Verified studio ratings &amp; notes" %></p>

            <button type="button" class="btn btn-ghost btn-small pd-write-toggle" data-toggle-review-form aria-expanded="false">
              + Write a review
            </button>

            <form class="pd-review-form" data-pd-review-form hidden novalidate>
              <div class="pd-field">
                <span>Rating</span>
                <div class="pd-star-picker" role="radiogroup" aria-label="Select rating" data-star-picker>
                  <button type="button" data-star-pick="1" aria-label="1 star" class="is-on"><svg viewBox="0 0 24 24"><use href="#i-star"></use></svg></button>
                  <button type="button" data-star-pick="2" aria-label="2 stars" class="is-on"><svg viewBox="0 0 24 24"><use href="#i-star"></use></svg></button>
                  <button type="button" data-star-pick="3" aria-label="3 stars" class="is-on"><svg viewBox="0 0 24 24"><use href="#i-star"></use></svg></button>
                  <button type="button" data-star-pick="4" aria-label="4 stars" class="is-on"><svg viewBox="0 0 24 24"><use href="#i-star"></use></svg></button>
                  <button type="button" data-star-pick="5" aria-label="5 stars" class="is-on"><svg viewBox="0 0 24 24"><use href="#i-star"></use></svg></button>
                </div>
              </div>
              <div class="pd-field-row">
                <label class="pd-field">
                  <span>Name</span>
                  <input type="text" name="author" maxlength="60" placeholder="Farhana R." required>
                </label>
                <label class="pd-field">
                  <span>Surface</span>
                  <select name="surface">
                    <option value="Sketchbook">Sketchbook</option>
                    <option value="Black Card">Black Card</option>
                    <option value="Canvas">Canvas</option>
                    <option value="Journaling">Journaling</option>
                  </select>
                </label>
              </div>
              <label class="pd-field">
                <span>Notes</span>
                <textarea name="body" rows="3" maxlength="500" placeholder="Opacity, drying time, favourite shades…" required></textarea>
                <span class="pd-char-count" data-pd-char-count>0 / 500</span>
              </label>
              <button type="submit" class="btn btn-dark btn-small pd-submit-btn">Post Review</button>
            </form>
          </div>

          <div class="pd-feed-col">
            <div class="pd-feed-head">
              <div class="pd-comm-tabs" role="tablist" aria-label="Reviews and questions">
                <button type="button" role="tab" class="pd-comm-tab is-active" data-comm-mode="reviews" aria-selected="true">
                  Reviews <span data-comm-rev-cnt>4</span>
                </button>
                <button type="button" role="tab" class="pd-comm-tab" data-comm-mode="qa" aria-selected="false">
                  Q&amp;A <span data-comm-qa-cnt>4</span>
                </button>
              </div>

              <div class="pd-surface-filters" data-surface-filters role="group" aria-label="Filter by surface">
                <button type="button" class="pd-filter-chip is-active" data-surface="all">All</button>
                <button type="button" class="pd-filter-chip" data-surface="Sketchbook">Sketchbook</button>
                <button type="button" class="pd-filter-chip" data-surface="Black Card">Black Card</button>
                <button type="button" class="pd-filter-chip" data-surface="Canvas">Canvas</button>
              </div>
            </div>

            <div class="pd-reviews-list" data-pd-reviews-list></div>

            <div class="pd-qa-panel" data-pd-qa-panel hidden>
              <div class="pd-qa-list" data-pd-qa-list></div>

              <form class="pd-qa-form" data-pd-qa-form novalidate>
                <h4>Ask a quick question</h4>
                <div class="pd-field-row">
                  <label class="pd-field">
                    <span>Name</span>
                    <input type="text" name="name" maxlength="60" placeholder="Your name" required>
                  </label>
                  <label class="pd-field">
                    <span>Email</span>
                    <input type="email" name="email" maxlength="120" placeholder="you@example.com" required>
                  </label>
                </div>
                <label class="pd-field">
                  <span>Question</span>
                  <textarea name="question" rows="2" maxlength="400" placeholder="Will these bleed on a 120 gsm journal?" required></textarea>
                </label>
                <button type="submit" class="btn btn-dark btn-small">Send Question</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 05 · COMPACT RELEVANT PRODUCTS ==================== -->
    <section class="pd-sec pd-relevant">
      <div class="wrap">
        <div class="pd-rel-head">
          <h2>Also worth a look</h2>
        </div>

        <div class="pd-mini-shelf">
          <%
            for (Product rp : relevant) {
              long rPrice = Math.round(rp.getPriceBdt());
          %>
          <article class="pd-mini-card">
            <a class="pd-mini-media" href="product.jsp?slug=<%= esc(rp.getSlug()) %>">
              <img src="<%= esc(rp.getImagePath()) %>" alt="<%= esc(rp.getTitle()) %>" loading="lazy">
            </a>
            <div class="pd-mini-body">
              <span class="pd-mini-cat"><%= esc(rp.getCategoryName()) %></span>
              <h3><a href="product.jsp?slug=<%= esc(rp.getSlug()) %>"><%= esc(rp.getTitle()) %></a></h3>
              <div class="pd-mini-foot">
                <strong>Tk. <%= nf.format(rPrice) %></strong>
                <button type="button" class="pd-mini-add"
                        data-mini-add
                        data-id="<%= rp.getProductId() %>"
                        data-slug="<%= esc(rp.getSlug()) %>"
                        data-title="<%= esc(rp.getTitle()) %>"
                        data-price="<%= rPrice %>"
                        data-img="<%= esc(rp.getImagePath()) %>"
                        data-cat="<%= esc(rp.getCategoryName()) %>">Add +</button>
              </div>
            </div>
          </article>
          <% } %>

          <a class="link-arrow pd-mini-more" href="collection.jsp?cat=<%= esc(prodCatSlug) %>">
            See more
            <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-arrow"></use></svg>
          </a>
        </div>
      </div>
    </section>
  </main>

  <div data-site-footer></div>
</body>
</html>
