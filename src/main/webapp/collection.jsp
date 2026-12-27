<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ page import="java.util.*, java.text.NumberFormat, com.sketchify.dao.ProductDao, com.sketchify.model.Category, com.sketchify.model.Product" %>
<%!
  private static String esc(String s) {
    if (s == null) return "";
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\"", "&quot;").replace("'", "&#39;");
  }
%>
<%
  ProductDao dao = new ProductDao();
  List<Category> categories = dao.findAllCategories();
  List<Product> products = dao.findProducts(null, null, null);
  NumberFormat nf = NumberFormat.getIntegerInstance(Locale.US);
  double minPrice = products.isEmpty() ? 0 : products.stream().mapToDouble(Product::getPriceBdt).min().orElse(0);
  double maxPrice = products.isEmpty() ? 0 : products.stream().mapToDouble(Product::getPriceBdt).max().orElse(0);
%>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>The collection — Sketchify</title>
  <meta name="description" content="Browse Sketchify's considered catalogue of pencils, watercolour, sketchbooks, fineliners, journaling kits and tools. Filter by practice, skill level and price.">
  <link rel="icon" type="image/png" href="assets/img/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;0,700;1,400;1,600&amp;family=Source+Sans+3:ital,wght@0,300..700;1,300..600&amp;family=Style+Script&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/main.css">
  <script src="assets/js/site.js" defer></script>
