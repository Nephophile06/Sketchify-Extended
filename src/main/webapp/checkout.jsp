<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Checkout — Sketchify</title>
  <meta name="description"
    content="Complete delivery details and payment method for your Sketchify stationery and art supply order.">
  <link rel="icon" type="image/png" href="assets/img/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;0,700;1,400;1,600&amp;family=Source+Sans+3:ital,wght@0,300..700;1,300..600&amp;family=Style+Script&amp;display=swap"
    rel="stylesheet">
  <link rel="stylesheet" href="assets/css/main.css">
  <script src="assets/js/site.js" defer></script>
  <link rel="stylesheet" href="assets/css/checkout.css">
</head>

<body data-page="checkout">
  <div data-site-header></div>

  <main id="main" class="ck-main">
    <div class="wrap">
      <header class="ck-head">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="index.jsp">Home</a>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <use href="#i-chevron-right"></use>
          </svg>
          <a href="cart.jsp">Shopping bag</a>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <use href="#i-chevron-right"></use>
          </svg>
          <span>Checkout</span>
        </nav>

        <div class="ck-head-row">
          <div>
            <span class="ck-script">ready for dispatch</span>
            <h1>Complete your studio <em>order.</em></h1>
          </div>

          <div class="ck-steps" aria-label="Order steps">
            <a class="ck-step is-done" href="cart.jsp">01 Shopping bag</a>
            <svg class="ck-step-sep" viewBox="0 0 24 24" aria-hidden="true">
              <use href="#i-chevron-right"></use>
            </svg>
            <span class="ck-step is-active" data-step-2>02 Dispatch &amp; payment</span>
            <svg class="ck-step-sep" viewBox="0 0 24 24" aria-hidden="true">
              <use href="#i-chevron-right"></use>
            </svg>
            <span class="ck-step" data-step-3>03 Confirmed</span>
          </div>
        </div>
      </header>

      <section class="ck-notice-card ck-empty-card" data-ck-empty hidden aria-label="Empty shopping bag">
        <div class="ck-badge-disc" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <use href="#i-bag"></use>
          </svg>
        </div>
        <h2>Nothing waiting to check out.</h2>
        <p class="ck-notice-lead">Your shopping bag is currently empty. Add pieces from the collection before completing
          delivery details.</p>
        <div class="ck-empty-actions">
          <a class="btn btn-primary" href="collection.jsp">
            Explore collection
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <use href="#i-arrow"></use>
            </svg>
          </a>
          <a class="btn btn-ghost" href="cart.jsp">Back to bag</a>
        </div>
      </section>

      <div class="ck-layout" data-ck-workspace hidden>
        <form id="checkout-form" class="ck-form-col" data-checkout-form novalidate>
          <div class="ck-error-banner" data-ck-error hidden role="alert"></div>

          <section class="ck-card" aria-labelledby="ck-sec-1">
            <div class="ck-sec-title">
              <span class="ck-num">01</span>
              <h2 id="ck-sec-1">Recipient details</h2>
            </div>

            <div class="ck-fields">
              <div class="ck-field">
                <label for="ck-name">Full name <span class="ck-req">*</span></label>
                <input id="ck-name" name="name" type="text" autocomplete="name" placeholder="Anika Rahman" required>
              </div>
              <div class="ck-field">
                <label for="ck-phone">Mobile number <span class="ck-req">*</span></label>
                <input id="ck-phone" name="phone" type="tel" autocomplete="tel" placeholder="017XX-XXXXXX" required>
              </div>
              <div class="ck-field ck-field--full">
                <label for="ck-email">Email for studio updates</label>
                <input id="ck-email" name="email" type="email" autocomplete="email"
                  placeholder="you@example.com (optional)">
              </div>
            </div>
          </section>

          <section class="ck-card" aria-labelledby="ck-sec-2">
            <div class="ck-sec-title">
              <span class="ck-num">02</span>
              <h2 id="ck-sec-2">Delivery zone &amp; address</h2>
            </div>

            <div class="ck-choice-grid" role="radiogroup" aria-label="Delivery zone">
              <label class="ck-choice is-selected" data-zone-card>
                <input type="radio" name="zone" value="dhaka" checked>
                <span class="ck-choice-top">
                  <span class="ck-choice-title">Inside Dhaka</span>
                  <span class="ck-choice-fee" data-zone-fee="80">Tk. 80</span>
                </span>
                <span class="ck-choice-sub">Hand-wrapped studio dispatch &middot; 1&ndash;2 working days</span>
              </label>

              <label class="ck-choice" data-zone-card>
                <input type="radio" name="zone" value="outside">
                <span class="ck-choice-top">
                  <span class="ck-choice-title">Outside Dhaka</span>
                  <span class="ck-choice-fee" data-zone-fee="130">Tk. 130</span>
                </span>
                <span class="ck-choice-sub">Courier parcel anywhere in Bangladesh &middot; 3&ndash;5 days</span>
              </label>
            </div>

            <div class="ck-fields">
              <div class="ck-field ck-field--full">
                <label for="ck-street">House, road &amp; flat <span class="ck-req">*</span></label>
                <input id="ck-street" name="street" type="text" autocomplete="street-address"
                  placeholder="House 14, Road 6, Block C" required>
              </div>
              <div class="ck-field">
                <label for="ck-area">Area / City <span class="ck-req">*</span></label>
                <input id="ck-area" name="area" type="text" placeholder="Dhanmondi, Dhaka" required>
              </div>
              <div class="ck-field">
                <label for="ck-postcode">Postal code</label>
                <input id="ck-postcode" name="postcode" type="text" autocomplete="postal-code" placeholder="1209">
              </div>
            </div>

            <div class="ck-parcel-wrap">
              <p class="ck-parcel-q">Is this a personal parcel or a gift for someone?</p>
              <div class="ck-choice-grid" role="radiogroup" aria-label="Parcel type">
                <label class="ck-choice is-selected" data-parcel-card>
                  <input type="radio" name="parcelType" value="personal" checked>
                  <span class="ck-choice-top">
                    <span class="ck-choice-title">Personal parcel</span>
                  </span>
                  <span class="ck-choice-sub">Neatly packed for your own desk &amp; everyday use.</span>
                </label>

                <label class="ck-choice" data-parcel-card>
                  <input type="radio" name="parcelType" value="gift">
                  <span class="ck-choice-top">
                    <span class="ck-choice-title">Gift for someone</span>
                  </span>
                  <span class="ck-choice-sub">Wrapped with ribbon, keepsake card &amp; price hidden.</span>
                </label>
              </div>

              <!-- Personal parcel requirements -->
              <div class="ck-pay-extra" data-parcel-personal>
                <p><strong>Any normal delivery requirements?</strong> Tap quick requests or leave a short note below.
                </p>
                <div class="ck-chip-row" role="group" aria-label="Personal delivery preferences">
                  <label class="ck-chip-opt" data-chip-opt><input type="checkbox" name="personalReq"
                      value="Call before arriving">Call before arriving</label>
                  <label class="ck-chip-opt" data-chip-opt><input type="checkbox" name="personalReq"
                      value="Leave with reception / guard">Leave with reception / guard</label>
                  <label class="ck-chip-opt" data-chip-opt><input type="checkbox" name="personalReq"
                      value="Deliver after 5 PM">Deliver after 5 PM</label>
                  <label class="ck-chip-opt" data-chip-opt><input type="checkbox" name="personalReq"
                      value="Extra protective wrap">Extra protective wrap</label>
                </div>
                <div class="ck-field">
                  <label for="ck-note">Delivery instructions (optional)</label>
                  <textarea id="ck-note" name="note"
                    placeholder="Gate instructions, landmark nearby, or preferred delivery hours..."></textarea>
                </div>
              </div>

              <!-- Gift wrapping & note suggestions -->
              <div class="ck-pay-extra" data-parcel-gift hidden>
                <p><strong>Gift wrapping suggestions:</strong> Pick a wrapping touch and share a message for the
                  keepsake card.</p>
                <div class="ck-chip-row" role="radiogroup" aria-label="Gift wrapping style">
                  <label class="ck-chip-opt is-selected" data-chip-opt><input type="radio" name="giftWrap"
                      value="Dusty Rose Ribbon" checked>Dusty Rose Ribbon</label>
                  <label class="ck-chip-opt" data-chip-opt><input type="radio" name="giftWrap"
                      value="Kraft Paper & Twine">Kraft Paper &amp; Twine</label>
                  <label class="ck-chip-opt" data-chip-opt><input type="radio" name="giftWrap"
                      value="Dried Flower Sprig">Dried Flower Sprig</label>
                  <label class="ck-chip-opt" data-chip-opt><input type="radio" name="giftWrap"
                      value="Cream Wax Seal">Cream Wax Seal</label>
                </div>

                <label class="ck-gift-check">
                  <input type="checkbox" name="hidePrice" checked>
                  Hide prices on the printed packing slip
                </label>

                <div class="ck-fields">
                  <div class="ck-field">
                    <label for="ck-gift-to">Recipient's name on card</label>
                    <input id="ck-gift-to" name="giftTo" type="text" placeholder="e.g. For Farhana">
                  </div>
                  <div class="ck-field">
                    <label for="ck-gift-occasion">Occasion (optional)</label>
                    <input id="ck-gift-occasion" name="giftOccasion" type="text"
                      placeholder="Birthday, Thank you, Just because...">
                  </div>
                  <div class="ck-field ck-field--full">
                    <label for="ck-gift-note">Gift card message &amp; wrapping preferences</label>
                    <textarea id="ck-gift-note" name="giftNote"
                      placeholder="Write the note you'd like hand-written on the card, or mention colour/wrapping suggestions..."></textarea>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section class="ck-card" aria-labelledby="ck-sec-3">
            <div class="ck-sec-title">
              <span class="ck-num">03</span>
              <h2 id="ck-sec-3">Payment method</h2>
            </div>

            <div class="ck-choice-grid ck-choice-grid--three" role="radiogroup" aria-label="Payment method">
              <label class="ck-choice is-selected" data-pay-card>
                <input type="radio" name="payment" value="Cash on Delivery" checked>
                <span class="ck-choice-top">
                  <span class="ck-choice-title">Cash on Delivery</span>
                </span>
                <span class="ck-choice-sub">Pay when your parcel arrives at your door.</span>
              </label>

              <label class="ck-choice" data-pay-card>
                <input type="radio" name="payment" value="bKash / Nagad">
                <span class="ck-choice-top">
                  <span class="ck-choice-title">bKash / Nagad</span>
                </span>
                <span class="ck-choice-sub">Quick mobile wallet transfer on confirmation.</span>
              </label>

              <label class="ck-choice" data-pay-card>
                <input type="radio" name="payment" value="Card">
                <span class="ck-choice-top">
                  <span class="ck-choice-title">Card</span>
                </span>
                <span class="ck-choice-sub">Visa or Mastercard via secure gateway.</span>
              </label>
            </div>

            <div class="ck-pay-extra" data-pay-wallet hidden>
              <p><strong>Mobile wallet note:</strong> Our studio team will share the merchant number once your parcel is
                packed.</p>
              <div class="ck-field">
                <label for="ck-wallet-no">Sender mobile number (optional)</label>
                <input id="ck-wallet-no" name="wallet" type="tel" placeholder="017XX-XXXXXX">
              </div>
            </div>

            <div class="ck-pay-extra" data-pay-card-note hidden>
              <p>Live card authorisation connects in the Java backend release. Placing this prototype order confirms
                your parcel locally without charging a card.</p>
            </div>
          </section>
        </form>

        <aside class="ck-summary" aria-label="Order summary">
          <div class="ck-summary-head">
            <h2>In your parcel</h2>
            <a class="ck-edit-link" href="cart.jsp">Edit bag</a>
          </div>

          <div class="ck-items" data-ck-items></div>

          <div class="ck-promo" data-ck-promo>
            <div class="ck-promo-form-row">
              <input type="text" class="ck-promo-input" data-ck-promo-input maxlength="40"
                placeholder="Promo code (e.g. WELCOME10)" aria-label="Promo code">
              <button type="button" class="ck-promo-btn" data-ck-promo-apply>Apply</button>
            </div>
            <div class="ck-promo-chips" data-ck-promo-chips hidden aria-label="Available studio offers"></div>
            <div class="ck-promo-applied" data-ck-promo-applied hidden>
              <div>
                <strong data-ck-promo-code>WELCOME10</strong>
                <span data-ck-promo-desc>10% off</span>
              </div>
              <button type="button" class="ck-promo-remove" data-ck-promo-remove>Remove</button>
            </div>
            <p class="ck-promo-msg" data-ck-promo-msg hidden role="status"></p>
          </div>

          <div class="ck-breakdown">
            <div class="ck-b-row">
              <span>Pieces (<span data-ck-count>0</span>)</span>
              <strong data-ck-sub>Tk. 0</strong>
            </div>
            <div class="ck-b-row">
              <span>Delivery</span>
              <strong data-ck-deliv>Tk. 80</strong>
            </div>
            <div class="ck-b-row ck-b-row--discount" data-ck-discount-row hidden>
              <span>Promo (<span data-ck-discount-code></span>)</span>
              <strong data-ck-discount>&minus; Tk. 0</strong>
            </div>
          </div>

          <div class="ck-total-row">
            <span>Order total</span>
            <span class="ck-total-num" data-ck-total>Tk. 0</span>
          </div>

          <button class="btn btn-primary ck-submit" type="submit" form="checkout-form">
            Place studio order &middot; <span data-ck-btn-total>Tk. 0</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <use href="#i-arrow"></use>
            </svg>
          </button>

          <a class="ck-back-link" href="cart.jsp">
            <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
              <use href="#i-chevron-left"></use>
            </svg>
            Return to shopping bag
          </a>
        </aside>
      </div>

      <section class="ck-notice-card" data-ck-receipt hidden aria-label="Order confirmed">
        <div class="ck-badge-disc" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <use href="#i-check"></use>
          </svg>
        </div>
        <span class="ck-script">thank you for making with us</span>
        <h2>Your parcel slip is logged.</h2>
        <p class="ck-notice-lead">Your order has been logged with the Sketchify Dhaka dispatch desk and your bag is
          cleared for your next session.</p>

        <dl class="ck-receipt-meta" data-receipt-meta></dl>
        <div class="ck-receipt-items" data-receipt-items></div>
        <div class="ck-total-row" style="padding: 8px 0 0;">
          <span>Total paid / due</span>
          <span class="ck-total-num" data-receipt-total>Tk. 0</span>
        </div>

        <div class="ck-receipt-actions">
          <a class="btn btn-primary" href="collection.jsp">
            Browse collection
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <use href="#i-arrow"></use>
            </svg>
          </a>
          <a class="btn btn-ghost" href="index.jsp">Back to home</a>
        </div>
      </section>
    </div>
  </main>

  <div data-site-footer></div>

  <script src="assets/js/checkout.js" defer></script>
</body>

</html>