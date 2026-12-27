<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Profile — Sketchify</title>
  <meta name="description" content="Your personal Sketchify studio passport: edit details, track orders, manage delivery addresses, and tailor art supply preferences.">
  <link rel="icon" type="image/png" href="assets/img/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;0,700;1,400;1,600&amp;family=Source+Sans+3:ital,wght@0,300..700;1,300..600&amp;family=Style+Script&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/main.css">
  <script src="assets/js/site.js" defer></script>
  <link rel="stylesheet" href="assets/css/profile.css">
</head>
<body data-page="profile">
  <div data-site-header></div>

  <main id="main" class="pf-main" data-pf-mood="sage">
    <div class="wrap">
      <section class="pf-banner" data-pf-banner aria-label="Studio desk header">
        <div class="pf-banner-left">
          <nav class="crumbs" aria-label="Breadcrumb">
            <a href="index.jsp">Home</a>
            <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron-right"></use></svg>
            <span>My profile</span>
          </nav>

          <span class="pf-script">your quiet corner</span>
          <h1>Hello, <em data-pf-greeting-name>Anika</em>.</h1>
          <p class="pf-banner-lead">Keep your details up to date, follow live parcels from wrapping to door, and shape your medium, paper weight, and budget preferences in one calm desk passport.</p>

          <div class="pf-mood-bar" role="group" aria-label="Choose desk canvas mood">
            <span class="pf-mood-label">Desk mood</span>
            <button class="pf-mood-btn" type="button" data-mood-pick="sage" aria-pressed="true">
              <span class="pf-mood-dot" style="background: #577667;"></span>Matcha Cream
            </button>
            <button class="pf-mood-btn" type="button" data-mood-pick="oat" aria-pressed="false">
              <span class="pf-mood-dot" style="background: #a9744f;"></span>Warm Latte
            </button>
            <button class="pf-mood-btn" type="button" data-mood-pick="rose" aria-pressed="false">
              <span class="pf-mood-dot" style="background: #b4646e;"></span>Blush Velvet
            </button>
            <button class="pf-mood-btn" type="button" data-mood-pick="linen" aria-pressed="false">
              <span class="pf-mood-dot" style="background: #75526d;"></span>Plum Dusk
            </button>
          </div>
        </div>

        <div class="pf-vignette" data-pf-vignette aria-label="Studio desk highlights">
          <div class="pf-fan-stage">
            <button class="pf-v-frame" type="button" data-v-frame="0" data-slot="left" style="--fan-delay: 80ms;" aria-label="Spotlight mauve quilted ruffle pouch set">
              <img src="assets/img/products/mauve-ruffle-pouch-set.jpg" width="736" height="981" loading="eager" alt="Dusty mauve quilted ruffle zip pouch paired with a matching satin scrunchie">
            </button>
            <button class="pf-v-frame" type="button" data-v-frame="1" data-slot="center" style="--fan-delay: 170ms;" aria-label="Spotlight gingham pressed-flower wall frame">
              <img src="assets/img/products/gingham-botanical-photo-frame.jpg" width="736" height="920" loading="eager" alt="Red gingham wooden frame displaying a pressed-flower botanical artwork">
            </button>
            <button class="pf-v-frame" type="button" data-v-frame="2" data-slot="right" style="--fan-delay: 260ms;" aria-label="Spotlight dried wildflower glass bottle">
              <img src="assets/img/products/dried-flower-bottle.jpg" width="736" height="1104" loading="eager" alt="Corked glass bottle holding dried wildflowers">
            </button>
          </div>
          <div class="pf-fan-dots" role="group" aria-label="Switch featured photo">
            <button class="pf-fan-dot" type="button" data-fan-dot="0" aria-pressed="false" aria-label="Show photo 1"></button>
            <button class="pf-fan-dot" type="button" data-fan-dot="1" aria-pressed="true" aria-label="Show photo 2"></button>
            <button class="pf-fan-dot" type="button" data-fan-dot="2" aria-pressed="false" aria-label="Show photo 3"></button>
          </div>
        </div>
      </section>

      <div class="pf-grid">
        <aside class="pf-rail-col" aria-label="Studio passport">
          <div class="pf-passport">
            <div class="pf-passport-cover">
              <div class="pf-avatar-box" data-pf-avatar-preview>A</div>
              <h2 class="pf-id-name" data-pf-card-name>Anika Rahman</h2>
              <p class="pf-id-handle" data-pf-card-handle>@anika.sketches</p>
              <span class="pf-id-badge" data-pf-card-level>Beginner Studio</span>
            </div>

            <div class="pf-stats">
              <button class="pf-stat" type="button" data-stat-jump="orders">
                <strong data-stat-orders>2</strong>
                <span>Orders</span>
              </button>
              <a class="pf-stat" href="wishlist.jsp">
                <strong data-stat-wish>0</strong>
                <span>Saved</span>
              </a>
              <a class="pf-stat" href="cart.jsp">
                <strong data-stat-bag>0</strong>
                <span>In bag</span>
              </a>
            </div>

            <div class="pf-readiness">
              <div class="pf-ready-head">
                <span class="pf-ready-label">Profile readiness</span>
                <strong class="pf-ready-pct" data-pf-pct>100%</strong>
              </div>
              <div class="pf-ready-track" aria-hidden="true">
                <span class="pf-ready-bar" data-pf-ready-bar style="width: 100%;"></span>
              </div>
              <div class="pf-ready-checks">
                <button class="pf-ready-chip is-done" type="button" data-stat-jump="personal" data-ready-check="details">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-check"></use></svg>
                  Details
                </button>
                <button class="pf-ready-chip is-done" type="button" data-stat-jump="personal" data-ready-check="address">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-check"></use></svg>
                  Address
                </button>
                <button class="pf-ready-chip is-done" type="button" data-stat-jump="prefs" data-ready-check="prefs">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-check"></use></svg>
                  Prefs
                </button>
              </div>
            </div>

            <nav class="pf-nav" role="tablist" aria-label="Profile sections">
              <button class="pf-tab-btn" type="button" role="tab" id="tab-pf-personal" data-pf-tab="personal" aria-selected="true" aria-controls="panel-personal">
                <span class="pf-tab-num">01</span>
                <span class="pf-tab-label">Personal &amp; bio</span>
                <svg class="pf-tab-arrow" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron-right"></use></svg>
              </button>
              <button class="pf-tab-btn" type="button" role="tab" id="tab-pf-orders" data-pf-tab="orders" aria-selected="false" aria-controls="panel-orders">
                <span class="pf-tab-num">02</span>
                <span class="pf-tab-label">Order tracking</span>
                <svg class="pf-tab-arrow" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron-right"></use></svg>
              </button>
              <button class="pf-tab-btn" type="button" role="tab" id="tab-pf-prefs" data-pf-tab="prefs" aria-selected="false" aria-controls="panel-prefs">
                <span class="pf-tab-num">03</span>
                <span class="pf-tab-label">Preferences &amp; needs</span>
                <svg class="pf-tab-arrow" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron-right"></use></svg>
              </button>
              <button class="pf-tab-btn" type="button" role="tab" id="tab-pf-saved" data-pf-tab="saved" aria-selected="false" aria-controls="panel-saved">
                <span class="pf-tab-num">04</span>
                <span class="pf-tab-label">Studio support</span>
                <svg class="pf-tab-arrow" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron-right"></use></svg>
              </button>
            </nav>

            <div class="pf-passport-foot">
              <div class="pf-acct-top">
                <span class="pf-acct-status"><i class="pf-acct-dot" aria-hidden="true"></i>Signed in</span>
                <span class="pf-acct-email" data-pf-foot-email>anika@sketchify.local</span>
              </div>
              <div class="pf-acct-actions">
                <a class="pf-acct-btn pf-acct-btn--primary" href="login.jsp">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-user"></use></svg>
                  Switch
                </a>
                <button class="pf-acct-btn" type="button" data-pf-signout>Sign out</button>
              </div>
            </div>
          </div>
        </aside>

        <div class="pf-stage">
          <!-- TAB 01: PERSONAL & BIO -->
          <section class="pf-panel" id="panel-personal" data-pf-panel="personal" role="tabpanel" aria-labelledby="tab-pf-personal">
            <div class="pf-card">
              <div class="pf-card-head">
                <div>
                  <h2>Personal information</h2>
                  <p class="pf-card-sub">Keep your contact details current so checkout fills itself in next time.</p>
                </div>
                <button class="pf-btn-soft" type="button" data-pf-edit-toggle>Edit details</button>
              </div>

              <dl class="pf-info-grid" data-pf-read-view>
                <div class="pf-info-item">
                  <dt>Full name</dt>
                  <dd data-view="name">Anika Rahman</dd>
                </div>
                <div class="pf-info-item">
                  <dt>Studio handle</dt>
                  <dd data-view="handle">@anika.sketches</dd>
                </div>
                <div class="pf-info-item pf-info-item--third">
                  <dt>Email address</dt>
                  <dd data-view="email">anika@sketchify.local</dd>
                </div>
                <div class="pf-info-item pf-info-item--third">
                  <dt>Mobile number</dt>
                  <dd data-view="phone">01711-000001</dd>
                </div>
                <div class="pf-info-item pf-info-item--third">
                  <dt>Date of birth</dt>
                  <dd data-view="bday">14 Nov 2001</dd>
                </div>
                <div class="pf-info-item pf-info-item--full">
                  <dt>Favourite creative ritual</dt>
                  <dd data-view="ritual">Late afternoon graphite thumbnails beside a warm cup of tea.</dd>
                </div>
                <div class="pf-info-item pf-info-item--full">
                  <dt>Studio bio</dt>
                  <dd data-view="bio">Learning botanical ink sketching and soft gouache layering one small notebook at a time.</dd>
                </div>
              </dl>

              <form data-pf-edit-form hidden novalidate>
                <div class="pf-form-grid">
                  <div class="pf-field">
                    <label for="pf-in-name">Full name</label>
                    <input id="pf-in-name" name="name" type="text" required>
                  </div>
                  <div class="pf-field">
                    <label for="pf-in-handle">Studio handle</label>
                    <input id="pf-in-handle" name="handle" type="text" placeholder="@yourhandle">
                  </div>
                  <div class="pf-field pf-field--third">
                    <label for="pf-in-email">Email address</label>
                    <input id="pf-in-email" name="email" type="email" required>
                  </div>
                  <div class="pf-field pf-field--third">
                    <label for="pf-in-phone">Mobile number</label>
                    <input id="pf-in-phone" name="phone" type="tel">
                  </div>
                  <div class="pf-field pf-field--third">
                    <label for="pf-in-bday">Date of birth</label>
                    <input id="pf-in-bday" name="bday" type="date">
                  </div>
                  <div class="pf-field pf-field--full">
                    <label for="pf-in-ritual">Favourite creative ritual</label>
                    <input id="pf-in-ritual" name="ritual" type="text" maxlength="120">
                    <span class="pf-char-count" data-char-count="pf-in-ritual">0 / 120</span>
                  </div>
                  <div class="pf-field pf-field--full">
                    <label for="pf-in-bio">Studio bio</label>
                    <textarea id="pf-in-bio" name="bio" maxlength="240"></textarea>
                    <span class="pf-char-count" data-char-count="pf-in-bio">0 / 240</span>
                  </div>
                </div>
                <div class="pf-form-actions">
                  <button class="pf-btn-accent" type="submit">Save changes</button>
                  <button class="pf-btn-soft" type="button" data-pf-edit-cancel>Cancel</button>
                </div>
              </form>
            </div>

            <div class="pf-card">
              <div class="pf-card-head">
                <div>
                  <h2>Password &amp; security</h2>
                  <p class="pf-card-sub">Update your password cleanly when connected to your studio account.</p>
                </div>
                <button class="pf-btn-soft" type="button" data-pf-pw-toggle>Change password</button>
              </div>

              <form data-pf-pw-form hidden novalidate>
                <div class="pf-form-grid">
                  <div class="pf-field pf-field--full">
                    <label for="pf-pw-cur">Current password</label>
                    <div class="password-wrap">
                      <input id="pf-pw-cur" name="current" type="password" required minlength="6" placeholder="Current password">
                      <button class="password-toggle" type="button" data-pw-eye="pf-pw-cur" aria-label="Show password">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-eye"></use></svg>
                      </button>
                    </div>
                  </div>
                  <div class="pf-field">
                    <label for="pf-pw-new">New password</label>
                    <div class="password-wrap">
                      <input id="pf-pw-new" name="next" type="password" required minlength="8" placeholder="At least 8 characters">
                      <button class="password-toggle" type="button" data-pw-eye="pf-pw-new" aria-label="Show password">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-eye"></use></svg>
                      </button>
                    </div>
                  </div>
                  <div class="pf-field">
                    <label for="pf-pw-conf">Confirm new password</label>
                    <div class="password-wrap">
                      <input id="pf-pw-conf" name="confirm" type="password" required minlength="8" placeholder="Repeat password">
                      <button class="password-toggle" type="button" data-pw-eye="pf-pw-conf" aria-label="Show password">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-eye"></use></svg>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="pf-form-actions">
                  <button class="pf-btn-accent" type="submit">Update password</button>
                </div>
              </form>
            </div>

            <div class="pf-card">
              <div class="pf-card-head">
                <div>
                  <h2>Saved delivery addresses</h2>
                  <p class="pf-card-sub">Your default address auto-fills cleanly on checkout.</p>
                </div>
                <button class="pf-btn-soft" type="button" data-addr-toggle>+ Add address</button>
              </div>

              <div class="pf-addr-grid" data-pf-addr-list></div>

              <form data-pf-addr-form hidden novalidate style="padding-top: 16px; border-top: 1px dashed var(--line);">
                <div class="pf-form-grid">
                  <div class="pf-field">
                    <label for="addr-label">Label</label>
                    <input id="addr-label" name="label" type="text" placeholder="Home / Studio Desk" required>
                  </div>
                  <div class="pf-field">
                    <label for="addr-zone">Delivery zone</label>
                    <select id="addr-zone" name="zone">
                      <option value="dhaka">Inside Dhaka (Tk. 80)</option>
                      <option value="outside">Outside Dhaka (Tk. 130)</option>
                    </select>
                  </div>
                  <div class="pf-field pf-field--full">
                    <label for="addr-street">House, road &amp; flat</label>
                    <input id="addr-street" name="street" type="text" placeholder="House 14, Road 6, Block C" required>
                  </div>
                  <div class="pf-field">
                    <label for="addr-area">Area / City</label>
                    <input id="addr-area" name="area" type="text" placeholder="Dhanmondi, Dhaka" required>
                  </div>
                  <div class="pf-field">
                    <label for="addr-post">Postal code</label>
                    <input id="addr-post" name="postcode" type="text" placeholder="1209">
                  </div>
                </div>
                <div class="pf-form-actions">
                  <button class="pf-btn-accent" type="submit">Save address</button>
                  <button class="pf-btn-soft" type="button" data-addr-cancel>Cancel</button>
                </div>
              </form>
            </div>
          </section>

          <!-- TAB 02: ORDER TRACKING -->
          <section class="pf-panel" id="panel-orders" data-pf-panel="orders" role="tabpanel" aria-labelledby="tab-pf-orders" hidden>
            <div class="pf-card">
              <div class="pf-card-head">
                <div>
                  <h2>Order tracking &amp; history</h2>
                  <p class="pf-card-sub">Orders placed on checkout appear here live alongside parcel stages and 1-click reorder.</p>
                </div>
                <a class="pf-btn-soft" href="collection.jsp">Shop more</a>
              </div>

              <div class="pf-order-controls">
                <div class="pf-order-search">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg>
                  <input type="search" data-order-query placeholder="Search SK-2026-... or item">
                </div>
                <div class="pf-filter-pills" role="group" aria-label="Filter orders by status">
                  <button class="pf-f-btn" type="button" data-order-filter="ALL" aria-pressed="true">All</button>
                  <button class="pf-f-btn" type="button" data-order-filter="PROCESSING" aria-pressed="false">Processing</button>
                  <button class="pf-f-btn" type="button" data-order-filter="ON_THE_WAY" aria-pressed="false">On the way</button>
                  <button class="pf-f-btn" type="button" data-order-filter="DELIVERED" aria-pressed="false">Delivered</button>
                </div>
              </div>

              <div class="pf-orders-list" data-pf-orders-list></div>
            </div>
          </section>

          <!-- TAB 03: PREFERENCES & NEEDS -->
          <section class="pf-panel" id="panel-prefs" data-pf-panel="prefs" role="tabpanel" aria-labelledby="tab-pf-prefs" hidden>
            <div class="pf-card">
              <div class="pf-card-head">
                <div>
                  <h2>Creative preferences &amp; needs</h2>
                  <p class="pf-card-sub">Tell Sketchify what you love making so the catalogue filters and starter kits match your desk.</p>
                </div>
                <button class="pf-btn-accent" type="button" data-pf-save-prefs>Save preferences</button>
              </div>

              <!-- Q1: Mediums -->
              <div class="pf-q-group">
                <h3 class="pf-q-title">01. Which mediums feel most like yours?</h3>
                <p class="pf-q-hint">Select all that belong on your table right now.</p>
                <div class="pf-opt-grid" data-pref-group="mediums">
                  <label class="pf-opt-card">
                    <input type="checkbox" name="mediums" value="sketching">
                    <span class="pf-opt-title">Graphite &amp; Sketching</span>
                    <span class="pf-opt-desc">Graded pencils, charcoal, erasers</span>
                  </label>
                  <label class="pf-opt-card">
                    <input type="checkbox" name="mediums" value="painting">
                    <span class="pf-opt-title">Watercolour &amp; Gouache</span>
                    <span class="pf-opt-desc">Pans, acrylic jars, soft brushes</span>
                  </label>
                  <label class="pf-opt-card">
                    <input type="checkbox" name="mediums" value="notebooks">
                    <span class="pf-opt-title">Daily Journaling</span>
                    <span class="pf-opt-desc">Linen journals, grid spreads, memos</span>
                  </label>
                  <label class="pf-opt-card">
                    <input type="checkbox" name="mediums" value="pens">
                    <span class="pf-opt-title">Brush &amp; Ink Lettering</span>
                    <span class="pf-opt-desc">Fineliners, brush markers, gel pens</span>
                  </label>
                  <label class="pf-opt-card">
                    <input type="checkbox" name="mediums" value="craft-tools">
                    <span class="pf-opt-title">Desk Styling &amp; Craft</span>
                    <span class="pf-opt-desc">Organisers, washi, paper knives</span>
                  </label>
                  <label class="pf-opt-card">
                    <input type="checkbox" name="mediums" value="cameras">
                    <span class="pf-opt-title">Cameras &amp; Keepsakes</span>
                    <span class="pf-opt-desc">Instant film, frames, gift plush</span>
                  </label>
                </div>
              </div>

              <!-- Q2: Level -->
              <div class="pf-q-group">
                <h3 class="pf-q-title">02. Where are you in your practice?</h3>
                <p class="pf-q-hint">Choose one so kits and paper weights match your pace.</p>
                <div class="pf-opt-grid pf-opt-grid--four" data-pref-group="level">
                  <label class="pf-opt-card">
                    <input type="radio" name="prefLevel" value="beginner">
                    <span class="pf-opt-title">First-timer</span>
                    <span class="pf-opt-desc">Gentle zero-intimidation tools</span>
                  </label>
                  <label class="pf-opt-card">
                    <input type="radio" name="prefLevel" value="intermediate">
                    <span class="pf-opt-title">Habit builder</span>
                    <span class="pf-opt-desc">Balanced daily notebooks &amp; ink</span>
                  </label>
                  <label class="pf-opt-card">
                    <input type="radio" name="prefLevel" value="advanced">
                    <span class="pf-opt-title">Studio artist</span>
                    <span class="pf-opt-desc">Archival paper &amp; multi-coat colour</span>
                  </label>
                  <label class="pf-opt-card">
                    <input type="radio" name="prefLevel" value="all">
                    <span class="pf-opt-title">Curating gifts</span>
                    <span class="pf-opt-desc">Browsing kits &amp; keepsakes</span>
                  </label>
                </div>
              </div>

              <!-- Q3: Paper Weight -->
              <div class="pf-q-group">
                <h3 class="pf-q-title">03. Paper weight you gravitate toward</h3>
                <p class="pf-q-hint">Tells us whether crisp lines or wet washes come first.</p>
                <div class="pf-opt-grid pf-opt-grid--four" data-pref-group="gsm">
                  <label class="pf-opt-card">
                    <input type="radio" name="prefGsm" value="80-100">
                    <span class="pf-opt-title">80&ndash;100 gsm</span>
                    <span class="pf-opt-desc">Light writing &amp; gel ink</span>
                  </label>
                  <label class="pf-opt-card">
                    <input type="radio" name="prefGsm" value="130-160">
                    <span class="pf-opt-title">130&ndash;160 gsm</span>
                    <span class="pf-opt-desc">Daily sketching &amp; markers</span>
                  </label>
                  <label class="pf-opt-card">
                    <input type="radio" name="prefGsm" value="300">
                    <span class="pf-opt-title">300 gsm heavy</span>
                    <span class="pf-opt-desc">Watercolour &amp; gouache</span>
                  </label>
                  <label class="pf-opt-card">
                    <input type="radio" name="prefGsm" value="unsure">
                    <span class="pf-opt-title">Not sure yet</span>
                    <span class="pf-opt-desc">Suggest balanced picks</span>
                  </label>
                </div>
              </div>

              <!-- Q4: Budget -->
              <div class="pf-q-group">
                <h3 class="pf-q-title">04. Comfortable budget per restock</h3>
                <p class="pf-q-hint">Filters collection picks straight to your comfort range.</p>
                <div class="pf-opt-grid pf-opt-grid--four" data-pref-group="budget">
                  <label class="pf-opt-card">
                    <input type="radio" name="prefBudget" value="under">
                    <span class="pf-opt-title">Under Tk. 500</span>
                    <span class="pf-opt-desc">Pocket writers &amp; pads</span>
                  </label>
                  <label class="pf-opt-card">
                    <input type="radio" name="prefBudget" value="mid">
                    <span class="pf-opt-title">Tk. 500 &ndash; 1,000</span>
                    <span class="pf-opt-desc">Everyday desk staples</span>
                  </label>
                  <label class="pf-opt-card">
                    <input type="radio" name="prefBudget" value="high">
                    <span class="pf-opt-title">Tk. 1,000 &ndash; 2,000</span>
                    <span class="pf-opt-desc">Curated kits &amp; paint sets</span>
                  </label>
                  <label class="pf-opt-card">
                    <input type="radio" name="prefBudget" value="over">
                    <span class="pf-opt-title">Over Tk. 2,000</span>
                    <span class="pf-opt-desc">Full bundles &amp; cameras</span>
                  </label>
                </div>
              </div>

              <!-- Q5: Desk Palette -->
              <div class="pf-q-group">
                <h3 class="pf-q-title">05. Palette you love on your desk</h3>
                <p class="pf-q-hint">Helps match pouches, covers, and desk accessories.</p>
                <div class="pf-opt-grid pf-opt-grid--four" data-pref-group="palette">
                  <label class="pf-opt-card">
                    <input type="radio" name="prefPalette" value="oat">
                    <span class="pf-swatch-dots"><i style="background:#efe6d5"></i><i style="background:#c9b497"></i><i style="background:#7a6049"></i></span>
                    <span class="pf-opt-title">Warm Oat &amp; Linen</span>
                  </label>
                  <label class="pf-opt-card">
                    <input type="radio" name="prefPalette" value="rose">
                    <span class="pf-swatch-dots"><i style="background:#f5e3e0"></i><i style="background:#c77d83"></i><i style="background:#68465f"></i></span>
                    <span class="pf-opt-title">Dusty Rose &amp; Plum</span>
                  </label>
                  <label class="pf-opt-card">
                    <input type="radio" name="prefPalette" value="sage">
                    <span class="pf-swatch-dots"><i style="background:#e4ede6"></i><i style="background:#739484"></i><i style="background:#395248"></i></span>
                    <span class="pf-opt-title">Botanical Sage</span>
                  </label>
                  <label class="pf-opt-card">
                    <input type="radio" name="prefPalette" value="pastel">
                    <span class="pf-swatch-dots"><i style="background:#f4dfe7"></i><i style="background:#dbe7f4"></i><i style="background:#f4ecd8"></i></span>
                    <span class="pf-opt-title">Soft Pastel Mix</span>
                  </label>
                </div>
              </div>

              <!-- Q6: Toggles -->
              <div class="pf-q-group">
                <h3 class="pf-q-title">06. Wrapping &amp; studio care choices</h3>
                <p class="pf-q-hint">Personalise how parcels arrive at your door.</p>
                <div class="pf-toggles">
                  <label class="pf-toggle-row">
                    <span>Hand-wrap parcels with twine &amp; ribbon</span>
                    <span class="switch"><input type="checkbox" data-pref-switch="wrap"><span class="track"></span></span>
                  </label>
                  <label class="pf-toggle-row">
                    <span>Include printed Day-1 paper care card</span>
                    <span class="switch"><input type="checkbox" data-pref-switch="careCard"><span class="track"></span></span>
                  </label>
                  <label class="pf-toggle-row">
                    <span>Notify me when starter kits restock</span>
                    <span class="switch"><input type="checkbox" data-pref-switch="restock"><span class="track"></span></span>
                  </label>
                  <label class="pf-toggle-row">
                    <span>Monthly quiet journal dispatch</span>
                    <span class="switch"><input type="checkbox" data-pref-switch="journalNote"><span class="track"></span></span>
                  </label>
                </div>
              </div>

              <!-- Q7: Custom wish note -->
              <div class="pf-q-group">
                <h3 class="pf-q-title">07. Anything specific you wish Sketchify carried?</h3>
                <p class="pf-q-hint">Tell us a brand, paper size, brush shape, or shade you are hunting for.</p>
                <div class="pf-field">
                  <textarea data-pref-wish-note placeholder="For example: 300 gsm cotton A5 postcard packs, walnut dip-pen holders, or sage brush rolls..."></textarea>
                </div>
              </div>
            </div>

            <div class="pf-match-card">
              <div class="pf-match-copy">
                <h3>Your tailored studio shelf</h3>
                <p data-pf-match-summary>Matched to Graphite &amp; Sketching, First-timer comfort, and Tk. 500 &ndash; 1,000 restock budget.</p>
              </div>
              <div class="pf-match-actions">
                <a class="pf-btn-accent" href="collection.jsp" data-pf-match-link>Open matching picks</a>
                <a class="pf-btn-soft" href="starter.jsp#budgets">Starter guide</a>
              </div>
            </div>
          </section>

          <!-- TAB 04: STUDIO SUPPORT -->
          <section class="pf-panel" id="panel-saved" data-pf-panel="saved" role="tabpanel" aria-labelledby="tab-pf-saved" hidden>
            <div class="pf-card">
              <div class="pf-card-head">
                <div>
                  <h2>Write to the studio team</h2>
                  <p class="pf-card-sub">Ask for paper recommendations, gift wrapping ideas, or help with an order.</p>
                </div>
              </div>

              <form data-pf-note-form novalidate>
                <div class="pf-form-grid">
                  <div class="pf-field">
                    <label for="pf-note-topic">Topic</label>
                    <select id="pf-note-topic" name="topic">
                      <option value="Supply pairing advice">Supply pairing advice</option>
                      <option value="Order support">Order support</option>
                      <option value="Request a stationery item">Request a stationery item</option>
                      <option value="Bulk or gift boxes">Bulk or gift boxes</option>
                    </select>
                  </div>
                  <div class="pf-field">
                    <label for="pf-note-subject">Subject</label>
                    <input id="pf-note-subject" name="subject" type="text" maxlength="160" placeholder="Short summary (optional)">
                  </div>
                  <div class="pf-field pf-field--full">
                    <label for="pf-note-msg">Your message</label>
                    <textarea id="pf-note-msg" name="message" required placeholder="Share what you need help finding or planning..."></textarea>
                  </div>
                </div>
                <div class="pf-form-actions">
                  <button class="pf-btn-accent" type="submit">Send studio note</button>
                </div>
              </form>
            </div>

            <div class="pf-card">
              <div class="pf-card-head">
                <div>
                  <h2>Your studio replies</h2>
                  <p class="pf-card-sub" data-pf-inq-sub>Replies from the Sketchify team appear right here.</p>
                </div>
                <button class="pf-btn-soft" type="button" data-pf-inq-refresh>Refresh</button>
              </div>
              <div class="pf-inq-list" data-pf-inquiries-list></div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </main>

  <div data-site-footer></div>

  <script src="assets/js/profile.js" defer></script>
</body>
</html>