</head>
<body data-page="collection">
  <div data-site-header></div>

  <main id="main">
    <header class="page-hero page-hero--shop">
      <div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="index.jsp">Home</a>
          <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron-right"></use></svg>
          <span>Collection</span>
        </nav>

        <div class="shop-hero-grid">
          <div class="shop-hero-title">
            <p class="eyebrow">Studio catalogue</p>
            <h1>The <em>collection.</em></h1>
            <p class="page-hero-note">We know how frustrating it is to love a pen, only to realize it bleeds through your favorite sketchbook. <b>Sketchify</b> brings together everyday stationery with honest usage notes, tested pairings, and real advice from fellow artists, so you can build a desk you actually enjoy using.</p>
          </div>

          <div class="shop-hero-deck-wrap" data-deck-wrap>
            <div class="shop-deck" data-deck tabindex="0" role="region" aria-roledescription="carousel" aria-label="Featured studio picks stack — click or swipe to cycle">
              <figure class="deck-card" data-pos="0">
                <img src="assets/img/products/cotton-paper.jpg" width="736" height="1104" alt="Handmade cotton deckle-edge papers in dusty rose and oat with linen thread">
                <figcaption><span>01 / 05</span><span>Handmade Cotton Paper</span></figcaption>
              </figure>
              <figure class="deck-card" data-pos="1">
                <img src="assets/img/products/lamy-pen.jpg" width="500" height="500" alt="Matte black Lamy Safari fountain pen on handwritten script pages">
                <figcaption><span>02 / 05</span><span>Lamy Safari Fountain Pen</span></figcaption>
              </figure>
              <figure class="deck-card" data-pos="2">
                <img src="assets/img/products/palette-knives.jpg" width="736" height="935" alt="Rosa Studio wooden palette knives on warm neutral paper">
                <figcaption><span>03 / 05</span><span>Rosa Studio Palette Knives</span></figcaption>
              </figure>
              <figure class="deck-card" data-pos="3">
                <img src="assets/img/products/cotton-cards.jpg" width="736" height="981" alt="Textured cotton stationery cards tied with sage chiffon ribbon">
                <figcaption><span>04 / 05</span><span>Cotton &amp; Chiffon Cards</span></figcaption>
              </figure>
              <figure class="deck-card" data-pos="rest">
                <img src="assets/img/products/playlist-gouache-12.jpg" width="728" height="728" alt="White gift box of twelve Playlist gouache paint tubes with a fine detail brush">
                <figcaption><span>05 / 05</span><span>Playlist Gouache Tubes</span></figcaption>
              </figure>
            </div>
            <div class="shop-deck-foot">
              <span class="deck-hint">Tap or swipe card</span>
              <div class="deck-nav">
                <button type="button" class="deck-btn" data-deck-prev aria-label="Previous card">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron-left"></use></svg>
                </button>
                <span class="deck-status" data-deck-status>01 / 05</span>
                <button type="button" class="deck-btn" data-deck-next aria-label="Next card">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron-right"></use></svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="shop-hero-meta">
          <div>
            <strong><%= products.size() %></strong>
            <span>Considered pieces</span>
          </div>
          <div>
            <strong><%= categories.size() %></strong>
            <span>Collections</span>
          </div>
          <div>
            <strong>Tk. <%= nf.format(Math.round(minPrice)) %> &ndash; <%= nf.format(Math.round(maxPrice)) %></strong>
            <span>Full range</span>
          </div>
        </div>
      </div>
    </header>

    <section class="shop-section">
      <div class="wrap shop-layout">
        <aside class="filters" data-filters aria-label="Product filters">
          <div class="filters-head">
            <h2>Filters</h2>
            <button class="filters-clear" type="button" data-clear>Clear all</button>
            <button class="icon-btn filters-close" type="button" data-filters-close aria-label="Close filters">
              <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-close"></use></svg>
            </button>
          </div>

          <div class="filter-group">
            <h3>Art &amp; Stationery</h3>
            <% for (Category c : categories) { if ("Art & Stationery".equals(c.getGroupName())) { %>
            <label class="check"><input type="checkbox" name="cat" value="<%= esc(c.getSlug()) %>"><%= esc(c.getDisplayName()) %> <span class="count"><%= c.getProductCount() %></span></label>
            <% } } %>
          </div>

          <div class="filter-group">
            <h3>Desk &amp; Lifestyle</h3>
            <% for (Category c : categories) { if (!"Art & Stationery".equals(c.getGroupName())) { %>
            <label class="check"><input type="checkbox" name="cat" value="<%= esc(c.getSlug()) %>"><%= esc(c.getDisplayName()) %> <span class="count"><%= c.getProductCount() %></span></label>
            <% } } %>
          </div>

          <div class="filter-group">
            <h3>Skill level</h3>
            <label class="check"><input type="radio" name="level" value="all" checked>All levels</label>
            <label class="check"><input type="radio" name="level" value="beginner">Beginner</label>
            <label class="check"><input type="radio" name="level" value="intermediate">Intermediate</label>
            <label class="check"><input type="radio" name="level" value="advanced">Advanced</label>
          </div>

          <div class="filter-group">
            <h3>Price</h3>
            <label class="check"><input type="radio" name="price" value="all" checked>Any price</label>
            <label class="check"><input type="radio" name="price" value="under">Under Tk. 500</label>
            <label class="check"><input type="radio" name="price" value="mid">Tk. 500 – 1,000</label>
            <label class="check"><input type="radio" name="price" value="high">Tk. 1,000 – 2,000</label>
            <label class="check"><input type="radio" name="price" value="over">Over Tk. 2,000</label>
          </div>

          <div class="filter-group">
            <h3>Availability</h3>
            <label class="switch-row">In stock only
              <span class="switch">
                <input type="checkbox" data-filter="stock" aria-label="Show in-stock pieces only">
                <span class="track"></span>
              </span>
            </label>
          </div>

          <div class="filter-note">
            <p>Not sure where to start?</p>
            <a class="link-arrow" href="starter.jsp">Take the two-minute guide
              <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-arrow"></use></svg>
            </a>
          </div>
        </aside>

        <div class="shop-main">
          <div class="shop-toolbar">
            <p class="result-count"><strong data-count><%= products.size() %></strong> pieces</p>
            <div class="toolbar-actions">
              <button class="btn btn-ghost btn-small filters-toggle" type="button" data-filters-open>Filters</button>
              <div class="sort-box" data-sort-box>
                <button type="button" class="sort" data-sort-btn aria-haspopup="listbox" aria-expanded="false" aria-label="Sort products">
                  <span class="sort-label">Sort</span>
                  <span class="sort-val" data-sort-val>Featured</span>
                  <svg class="sort-caret" viewBox="0 0 12 8" aria-hidden="true">
                    <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </button>
                <ul class="sort-menu" role="listbox" aria-label="Sort products" data-sort-menu hidden>
                  <li><button type="button" role="option" class="sort-opt is-selected" data-sort-opt="featured" aria-selected="true">Featured</button></li>
                  <li><button type="button" role="option" class="sort-opt" data-sort-opt="newest" aria-selected="false">Newest</button></li>
                  <li><button type="button" role="option" class="sort-opt" data-sort-opt="price-asc" aria-selected="false">Price: low to high</button></li>
                  <li><button type="button" role="option" class="sort-opt" data-sort-opt="price-desc" aria-selected="false">Price: high to low</button></li>
                  <li><button type="button" role="option" class="sort-opt" data-sort-opt="rating" aria-selected="false">Highest rated</button></li>
                </ul>
              </div>
            </div>
          </div>

          <div class="product-grid shop-grid" data-grid>
            <%
              int idx = 1;
              for (Product prod : products) {
                String tone = (prod.getToneClass() != null && !prod.getToneClass().isBlank()) ? " " + esc(prod.getToneClass()) : "";
                String badge = prod.getBadgeLabel();
                String badgeCls = ("Limited".equalsIgnoreCase(badge) || "Bestseller".equalsIgnoreCase(badge)) ? "badge badge--rose" : "badge";
                String searchName = (prod.getTitle() + " " + prod.getCategoryName() + " " + prod.getSkillLevel()).toLowerCase(Locale.US);
                long roundedPrice = Math.round(prod.getPriceBdt());
                String detailHref = "product.jsp?slug=" + esc(prod.getSlug());
            %>
            <article class="product-card" data-index="<%= idx++ %>" data-id="<%= prod.getProductId() %>" data-slug="<%= esc(prod.getSlug()) %>" data-category="<%= esc(prod.getCategorySlug()) %>" data-level="<%= esc(prod.getSkillLevel()) %>" data-price="<%= roundedPrice %>" data-stock="<%= prod.isInStock() ? "true" : "false" %>" data-rating="<%= String.format(Locale.US, "%.1f", prod.getRating()) %>" data-name="<%= esc(searchName) %>">
              <div class="product-media<%= tone %>">
                <% if (badge != null && !badge.isBlank()) { %>
                <span class="<%= badgeCls %>"><%= esc(badge) %></span>
                <% } %>
                <button class="wish-btn" type="button" data-wish aria-pressed="false" aria-label="Save <%= esc(prod.getTitle()) %> to wishlist">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-heart"></use></svg>
                </button>
                <a class="product-media-link" href="<%= detailHref %>" aria-label="View <%= esc(prod.getTitle()) %>">
                  <img class="product-photo" src="<%= esc(prod.getImagePath()) %>" width="<%= prod.getImageWidth() %>" height="<%= prod.getImageHeight() %>" loading="lazy" alt="<%= esc(prod.getImageAlt() != null ? prod.getImageAlt() : prod.getTitle()) %>">
                </a>
              </div>
              <div class="product-body">
                <div class="product-meta">
                  <span><%= esc(prod.getCategoryName()) %></span>
                  <span class="rating"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-star"></use></svg><span><%= String.format(Locale.US, "%.1f", prod.getRating()) %></span></span>
                </div>
                <h3><a href="<%= detailHref %>"><%= esc(prod.getTitle()) %></a></h3>
                <p class="product-desc"><%= esc(prod.getShortDesc()) %></p>
                <div class="product-foot">
                  <span class="price">Tk. <%= nf.format(roundedPrice) %></span>
                  <button class="add-btn" type="button" data-add data-name="<%= esc(prod.getTitle()) %>">Add
                    <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-plus"></use></svg>
                  </button>
                </div>
              </div>
            </article>
            <% } %>
          </div>

          <div class="empty-state" data-empty hidden>
            <h3>Nothing matches yet.</h3>
            <p>Try a wider price range or a different category.</p>
            <button class="btn btn-ghost btn-small" type="button" data-empty-clear>Clear filters</button>
          </div>

          <nav class="pagination" data-pagination aria-label="Pagination"></nav>
        </div>
      </div>
      <div class="filter-overlay" data-filters-overlay></div>
    </section>
  </main>

  <div data-site-footer></div>
</body>
</html>
