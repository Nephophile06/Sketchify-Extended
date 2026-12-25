<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sketchify — Stationery &amp; art supplies for the way you make</title>
  <meta name="description"
    content="Sketchify is a considered catalogue of stationery and art supplies, paired with the guidance to use it — starter kits, how-to notes and recommendations for your medium, level and budget.">
  <link rel="icon" type="image/png" href="assets/img/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;0,700;1,400;1,600&amp;family=Source+Sans+3:ital,wght@0,300..700;1,300..600&amp;family=Style+Script&amp;display=swap"
    rel="stylesheet">
  <link rel="stylesheet" href="assets/css/main.css">
  <script src="assets/js/site.js" defer></script>
</head>

<body data-page="home">
  <div data-site-header></div>

  <main id="main">
    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">Stationery &amp; art supplies</p>
          <h1>Tools for the way<br>you <em>make.</em></h1>
          <p class="lede">Graphite that behaves, colour that blooms, paper that takes a mark. A considered catalogue
            with guidance to use it — chosen for your medium, level and budget.</p>
          <div class="hero-cta">
            <a class="btn btn-primary" href="collection.jsp">
              Shop the collection
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <use href="#i-arrow"></use>
              </svg>
            </a>
            <a class="btn btn-ghost" href="starter.jsp">Find your starter kit</a>
          </div>
          <div class="hero-meta">
            <div><strong>300+</strong><span>Studio essentials</span></div>
            <div><strong>4.8</strong><span>Average rating</span></div>
            <div><strong>48h</strong><span>Dhaka delivery</span></div>
          </div>
        </div>

        <figure class="hero-figure">
          <div class="frame">
            <img src="assets/img/hero-studio.webp" width="928" height="1152"
              alt="A cream studio table with a paint-smeared ceramic palette, brushes in a plum cup, an open sketchbook and a rosewood linen pencil roll."
              fetchpriority="high">
          </div>
          <figcaption><span>Fig. 01 — The studio table</span><span>Dhaka, 2026</span></figcaption>
          <a class="hero-note" href="collection.jsp">
            <span>
              <span class="note-kicker">Starter kit · No. 01</span>
              <span class="note-title">The everyday sketch set</span>
              <span class="note-price">Tk. 3,200</span>
            </span>
            <svg class="note-arrow" viewBox="0 0 24 24" aria-hidden="true">
              <use href="#i-arrow-up-right"></use>
            </svg>
          </a>
        </figure>
      </div>
    </section>

    <section class="section" id="practices">
      <div class="wrap">
        <header class="section-head">
          <div>
            <p class="eyebrow">Shop by practice</p>
            <h2>Start with a medium.</h2>
          </div>
          <a class="link-arrow section-link" href="collection.jsp">All supplies
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <use href="#i-arrow"></use>
            </svg>
          </a>
        </header>

        <div class="practice-grid reveal">
          <a class="practice-card" href="collection.jsp">
            <span class="p-index">01 <svg viewBox="0 0 24 24" aria-hidden="true">
                <use href="#i-arrow-up-right"></use>
              </svg></span>
            <svg class="p-art" viewBox="0 0 160 160" aria-hidden="true">
              <use href="#art-sketching"></use>
            </svg>
            <h3>Sketching</h3>
            <p>Graphite, charcoal and the everyday pencil.</p>
            <span class="p-count">42 pieces</span>
          </a>
          <a class="practice-card" href="collection.jsp">
            <span class="p-index">02 <svg viewBox="0 0 24 24" aria-hidden="true">
                <use href="#i-arrow-up-right"></use>
              </svg></span>
            <svg class="p-art" viewBox="0 0 160 160" aria-hidden="true">
              <use href="#art-watercolour"></use>
            </svg>
            <h3>Watercolour</h3>
            <p>Pans, tubes and paper that blooms.</p>
            <span class="p-count">68 pieces</span>
          </a>
          <a class="practice-card" href="collection.jsp">
            <span class="p-index">03 <svg viewBox="0 0 24 24" aria-hidden="true">
                <use href="#i-arrow-up-right"></use>
              </svg></span>
            <svg class="p-art" viewBox="0 0 160 160" aria-hidden="true">
              <use href="#art-book"></use>
            </svg>
            <h3>Journaling</h3>
            <p>Notebooks, washi and daily pages.</p>
            <span class="p-count">36 pieces</span>
          </a>
          <a class="practice-card" href="collection.jsp">
            <span class="p-index">04 <svg viewBox="0 0 24 24" aria-hidden="true">
                <use href="#i-arrow-up-right"></use>
              </svg></span>
            <svg class="p-art" viewBox="0 0 160 160" aria-hidden="true">
              <use href="#art-pens"></use>
            </svg>
            <h3>Lettering</h3>
            <p>Fineliners, brush pens and ink.</p>
            <span class="p-count">24 pieces</span>
          </a>
        </div>
      </div>
    </section>

    <section class="section" id="new">
      <div class="wrap">
        <header class="section-head">
          <div>
            <p class="eyebrow">New in the studio</p>
            <h2>This week's desk.</h2>
          </div>
          <a class="link-arrow section-link" href="collection.jsp">View all
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <use href="#i-arrow"></use>
            </svg>
          </a>
        </header>

        <div class="product-grid product-shelf reveal" data-shelf>
          <article class="product-card">
            <div class="product-media">
              <span class="badge">New</span>
              <button class="wish-btn" type="button" data-wish aria-pressed="false"
                aria-label="Save Scalloped Bow Washi Tape to wishlist">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-heart"></use>
                </svg>
              </button>
              <img class="product-photo" src="assets/img/products/washi-tape.jpg" width="559" height="560"
                loading="lazy"
                alt="Three rolls of scalloped pastel bow washi tape in slate blue, rose pink and muted plum on cream paper.">
            </div>
            <div class="product-body">
              <div class="product-meta">
                <span>Journaling</span>
                <span class="rating"><svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-star"></use>
                  </svg><span>4.8</span></span>
              </div>
              <h3><a href="collection.jsp">Scalloped Bow Washi Tape — Set of 3</a></h3>
              <p class="product-desc">Sheer scalloped rolls in blue, rose and plum.</p>
              <div class="product-foot">
                <span class="price">Tk. 380</span>
                <button class="add-btn" type="button" data-add data-name="Scalloped Bow Washi Tape">Add
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-plus"></use>
                  </svg>
                </button>
              </div>
            </div>
          </article>

          <article class="product-card">
            <div class="product-media tone-2">
              <span class="badge">Bestseller</span>
              <button class="wish-btn" type="button" data-wish aria-pressed="false"
                aria-label="Save Pastel Index Page Tabs to wishlist">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-heart"></use>
                </svg>
              </button>
              <img class="product-photo" src="assets/img/products/index-tabs.jpg" width="736" height="955"
                loading="lazy" alt="A stack of pastel sticky index page tabs alongside tabbed notebooks.">
            </div>
            <div class="product-body">
              <div class="product-meta">
                <span>Paper</span>
                <span class="rating"><svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-star"></use>
                  </svg><span>4.9</span></span>
              </div>
              <h3><a href="collection.jsp">Pastel Index Page Tabs — 200 sheets</a></h3>
              <p class="product-desc">Repositionable pastel markers for notebooks.</p>
              <div class="product-foot">
                <span class="price">Tk. 240</span>
                <button class="add-btn" type="button" data-add data-name="Pastel Index Page Tabs">Add
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-plus"></use>
                  </svg>
                </button>
              </div>
            </div>
          </article>

          <article class="product-card">
            <div class="product-media">
              <button class="wish-btn" type="button" data-wish aria-pressed="false"
                aria-label="Save Embroidered Linen Journal to wishlist">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-heart"></use>
                </svg>
              </button>
              <img class="product-photo" src="assets/img/products/embroidered-journal.jpg" width="736" height="1222"
                loading="lazy"
                alt="A linen-bound journal embroidered with wild strawberries and daisies, edged with cream crochet lace.">
            </div>
            <div class="product-body">
              <div class="product-meta">
                <span>Journaling</span>
                <span class="rating"><svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-star"></use>
                  </svg><span>4.9</span></span>
              </div>
              <h3><a href="collection.jsp">Embroidered Linen Journal — A5</a></h3>
              <p class="product-desc">Hand-stitched floral cover with lace ribbon.</p>
              <div class="product-foot">
                <span class="price">Tk. 1,180</span>
                <button class="add-btn" type="button" data-add data-name="Embroidered Linen Journal">Add
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-plus"></use>
                  </svg>
                </button>
              </div>
            </div>
          </article>

          <article class="product-card">
            <div class="product-media tone-2">
              <span class="badge">New</span>
              <button class="wish-btn" type="button" data-wish aria-pressed="false"
                aria-label="Save Acrylic Brush Markers to wishlist">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-heart"></use>
                </svg>
              </button>
              <img class="product-photo" src="assets/img/products/acrylic-markers.jpg" width="736" height="981"
                loading="lazy"
                alt="Ten acrylic brush markers arranged diagonally from mint green to deep cobalt with matching painted strokes.">
            </div>
            <div class="product-body">
              <div class="product-meta">
                <span>Lettering</span>
                <span class="rating"><svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-star"></use>
                  </svg><span>5.0</span></span>
              </div>
              <h3><a href="collection.jsp">Acrylic Brush Markers — Coastal 10</a></h3>
              <p class="product-desc">Flexible brush tips in mint to deep cobalt.</p>
              <div class="product-foot">
                <span class="price">Tk. 980</span>
                <button class="add-btn" type="button" data-add data-name="Acrylic Brush Markers">Add
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-plus"></use>
                  </svg>
                </button>
              </div>
            </div>
          </article>
        </div>

        <div class="shelf-foot">
          <div class="shelf-track" data-shelf-track aria-hidden="true">
            <span class="shelf-thumb" data-shelf-thumb></span>
          </div>
          <div class="shelf-arrows" aria-label="Scroll products">
            <button class="shelf-btn" type="button" data-shelf-prev aria-label="Scroll left">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <use href="#i-chevron-left"></use>
              </svg>
            </button>
            <button class="shelf-btn" type="button" data-shelf-next aria-label="Scroll right">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <use href="#i-chevron-right"></use>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="why-band" id="why">
      <div class="wrap why-grid">
        <div class="why-copy reveal">
          <p class="eyebrow">Why Sketchify</p>
          <h2>More than a shelf<br>of <em>supplies.</em></h2>

          <ol class="why-list">
            <li>
              <span class="why-num" aria-hidden="true">01</span>
              <div class="why-item">
                <h3>Guides &amp; curated starter kits</h3>
                <p>Paper pairings, technique tips and balanced kits tested together — save up to 15% with zero filler
                  or duplicate brushes.</p>
              </div>
            </li>
            <li>
              <span class="why-num" aria-hidden="true">02</span>
              <div class="why-item">
                <h3>Matched to your creative profile</h3>
                <p>Tell us your mediums and skill level once to surface tools, palettes and papers that genuinely suit
                  how you work.</p>
              </div>
            </li>
            <li>
              <span class="why-num" aria-hidden="true">03</span>
              <div class="why-item">
                <h3>Real reviews &amp; studio Q&amp;A</h3>
                <p>Honest notes on ink bleed, pigment blend and paper weight from fellow makers across Dhaka before you
                  add to bag.</p>
              </div>
            </li>
          </ol>

          <div class="why-cta">
            <a class="btn btn-dark" href="login.jsp?mode=register">
              Create your creative profile
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <use href="#i-arrow-right"></use>
              </svg>
            </a>
            <p class="why-cta-note">Two minutes — saved to your profile.</p>
          </div>
        </div>

        <div class="why-collage reveal">
          <div class="why-collage-head" aria-hidden="true">
            <span>Studio notes</span>
            <span>Plates 01—04</span>
          </div>
          <div class="why-mosaic" role="group" aria-label="Studio supplies, tools and everyday desk moments">
            <div class="why-col">
              <figure class="why-frame why-frame--tall">
                <img src="assets/img/why/why02.jpg"
                  alt="Sunlit ceramic jar of paintbrushes beside taped paper and a well-used palette" width="736"
                  height="1283" loading="lazy">
                <figcaption><span class="why-plate" aria-hidden="true">01</span><span>Brushes, jar &amp; palette</span>
                </figcaption>
              </figure>
              <figure class="why-frame why-frame--wide">
                <img src="assets/img/why/why01.jpg"
                  alt="Soft artist pastels arranged in warm terracotta, blush, ochre and sage tones" width="720"
                  height="1186" loading="lazy">
                <figcaption><span class="why-plate" aria-hidden="true">03</span><span>Pastels, warm range</span>
                </figcaption>
              </figure>
            </div>
            <div class="why-col why-col--offset">
              <figure class="why-frame why-frame--sq">
                <img src="assets/img/why/why04.jpg" alt="Natural beige canvas carry bag with knotted rope handle"
                  width="720" height="959" loading="lazy">
                <figcaption><span class="why-plate" aria-hidden="true">02</span><span>The studio carry</span>
                </figcaption>
              </figure>
              <figure class="why-frame why-frame--med">
                <img src="assets/img/why/why03.jpg"
                  alt="Open lined notebook paired with pastel highlighters and library page flags" width="735"
                  height="1290" loading="lazy">
                <figcaption><span class="why-plate" aria-hidden="true">04</span><span>Notes, pens &amp; flags</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <div data-site-footer></div>
</body>

</html>