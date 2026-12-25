<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Shopping bag — Sketchify</title>
  <meta name="description"
    content="Review the stationery and art supplies in your Sketchify shopping bag, adjust quantities, and proceed to checkout.">
  <link rel="icon" type="image/png" href="assets/img/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;0,700;1,400;1,600&amp;family=Source+Sans+3:ital,wght@0,300..700;1,300..600&amp;family=Style+Script&amp;display=swap"
    rel="stylesheet">
  <link rel="stylesheet" href="assets/css/main.css">
  <script src="assets/js/site.js" defer></script>
  <link rel="stylesheet" href="assets/css/cart.css">
</head>

<body data-page="cart">
  <div data-site-header></div>

  <main id="main" class="cart-main">
    <div class="wrap">
      <header class="cart-masthead">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="index.jsp">Home</a>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <use href="#i-chevron-right"></use>
          </svg>
          <span>Shopping bag</span>
        </nav>

        <div class="cart-masthead-top">
          <div>
            <span class="cart-script">gathered for your desk</span>
            <div class="cart-title-row">
              <h1>Your studio <em>bag</em></h1>
              <span class="cart-count-pill" data-cart-pill hidden>0 pieces</span>
            </div>
          </div>

          <button class="cart-clear-btn" type="button" data-cart-clear hidden>Clear bag</button>
        </div>
      </header>

      <div class="cart-layout" data-cart-layout hidden>
        <section class="cart-ledger" aria-label="Selected items">
          <div class="cart-ledger-head" aria-hidden="true">
            <span>Item</span>
            <span>Quantity</span>
            <span>Total</span>
          </div>
          <div data-cart-list></div>
        </section>

        <aside class="cart-summary-col" aria-label="Order summary">
          <div class="cart-summary-stack">
            <div class="cart-summary">
              <span class="cart-summary-script">parcel slip</span>
              <h2>Order summary</h2>

              <div class="cart-summary-rows">
                <div class="cart-sum-row">
                  <span>Items</span>
                  <strong data-sum-count>0</strong>
                </div>
                <div class="cart-sum-row">
                  <span>Subtotal</span>
                  <strong data-sum-subtotal>Tk. 0</strong>
                </div>
                <div class="cart-sum-row">
                  <span>Delivery</span>
                  <strong data-sum-delivery>Tk. 80</strong>
                </div>
              </div>

              <div class="cart-total-row">
                <span class="cart-total-label">Total</span>
                <span class="cart-total-val" data-sum-total>Tk. 0</span>
              </div>

              <a class="btn btn-primary cart-proceed" href="checkout.jsp">
                Proceed to checkout
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-arrow"></use>
                </svg>
              </a>

              <a class="cart-continue" href="collection.jsp">
                <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-chevron-left"></use>
                </svg>
                Continue browsing
              </a>

              <p class="cart-note">Choose your delivery zone and payment method at checkout.</p>
            </div>

            <div class="cart-delivery" data-cart-delivery hidden>
              <p class="cart-delivery-copy" data-delivery-copy>Checking delivery threshold...</p>
              <div class="cart-delivery-track" aria-hidden="true">
                <span class="cart-delivery-fill" data-delivery-fill></span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <section class="cart-empty" data-cart-empty hidden aria-label="Empty shopping bag">
        <div class="cart-empty-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <use href="#i-bag"></use>
          </svg>
        </div>
        <h2>Your bag is quietly empty.</h2>
        <p>Tap Add on any sketchbook, brush, pen, or studio kit to gather the pieces you plan to pick up.</p>
        <div class="cart-empty-actions">
          <a class="btn btn-primary" href="collection.jsp">
            Explore collection
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <use href="#i-arrow"></use>
            </svg>
          </a>
          <a class="btn btn-ghost" href="starter.jsp">Open Start here</a>
        </div>
      </section>
    </div>
  </main>

  <div class="cart-modal-backdrop" data-cart-modal hidden role="dialog" aria-modal="true"
    aria-labelledby="cart-modal-title">
    <div class="cart-modal-card">
      <h3 id="cart-modal-title">Clear your shopping bag?</h3>
      <p data-cart-modal-desc>All selected pieces will be removed from your bag.</p>
      <div class="cart-modal-actions">
        <button class="btn btn-ghost" type="button" data-cart-modal-cancel>Keep bag</button>
        <button class="btn btn-primary" type="button" data-cart-modal-confirm>Clear all</button>
      </div>
    </div>
  </div>

  <div data-site-footer></div>

  <script src="assets/js/cart.js" defer></script>
</body>

</html>