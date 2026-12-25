<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Wishlist — Sketchify</title>
  <meta name="description" content="Pieces you have saved from the Sketchify collection. Your wishlist is kept in this browser — no account needed.">
  <link rel="icon" type="image/png" href="assets/img/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;0,700;1,400;1,600&amp;family=Source+Sans+3:ital,wght@0,300..700;1,300..600&amp;family=Style+Script&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/main.css">
  <script src="assets/js/site.js" defer></script>
  <link rel="stylesheet" href="assets/css/wishlist.css">
</head>
<body data-page="wishlist">
  <div data-site-header></div>

  <main id="main">
    <header class="page-hero wish-hero">
      <div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="index.jsp">Home</a>
          <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron-right"></use></svg>
          <span>Wishlist</span>
        </nav>

        <div class="wish-hero-grid">
          <div class="wish-hero-copy">
            <p class="eyebrow">Your keeping place</p>
            <h1>Saved <em>for later.</em></h1>
          </div>

          <figure class="wish-keepsake" aria-hidden="true">
            <div class="wish-kept-tag">
              <span class="wish-collage-note">kept here</span>
              <svg class="wish-collage-arrow" viewBox="0 0 90 60" fill="none" aria-hidden="true">
                <path d="M8 8C30 0 58 12 66 42" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
                <path d="M66 42l-9-4M66 42l6-9" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="wish-scrap-row">
              <span class="wish-tape"></span>
              <img class="wish-shot wish-shot--1" src="assets/img/products/instax-mini-12.jpg" width="736" height="981" alt="">
              <img class="wish-shot wish-shot--2" src="assets/img/products/flower-palette.jpg" width="736" height="736" alt="">
              <img class="wish-shot wish-shot--3" src="assets/img/products/pastel-highlighters.jpg" width="736" height="980" alt="">
              <img class="wish-shot wish-shot--4" src="assets/img/products/bunny-plush.jpg" width="736" height="1308" alt="">
            </div>
          </figure>
        </div>
      </div>
    </header>

    <section class="shop-section">
      <div class="wrap">
        <div class="shop-toolbar">
          <p class="result-count" aria-live="polite"><strong data-wish-count>0</strong> saved pieces</p>
          <button class="filters-clear" type="button" data-wish-clear hidden>Clear all</button>
        </div>

        <div class="product-grid shop-grid wish-grid" data-wishlist-grid></div>

        <div class="empty-state" data-wish-empty hidden>
          <h3>Nothing saved yet.</h3>
          <p>Tap the heart on any piece and it will wait here for you.</p>
          <a class="btn btn-ghost btn-small" href="collection.jsp">Browse the collection</a>
        </div>
      </div>
    </section>
  </main>

  <div class="wish-confirm-backdrop" data-wish-modal hidden role="dialog" aria-modal="true" aria-labelledby="wish-confirm-title">
    <div class="wish-confirm-card">
      <h3 id="wish-confirm-title" data-wish-modal-title>Remove from wishlist?</h3>
      <p data-wish-modal-desc>Are you sure you want to remove this piece?</p>
      <div class="wish-confirm-actions">
        <button class="btn btn-ghost btn-small" type="button" data-wish-cancel>Keep it</button>
        <button class="btn btn-primary btn-small" type="button" data-wish-confirm>Remove</button>
      </div>
    </div>
  </div>

  <div data-site-footer></div>

  <script src="assets/js/wishlist.js" defer></script>
</body>
</html>
