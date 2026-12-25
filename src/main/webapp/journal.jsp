<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>The Journal â€” Sketchify</title>
  <meta name="description"
    content="The Sketchify Studio Almanac â€” material origins, paper &amp; ink decoders, always-open drawing drills, studio glossary, and essays on steady craft.">
  <link rel="icon" type="image/png" href="assets/img/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;0,700;1,400;1,600&amp;family=Source+Sans+3:ital,wght@0,300..700;1,300..700&amp;family=Style+Script&amp;display=swap"
    rel="stylesheet">
  <link rel="stylesheet" href="assets/css/main.css">
  <link rel="stylesheet" href="assets/css/journal.css">
  <script src="assets/js/site.js" defer></script>
  <script src="assets/js/journal.js" defer></script>
</head>

<body data-page="journal">
  <div data-site-header></div>

  <main id="main" class="jn-main">
    <!-- ==================== 1. STUDIO ALMANAC MASTHEAD ==================== -->
    <header class="jn-mast">
      <div class="wrap">
        <div class="jn-mast-top">
          <nav class="crumbs" aria-label="Breadcrumb">
            <a href="index.jsp">Home</a>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <use href="#i-chevron-right"></use>
            </svg>
            <span>Journal</span>
          </nav>
        </div>

        <div class="jn-mast-title">
          <div class="jn-mast-brand">
            <span class="jn-script-mark">The Sketchify</span>
            <h1>Journal</h1>
          </div>
          <button type="button" class="jn-saved-trigger" data-open-saved aria-label="Open saved reading list">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6.5 4.5h11a1 1 0 0 1 1 1V20l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z" fill="none" stroke="currentColor"
                stroke-width="1.5" stroke-linejoin="round" />
            </svg>
            <span>Reading list</span>
            <em data-saved-count>0</em>
          </button>
        </div>
      </div>
    </header>

    <nav class="jn-chapter-strip" aria-label="Journal sections">
      <div class="wrap jn-chapter-inner">
        <a href="#cover"><span>I.</span> Cover Folio</a>
        <a href="#atlas"><span>II.</span> Origin Atlas</a>
        <a href="#decoder"><span>III.</span> Spec Decoder</a>
        <a href="#ladder"><span>IV.</span> Practice Ladder</a>
        <a href="#glossary"><span>V.</span> Studio Glossary</a>
        <a href="#dispatches"><span>VI.</span> Fresh Dispatches</a>
      </div>
    </nav>

    <!-- ==================== 2. HERO BENTO (4-COL x 2-ROW) ==================== -->
    <section class="jn-hero-band" id="cover" aria-label="Cover essay and issue index">
      <div class="wrap">
        <div class="jn-hero">
          <!-- Cover Photo Tile (2x2) -->
          <article class="jn-tile jn-tile--cover">
            <img src="assets/img/products/cotton-paper.jpg" width="736" height="1104"
              alt="Stacks of handmade deckle-edged cotton rag papers in clay, stone, and ivory beside waxed linen binding thread.">
            <div class="jn-cover-scrim">
              <div class="jn-cover-top">
                <span class="jn-kicker jn-kicker--light">Cover Essay &middot; Paper Craft &middot; 8 min</span>
                <button type="button" class="jn-bookmark-btn jn-bookmark-btn--glass" data-bookmark="cotton-paper"
                  aria-pressed="false">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6.5 4.5h11a1 1 0 0 1 1 1V20l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z" fill="none"
                      stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
                  </svg>
                  <span>Save</span>
                </button>
              </div>
              <div class="jn-cover-bottom">
                <h2>Why 100% cotton paper outlasts everything else on your desk.</h2>
                <div class="jn-cover-meta">
                  <span class="jn-cover-fig">Fig. 01 &mdash; Deckle rag sheets &amp; waxed binding thread</span>
                  <button type="button" class="jn-read-btn jn-read-btn--light" data-open-article="cotton-paper">
                    Read essay
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <use href="#i-arrow"></use>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </article>

          <!-- Open Editorial Lead (Right Top â€” Borderless Broadsheet Copy) -->
          <article class="jn-hero-lead">
            <span class="jn-index-label">Almanac Lead &middot; Fibre &amp; Sizing</span>
            <p class="jn-lead-pull">â€œBefore you blame your paints, check the fibres beneath the brush.â€</p>
            <p class="jn-lead-prose">Short wood-pulp fibres swell unevenly and pill into lint after two wet passes.
              Mould-made <strong>100% cotton rag</strong>â€”sized with plant gelatineâ€”drinks water deeply, stays flat
              across six glazes, and ages cleanly with zero lignin yellowing.</p>
            <dl class="jn-lead-ledger" aria-label="Cotton rag versus wood pulp">
              <div>
                <dt>100% Cotton Rag</dt>
                <dd>300 gsm &middot; 6+ wet glazes &middot; Acid-free archival</dd>
              </div>
              <div>
                <dt>Wood Pulp Sheet</dt>
                <dd>1&ndash;2 light washes &middot; Dries fast on surface</dd>
              </div>
            </dl>
          </article>

          <!-- Compact Dispatch Index (Right Bottom â€” Single-Line Rows) -->
          <aside class="jn-dispatch-slip" aria-label="Seasonal studio notes">
            <header class="jn-slip-head">
              <span>Winter Edition &middot; Studio Notes</span>
              <em>6 dispatches &middot; 360 curated pieces</em>
            </header>
            <ol class="jn-slip-list">
              <li>
                <button type="button" data-open-article="jeju-mineral-crayons">
                  <span class="jn-slip-no">01</span>
                  <strong class="jn-slip-title">Jeju Volcanic Mineral Crayons</strong>
                  <span class="jn-slip-meta">Materials &middot; 6m</span>
                  <span class="jn-slip-arrow" aria-hidden="true">&rarr;</span>
                </button>
              </li>
              <li>
                <button type="button" data-open-article="zebra-mildliner-calm">
                  <span class="jn-slip-no">02</span>
                  <strong class="jn-slip-title">Why Tokyo Muted the Highlighter</strong>
                  <span class="jn-slip-meta">Materials &middot; 5m</span>
                  <span class="jn-slip-arrow" aria-hidden="true">&rarr;</span>
                </button>
              </li>
              <li>
                <button type="button" data-open-article="subtractive-eraser-light">
                  <span class="jn-slip-no">03</span>
                  <strong class="jn-slip-title">Carving Light with a 2.3 mm Eraser</strong>
                  <span class="jn-slip-meta">Tutorial &middot; 6m</span>
                  <span class="jn-slip-arrow" aria-hidden="true">&rarr;</span>
                </button>
              </li>
              <li>
                <button type="button" data-open-article="stretching-kraft-tape">
                  <span class="jn-slip-no">04</span>
                  <strong class="jn-slip-title">Drum-Tight Sheets with Kraft Tape</strong>
                  <span class="jn-slip-meta">Tutorial &middot; 5m</span>
                  <span class="jn-slip-arrow" aria-hidden="true">&rarr;</span>
                </button>
              </li>
              <li>
                <button type="button" data-open-article="graphite-kiln-ratios">
                  <span class="jn-slip-no">05</span>
                  <strong class="jn-slip-title">Inside Kiln-Fired Graphite Cores</strong>
                  <span class="jn-slip-meta">Materials &middot; 6m</span>
                  <span class="jn-slip-arrow" aria-hidden="true">&rarr;</span>
                </button>
              </li>
              <li>
                <button type="button" data-open-article="twenty-min-habit">
                  <span class="jn-slip-no">06</span>
                  <strong class="jn-slip-title">The Twenty-Minute Evening Page</strong>
                  <span class="jn-slip-meta">Tutorial &middot; 5m</span>
                  <span class="jn-slip-arrow" aria-hidden="true">&rarr;</span>
                </button>
              </li>
            </ol>
          </aside>
        </div>
      </div>
    </section>

    <!-- ==================== 3. ORIGIN ATLAS (ALL 5 VISIBLE AT ONCE) ==================== -->
    <section class="jn-band jn-band--paper" id="atlas">
      <div class="wrap">
        <div class="jn-band-head jn-band-head--plain reveal">
          <h2>Five iconic studio tools, where they began &amp; why demand endures.</h2>
        </div>

        <div class="jn-atlas reveal">
          <!-- Feature Origin Card (2x2): Kuretake Gansai -->
          <article class="jn-atlas-card jn-atlas-card--feature">
            <figure class="jn-atlas-media">
              <img src="assets/img/products/artisan-gouache-jars-4.jpg" width="736" height="1104" loading="lazy"
                alt="Glass jars of artisan mineral pigments beside ceramic watercolour pans on a warm studio workbench.">
              <span class="jn-origin-chip">Nara &amp; Kyoto, Japan &middot; Est. 1902</span>
            </figure>
            <div class="jn-atlas-body">
              <div class="jn-atlas-title-row">
                <h3>Kuretake Gansai Tambi</h3>
                <span class="jn-atlas-no">01</span>
              </div>
              <p class="jn-atlas-copy">Born from traditional sumi ink-stick making and Nihonga mineral pigments, Gansai
                pans dissolve immediately on wet contact and dry with a velvety satin glowâ€”even over toned or dark
                paper. Oversized trays let wide brushes load in a single sweep.</p>
              <dl class="jn-atlas-specs">
                <div>
                  <dt>Binder</dt>
                  <dd>Plant starch &amp; honey</dd>
                </div>
                <div>
                  <dt>Signature</dt>
                  <dd>Instant rewet, soft sheen</dd>
                </div>
                <div>
                  <dt>Pair with</dt>
                  <dd>Washi or 300 gsm cotton</dd>
                </div>
              </dl>
              <div class="jn-atlas-foot">
                <button type="button" class="jn-read-btn" data-open-article="gansai-kyoto">
                  Read study
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-arrow"></use>
                  </svg>
                </button>
                <a class="jn-text-link" href="collection.jsp?cat=painting">Painting shelf</a>
              </div>
            </div>
          </article>

          <!-- Origin 2: Polychromos -->
          <article class="jn-atlas-card">
            <figure class="jn-atlas-media">
              <img src="assets/img/products/polychromos-set.jpg" width="736" height="981" loading="lazy"
                alt="Faber-Castell Polychromos 120 wooden chest displaying chromatic rows of oil-based pencils.">
              <span class="jn-origin-chip">Nuremberg &middot; 1908</span>
            </figure>
            <div class="jn-atlas-body">
              <div class="jn-atlas-title-row">
                <h3>Polychromos Oil-Core</h3>
                <span class="jn-atlas-no">02</span>
              </div>
              <p class="jn-atlas-copy">Vegetable-oil binder eliminates milky wax bloom, holding razor points through ten
                translucent glazes.</p>
              <div class="jn-atlas-foot">
                <button type="button" class="jn-read-inline" data-open-article="polychromos-core">Read study
                  &rarr;</button>
                <a class="jn-text-link" href="collection.jsp?cat=sketching">Sketching</a>
              </div>
            </div>
          </article>

          <!-- Origin 3: Lamy Safari -->
          <article class="jn-atlas-card">
            <figure class="jn-atlas-media">
              <img src="assets/img/products/lamy-pen.jpg" width="500" height="500" loading="lazy"
                alt="Matte black Lamy Safari fountain pen nib resting on handwritten cream linen paper.">
              <span class="jn-origin-chip">Heidelberg &middot; 1980</span>
            </figure>
            <div class="jn-atlas-body">
              <div class="jn-atlas-title-row">
                <h3>Lamy Safari Nib</h3>
                <span class="jn-atlas-no">03</span>
              </div>
              <p class="jn-atlas-copy">Zero-pressure capillary ink relieves wrist cramping; slide-off steel nibs swap
                widths in seconds.</p>
              <div class="jn-atlas-foot">
                <button type="button" class="jn-read-inline" data-open-article="lamy-heidelberg">Read study
                  &rarr;</button>
                <a class="jn-text-link" href="collection.jsp?cat=pens">Pens</a>
              </div>
            </div>
          </article>

          <!-- Origin 4: Soft Pastels -->
          <article class="jn-atlas-card">
            <figure class="jn-atlas-media">
              <img src="assets/img/products/mamut-soft-pastels.jpg" width="736" height="736" loading="lazy"
                alt="Handmade soft pastel sticks swatched across textured paper in cool cerulean and slate shades.">
              <span class="jn-origin-chip">Small-Batch Press</span>
            </figure>
            <div class="jn-atlas-body">
              <div class="jn-atlas-title-row">
                <h3>Handmade Soft Pastels</h3>
                <span class="jn-atlas-no">04</span>
              </div>
              <p class="jn-atlas-copy">Up to 90% pure pigment with minimal binder gives velvet coverage, vivid light,
                and zero drying wait.</p>
              <div class="jn-atlas-foot">
                <button type="button" class="jn-read-inline" data-open-article="soft-pastel-science">Read study
                  &rarr;</button>
                <a class="jn-text-link" href="collection.jsp?cat=painting">Painting</a>
              </div>
            </div>
          </article>

          <!-- Origin 5: Palette Knives -->
          <article class="jn-atlas-card">
            <figure class="jn-atlas-media">
              <img src="assets/img/products/palette-knives.jpg" width="736" height="935" loading="lazy"
                alt="Three numbered wooden-handle steel Rosa Studio palette knives on canvas.">
              <span class="jn-origin-chip">Forged Spring Steel</span>
            </figure>
            <div class="jn-atlas-body">
              <div class="jn-atlas-title-row">
                <h3>Tapered Palette Knives</h3>
                <span class="jn-atlas-no">05</span>
              </div>
              <p class="jn-atlas-copy">Saves brushes during thick mixing, wipes spotless in two seconds, and carves
                decisive impasto planes.</p>
              <div class="jn-atlas-foot">
                <button type="button" class="jn-read-inline" data-open-article="palette-knife-edge">Read study
                  &rarr;</button>
                <a class="jn-text-link" href="collection.jsp?cat=painting">Painting</a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ==================== 4. MATERIAL DECODER (ALL 3 CARDS SIDE BY SIDE) ==================== -->
    <section class="jn-band jn-band--blush" id="decoder">
      <div class="wrap">
        <div class="jn-band-head jn-band-head--plain reveal">
          <h2>Read pad, nib &amp; graphite labels at a single glance.</h2>
        </div>

        <div class="jn-decoder-grid reveal">
          <!-- Card A: Paper Weight (GSM) -->
          <article class="jn-dec-card" aria-label="Paper weight GSM decoder">
            <header class="jn-dec-head">
              <span class="jn-dec-num">01 &middot; Paper Weight</span>
              <h3>GSM Scale</h3>
            </header>

            <div class="jn-gsm-selector" role="group" aria-label="Select paper GSM weight">
              <button type="button" class="jn-gsm-btn" data-gsm="80"><strong>80</strong><span>Draft</span></button>
              <button type="button" class="jn-gsm-btn" data-gsm="120"><strong>120</strong><span>Journal</span></button>
              <button type="button" class="jn-gsm-btn" data-gsm="160"><strong>160</strong><span>Sketch</span></button>
              <button type="button" class="jn-gsm-btn is-active"
                data-gsm="300"><strong>300</strong><span>Rag</span></button>
            </div>

            <div class="jn-gsm-meters" data-gsm-meters></div>

            <div class="jn-dec-readout">
              <strong data-gsm-title>300 gsm â€” Cold-Pressed Cotton Watercolour Rag</strong>
              <p data-gsm-desc>The gold standard for wet media. Thick enough to absorb multiple washes without curling
                into waves, with subtle valleys ('tooth') that trap pigment granulation beautifully.</p>
              <p class="jn-dec-tip"><strong>Studio check:</strong> <span data-gsm-tip>Look for 'acid-free' and '100%
                  cotton' on the belly bandâ€”wood-pulp 300 gsm stays stiff, but dries faster and lifts unevenly.</span>
              </p>
            </div>
          </article>

          <!-- Card B: Fineliner Nib Scale -->
          <article class="jn-dec-card" aria-label="Fineliner nib scale decoder">
            <header class="jn-dec-head">
              <span class="jn-dec-num">02 &middot; Ink Line Width</span>
              <h3>Fineliner Nib Scale</h3>
            </header>

            <figure class="jn-nib-thumb">
              <img src="assets/img/products/fineliner-set.jpg" width="720" height="720" loading="lazy"
                alt="Waterproof pigment fineliners sized from 0.05 mm to 0.8 mm beside hand-drawn line weight samples.">
            </figure>

            <div class="jn-nibs-ruler" data-nibs-ruler>
              <button type="button" class="jn-nib-row is-active" data-nib="0.05"
                title="Botanical veins & micro-stippling">
                <span class="jn-nib-mm">0.05</span>
                <span class="jn-nib-stroke"><i class="jn-stroke-005"></i></span>
                <span class="jn-nib-use">Veins &amp; micro-stipple</span>
              </button>
              <button type="button" class="jn-nib-row" data-nib="0.1" title="Fine hatching & quiet margin notes">
                <span class="jn-nib-mm">0.1</span>
                <span class="jn-nib-stroke"><i class="jn-stroke-01"></i></span>
                <span class="jn-nib-use">Fine cross-hatching</span>
              </button>
              <button type="button" class="jn-nib-row" data-nib="0.2" title="Urban sketching & everyday architecture">
                <span class="jn-nib-mm">0.2</span>
                <span class="jn-nib-stroke"><i class="jn-stroke-02"></i></span>
                <span class="jn-nib-use">Urban architecture</span>
              </button>
              <button type="button" class="jn-nib-row" data-nib="0.3" title="All-round comic ink & diary headers">
                <span class="jn-nib-mm">0.3</span>
                <span class="jn-nib-stroke"><i class="jn-stroke-03"></i></span>
                <span class="jn-nib-use">All-round ink &amp; diary</span>
              </button>
              <button type="button" class="jn-nib-row" data-nib="0.5" title="Primary silhouettes & foreground weight">
                <span class="jn-nib-mm">0.5</span>
                <span class="jn-nib-stroke"><i class="jn-stroke-05"></i></span>
                <span class="jn-nib-use">Foreground silhouettes</span>
              </button>
              <button type="button" class="jn-nib-row" data-nib="0.8" title="Cast shadow blocks & bold borders">
                <span class="jn-nib-mm">0.8</span>
                <span class="jn-nib-stroke"><i class="jn-stroke-08"></i></span>
                <span class="jn-nib-use">Bold borders &amp; blacks</span>
              </button>
            </div>

            <div class="jn-dec-readout">
              <strong data-nib-title>0.05 mm â€” Needle Tip</strong>
              <p data-nib-note>Hold almost upright with feather pressure. Ideal for eyelashes, distant rooftops, and
                delicate botanical veinsâ€”pressing hard bends the ultra-fine nylon tip.</p>
              <p class="jn-dec-pair" data-nib-pair>Best paper: Hot-pressed smooth Bristol or 120 gsm satin journal</p>
            </div>
          </article>

          <!-- Card C: Graphite Scale (2H-8B) -->
          <article class="jn-dec-card" aria-label="Graphite hardness scale decoder">
            <header class="jn-dec-head">
              <span class="jn-dec-num">03 &middot; Clay vs. Carbon</span>
              <h3>Graphite Scale (2H&ndash;8B)</h3>
            </header>

            <p class="jn-graphite-intro"><strong>H = Hard</strong> (pale silver, high clay) <br> <strong>B =
                Black</strong> (velvet dark, high graphite).</p>

            <div class="jn-graphite-strip" data-graphite-strip>
              <button type="button" class="jn-grade-swatch jn-grade--2h"
                data-grade="2H"><strong>2H</strong><span>Under-grid</span></button>
              <button type="button" class="jn-grade-swatch jn-grade--hb"
                data-grade="HB"><strong>HB</strong><span>Balanced</span></button>
              <button type="button" class="jn-grade-swatch jn-grade--2b is-active"
                data-grade="2B"><strong>2B</strong><span>Daily</span></button>
              <button type="button" class="jn-grade-swatch jn-grade--4b"
                data-grade="4B"><strong>4B</strong><span>Mid-tone</span></button>
              <button type="button" class="jn-grade-swatch jn-grade--6b"
                data-grade="6B"><strong>6B</strong><span>Deep</span></button>
              <button type="button" class="jn-grade-swatch jn-grade--8b"
                data-grade="8B"><strong>8B</strong><span>Velvet</span></button>
            </div>

            <div class="jn-dec-readout jn-dec-readout--graphite">
              <strong data-grade-title>2B â€” The Studio Workhorse</strong>
              <p data-grade-desc>Soft enough to glide smoothly without denting paper grain, yet crisp enough to hold a
                point for five minutes of sketching. If you carry only one pencil in your pocket, make it a 2B.</p>
              <div class="jn-grade-pair-box">
                <span>Recommended Pairing</span>
                <p data-grade-pair>120â€“160 gsm medium-tooth sketch paper + soft Japanese PVC block eraser for clean
                  lifting.</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ==================== 5. PRACTICE LADDER (HORIZONTAL STUDIO WORKBOOK) ==================== -->
    <section class="jn-band jn-band--cream" id="ladder">
      <div class="wrap">
        <div class="jn-band-head jn-ladder-head reveal">
          <h2>Four drills to sharpen your hand this week.</h2>
          <div class="jn-ladder-progress">
            <span data-drill-progress>0 of 4 drills practised</span>
            <div class="jn-progress-track" aria-hidden="true">
              <i data-drill-bar></i>
            </div>
          </div>
        </div>

        <div class="jn-ladder reveal" data-drills-list>
          <!-- Drill 1 -->
          <article class="jn-drill-card" data-drill-id="line-ghosting">
            <div class="jn-drill-rail">
              <span class="jn-drill-num" aria-hidden="true">01</span>
              <span class="jn-drill-meta">10 min <br> Fineliner</span>
            </div>
            <div class="jn-drill-intro">
              <h3>Ghost Lines &amp; Weight Shifts</h3>
              <p class="jn-drill-aim">Confident ink contours, zero feathery hesitation.</p>
              <p class="jn-drill-watch"><strong>Watch out:</strong> Keep eyes fixed on the destination dot, never on the
                moving tip.</p>
            </div>
            <ol class="jn-drill-steps">
              <li>Plot two dots 12 cm apart; move strictly from your shoulder.</li>
              <li>Ghost the path three times, then ink on one calm exhale.</li>
              <li>Draw ten parallel lines in 0.1 mm and 0.5 mm widths.</li>
              <li>Ink a teacup rim in 0.1 mm and its base shadow in 0.5 mm.</li>
            </ol>
            <label class="jn-practice-check">
              <input type="checkbox" data-drill-check="line-ghosting">
              <span>Practised</span>
            </label>
          </article>

          <!-- Drill 2 -->
          <article class="jn-drill-card" data-drill-id="tea-milk-butter">
            <div class="jn-drill-rail">
              <span class="jn-drill-num" aria-hidden="true">02</span>
              <span class="jn-drill-meta">15 min <br> Watercolour</span>
            </div>
            <div class="jn-drill-intro">
              <h3>Tea, Milk &amp; Butter Ratios</h3>
              <p class="jn-drill-aim">Water control, clean glazing, zero blooms.</p>
              <p class="jn-drill-watch"><strong>Watch out:</strong> Wait until surface sheen vanishes before layering or
                edges will bloom.</p>
            </div>
            <ol class="jn-drill-steps">
              <li>Tape three 5 cm cotton squares; load one dark pigment.</li>
              <li>Tea wash: mostly water; tilt 15&deg; and pull down evenly.</li>
              <li>Milk wash: equal pigment and water; paint over dry wash.</li>
              <li>Butter wash: damp brush straight from pan for deep stems.</li>
            </ol>
            <label class="jn-practice-check">
              <input type="checkbox" data-drill-check="tea-milk-butter">
              <span>Practised</span>
            </label>
          </article>

          <!-- Drill 3 -->
          <article class="jn-drill-card" data-drill-id="three-value-thumb">
            <div class="jn-drill-rail">
              <span class="jn-drill-num" aria-hidden="true">03</span>
              <span class="jn-drill-meta">12 min <br> 2B &amp; 6B</span>
            </div>
            <div class="jn-drill-intro">
              <h3>Three-Value Thumbnails</h3>
              <p class="jn-drill-aim">See light vs. shadow before picking colour.</p>
              <p class="jn-drill-watch"><strong>Watch out:</strong> Push darks bolder than instinct tells youâ€”value
                carries 80% of form.</p>
            </div>
            <ol class="jn-drill-steps">
              <li>Rule a tiny 6 &times; 4 cm box to block premature detail.</li>
              <li>Squint until colour groups into white, grey, and dark.</li>
              <li>Leave highlights white, mid-tones 2B, darkest 20% 6B.</li>
              <li>Check at armâ€™s length: strong values read two metres away.</li>
            </ol>
            <label class="jn-practice-check">
              <input type="checkbox" data-drill-check="three-value-thumb">
              <span>Practised</span>
            </label>
          </article>
