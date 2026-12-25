<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>The Journal — Sketchify</title>
  <meta name="description"
    content="The Sketchify Studio Almanac — material origins, paper &amp; ink decoders, always-open drawing drills, studio glossary, and essays on steady craft.">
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

          <!-- Open Editorial Lead (Right Top — Borderless Broadsheet Copy) -->
          <article class="jn-hero-lead">
            <span class="jn-index-label">Almanac Lead &middot; Fibre &amp; Sizing</span>
            <p class="jn-lead-pull">“Before you blame your paints, check the fibres beneath the brush.”</p>
            <p class="jn-lead-prose">Short wood-pulp fibres swell unevenly and pill into lint after two wet passes.
              Mould-made <strong>100% cotton rag</strong>—sized with plant gelatine—drinks water deeply, stays flat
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

          <!-- Compact Dispatch Index (Right Bottom — Single-Line Rows) -->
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
                pans dissolve immediately on wet contact and dry with a velvety satin glow—even over toned or dark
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
              <strong data-gsm-title>300 gsm — Cold-Pressed Cotton Watercolour Rag</strong>
              <p data-gsm-desc>The gold standard for wet media. Thick enough to absorb multiple washes without curling
                into waves, with subtle valleys ('tooth') that trap pigment granulation beautifully.</p>
              <p class="jn-dec-tip"><strong>Studio check:</strong> <span data-gsm-tip>Look for 'acid-free' and '100%
                  cotton' on the belly band—wood-pulp 300 gsm stays stiff, but dries faster and lifts unevenly.</span>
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
              <strong data-nib-title>0.05 mm — Needle Tip</strong>
              <p data-nib-note>Hold almost upright with feather pressure. Ideal for eyelashes, distant rooftops, and
                delicate botanical veins—pressing hard bends the ultra-fine nylon tip.</p>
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
              <strong data-grade-title>2B — The Studio Workhorse</strong>
              <p data-grade-desc>Soft enough to glide smoothly without denting paper grain, yet crisp enough to hold a
                point for five minutes of sketching. If you carry only one pencil in your pocket, make it a 2B.</p>
              <div class="jn-grade-pair-box">
                <span>Recommended Pairing</span>
                <p data-grade-pair>120–160 gsm medium-tooth sketch paper + soft Japanese PVC block eraser for clean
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
              <p class="jn-drill-watch"><strong>Watch out:</strong> Push darks bolder than instinct tells you—value
                carries 80% of form.</p>
            </div>
            <ol class="jn-drill-steps">
              <li>Rule a tiny 6 &times; 4 cm box to block premature detail.</li>
              <li>Squint until colour groups into white, grey, and dark.</li>
              <li>Leave highlights white, mid-tones 2B, darkest 20% 6B.</li>
              <li>Check at arm’s length: strong values read two metres away.</li>
            </ol>
            <label class="jn-practice-check">
              <input type="checkbox" data-drill-check="three-value-thumb">
              <span>Practised</span>
            </label>
          </article>

          <!-- Drill 4 -->
          <article class="jn-drill-card" data-drill-id="blind-contour">
            <div class="jn-drill-rail">
              <span class="jn-drill-num" aria-hidden="true">04</span>
              <span class="jn-drill-meta">5 min <br> Any Pen</span>
            </div>
            <div class="jn-drill-intro">
              <h3>Blind Contour Warm-Up</h3>
              <p class="jn-drill-aim">Honest observation over symbol-drawing.</p>
              <p class="jn-drill-watch"><strong>Watch out:</strong> Zero peeks at the page—slow down to feel every tiny
                direction shift.</p>
            </div>
            <ol class="jn-drill-steps">
              <li>Set scissors, a leaf, or your hand before you; angle pad.</li>
              <li>Set a 3-minute timer and lock eyes onto one outer edge.</li>
              <li>Move the nib at eye speed along every curve without lifting.</li>
              <li>Sketch normally beside it; notice your sharper angles.</li>
            </ol>
            <label class="jn-practice-check">
              <input type="checkbox" data-drill-check="blind-contour">
              <span>Practised</span>
            </label>
          </article>
        </div>
      </div>
    </section>

    <!-- ==================== 6. STUDIO GLOSSARY (INTERACTIVE SPECIMEN LEXICON) ==================== -->
    <section class="jn-band jn-band--plum" id="glossary">
      <div class="wrap">
        <div class="jn-band-head jn-band-head--plain reveal">
          <h2>Eight craft terms worth knowing by heart.</h2>
        </div>

        <div class="jn-shelf reveal" data-lex-shelf>
          <article class="jn-book is-active" data-book-id="sizing">
            <button type="button" class="jn-book-spine" aria-expanded="true" data-book-trigger>
              <span class="jn-book-no">01</span>
              <span class="jn-book-label">Sizing</span>
              <span class="jn-book-dot" aria-hidden="true"></span>
            </button>
            <div class="jn-book-page">
              <div class="jn-book-page-top">
                <span class="jn-book-cat">Paper Chemistry</span>
                <span class="jn-book-folio">Vol. 01 / 08</span>
              </div>
              <h3>Sizing</h3>
              <p class="jn-book-sub">Internal &amp; surface fibre barrier</p>
              <p class="jn-book-def">Plant starch or vegan gelatine mixed inside cotton sheets and brushed on top to
                slow water absorption into the fibres.</p>
              <div class="jn-book-practice">
                <span>In practice</span>
                <p>Stops crisp ink from feathering and buys extra minutes to blend washes cleanly.</p>
              </div>
              <p class="jn-book-where"><strong>Look for it on:</strong> 300 gsm cotton watercolour pads &amp;
                fountain-friendly journals</p>
            </div>
          </article>

          <article class="jn-book" data-book-id="tooth">
            <button type="button" class="jn-book-spine" aria-expanded="false" data-book-trigger>
              <span class="jn-book-no">02</span>
              <span class="jn-book-label">Tooth</span>
              <span class="jn-book-dot" aria-hidden="true"></span>
            </button>
            <div class="jn-book-page">
              <div class="jn-book-page-top">
                <span class="jn-book-cat">Surface Texture</span>
                <span class="jn-book-folio">Vol. 02 / 08</span>
              </div>
              <h3>Tooth</h3>
              <p class="jn-book-sub">Microscopic paper surface grain</p>
              <p class="jn-book-def">The microscopic hills and valleys across a sheet of paper. Hot-pressed has almost
                none; cold-pressed and rough have pronounced grain.</p>
              <div class="jn-book-practice">
                <span>In practice</span>
                <p>Graphite, charcoal, and soft pastels need tooth to grip pigment onto the page.</p>
              </div>
              <p class="jn-book-where"><strong>Look for it on:</strong> Cold-pressed pads, pastel sheets &amp; charcoal
                sketchbooks</p>
            </div>
          </article>

          <article class="jn-book" data-book-id="granulation">
            <button type="button" class="jn-book-spine" aria-expanded="false" data-book-trigger>
              <span class="jn-book-no">03</span>
              <span class="jn-book-label">Granulation</span>
              <span class="jn-book-dot" aria-hidden="true"></span>
            </button>
            <div class="jn-book-page">
              <div class="jn-book-page-top">
                <span class="jn-book-cat">Watercolour</span>
                <span class="jn-book-folio">Vol. 03 / 08</span>
              </div>
              <h3>Granulation</h3>
              <p class="jn-book-sub">Natural mineral pigment settling</p>
              <p class="jn-book-def">The speckled, mineral separation that happens when heavy pigment particles settle
                naturally into paper valleys as a wash dries.</p>
              <div class="jn-book-practice">
                <span>In practice</span>
                <p>Creates effortless stone, mist, and foliage textures on cold-pressed cotton rag.</p>
              </div>
              <p class="jn-book-where"><strong>Look for it on:</strong> Mineral watercolours &amp; textured cold-pressed
                cotton rag</p>
            </div>
          </article>

          <article class="jn-book" data-book-id="lightfastness">
            <button type="button" class="jn-book-spine" aria-expanded="false" data-book-trigger>
              <span class="jn-book-no">04</span>
              <span class="jn-book-label">Lightfastness</span>
              <span class="jn-book-dot" aria-hidden="true"></span>
            </button>
            <div class="jn-book-page">
              <div class="jn-book-page-top">
                <span class="jn-book-cat">Longevity</span>
                <span class="jn-book-folio">Vol. 04 / 08</span>
              </div>
              <h3>Lightfastness</h3>
              <p class="jn-book-sub">Archival UV fade-resistance rating</p>
              <p class="jn-book-def">A laboratory rating measuring how strongly a pigment resists fading when exposed to
                everyday sunlight and room UV over years.</p>
              <div class="jn-book-practice">
                <span>In practice</span>
                <p>Choose lightfast I/II paints and archival inks before framing wall art.</p>
              </div>
              <p class="jn-book-where"><strong>Look for it on:</strong> Artist-grade watercolour pans, coloured pencils
                &amp; pigment inks</p>
            </div>
          </article>

          <article class="jn-book" data-book-id="wax-bloom">
            <button type="button" class="jn-book-spine" aria-expanded="false" data-book-trigger>
              <span class="jn-book-no">05</span>
              <span class="jn-book-label">Wax Bloom</span>
              <span class="jn-book-dot" aria-hidden="true"></span>
            </button>
            <div class="jn-book-page">
              <div class="jn-book-page-top">
                <span class="jn-book-cat">Coloured Pencil</span>
                <span class="jn-book-folio">Vol. 05 / 08</span>
              </div>
              <h3>Wax Bloom</h3>
              <p class="jn-book-sub">Surface haze on wax-bound cores</p>
              <p class="jn-book-def">A cloudy, whitish haze that slowly rises to the surface of heavily layered wax-core
                pencil drawings days or months later.</p>
              <div class="jn-book-practice">
                <span>In practice</span>
                <p>Buff gently with a soft tissue—or use oil-core pencils like Polychromos.</p>
              </div>
              <p class="jn-book-where"><strong>Look for it on:</strong> Heavily burnished wax pencils — avoided with
                oil-core Polychromos</p>
            </div>
          </article>

          <article class="jn-book" data-book-id="deckle-edge">
            <button type="button" class="jn-book-spine" aria-expanded="false" data-book-trigger>
              <span class="jn-book-no">06</span>
              <span class="jn-book-label">Deckle Edge</span>
              <span class="jn-book-dot" aria-hidden="true"></span>
            </button>
            <div class="jn-book-page">
              <div class="jn-book-page-top">
                <span class="jn-book-cat">Paper Making</span>
                <span class="jn-book-folio">Vol. 06 / 08</span>
              </div>
              <h3>Deckle Edge</h3>
              <p class="jn-book-sub">Feathered handmade mould border</p>
              <p class="jn-book-def">The naturally feathered, uneven border formed when wet cotton pulp slips gently
                beneath the wooden frame of a hand mould.</p>
              <div class="jn-book-practice">
                <span>In practice</span>
                <p>Float deckled sheets in a shadow frame to showcase the handmade fibre edge.</p>
              </div>
              <p class="jn-book-where"><strong>Look for it on:</strong> Uncut cotton rag folio sheets &amp; archival
                stationery cards</p>
            </div>
          </article>

          <article class="jn-book" data-book-id="lifting">
            <button type="button" class="jn-book-spine" aria-expanded="false" data-book-trigger>
              <span class="jn-book-no">07</span>
              <span class="jn-book-label">Lifting</span>
              <span class="jn-book-dot" aria-hidden="true"></span>
            </button>
            <div class="jn-book-page">
              <div class="jn-book-page-top">
                <span class="jn-book-cat">Watercolour</span>
                <span class="jn-book-folio">Vol. 07 / 08</span>
              </div>
              <h3>Lifting</h3>
              <p class="jn-book-sub">Recovering paper white from dry paint</p>
              <p class="jn-book-def">Re-wetting a dried area of paint with clean water and blotting it up with a damp
                brush or tissue to recover soft paper light.</p>
              <div class="jn-book-practice">
                <span>In practice</span>
                <p>Softens overly dark cloud edges and pulls crisp window reflections out cleanly.</p>
              </div>
              <p class="jn-book-where"><strong>Look for it on:</strong> Non-staining watercolours on well-sized 100%
                cotton sheets</p>
            </div>
          </article>

          <article class="jn-book" data-book-id="value">
            <button type="button" class="jn-book-spine" aria-expanded="false" data-book-trigger>
              <span class="jn-book-no">08</span>
              <span class="jn-book-label">Value</span>
              <span class="jn-book-dot" aria-hidden="true"></span>
            </button>
            <div class="jn-book-page">
              <div class="jn-book-page-top">
                <span class="jn-book-cat">Composition</span>
                <span class="jn-book-folio">Vol. 08 / 08</span>
              </div>
              <h3>Value</h3>
              <p class="jn-book-sub">Light-to-dark tonal structure</p>
              <p class="jn-book-def">How light or dark any tone appears on a scale from pure white to deep black,
                completely separate from its colour hue.</p>
              <div class="jn-book-practice">
                <span>In practice</span>
                <p>Strong light-against-dark value contrast makes even two-colour sketches read sharply.</p>
              </div>
              <p class="jn-book-where"><strong>Look for it on:</strong> 2B–8B graphite thumbnails &amp; monochrome ink
                washes</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ==================== 7. FRESH DISPATCHES (HORIZONTAL MAGAZINE RACK) ==================== -->
    <section class="jn-band jn-band--paper" id="dispatches">
      <div class="wrap">
        <div class="jn-archive-head jn-gazette-head reveal">
          <h2>Six more stories &amp; notes.</h2>
          <div class="jn-rack-controls">
            <div class="jn-filter-bar" role="tablist" aria-label="Filter journal dispatches" data-topic-filters>
              <button type="button" class="jn-filter-btn is-active" data-topic="all" role="tab" aria-selected="true">All
                (6)</button>
              <button type="button" class="jn-filter-btn" data-topic="materials" role="tab"
                aria-selected="false">Materials</button>
              <button type="button" class="jn-filter-btn" data-topic="tutorial" role="tab"
                aria-selected="false">Tutorials</button>
            </div>
            <div class="jn-rack-arrows">
              <button type="button" class="jn-rack-btn" data-rack-prev
                aria-label="Scroll dispatches left">&larr;</button>
              <button type="button" class="jn-rack-btn" data-rack-next
                aria-label="Scroll dispatches right">&rarr;</button>
            </div>
          </div>
        </div>

        <div class="jn-dispatch-grid reveal" data-archive-grid>
          <!-- Story 1 -->
          <article class="jn-story" data-story-topic="materials">
            <img class="jn-story-bg" src="assets/img/products/stone-mineral-crayons.jpg" width="736" height="736"
              loading="lazy"
              alt="Pebble-shaped handmade mineral wax crayons from Jeju Island nestled in a white gift tray.">
            <div class="jn-story-scrim">
              <div class="jn-story-top">
                <span class="jn-story-tag"><em>01</em> Materials &middot; 6 min</span>
                <button type="button" class="jn-mini-save" data-bookmark="jeju-mineral-crayons" aria-pressed="false"
                  aria-label="Save article">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6.5 4.5h11a1 1 0 0 1 1 1V20l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z" fill="none"
                      stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
                  </svg>
                </button>
              </div>
              <div class="jn-story-copy">
                <h3>Jeju’s volcanic pebble mineral crayons.</h3>
                <p>Faceted basalt blocks draw crisp widths with zero-crumb pigments.</p>
                <div class="jn-story-foot">
                  <span>Jeju Island Craft</span>
                  <button type="button" class="jn-read-zine" data-open-article="jeju-mineral-crayons">Read
                    &rarr;</button>
                </div>
              </div>
            </div>
          </article>

          <!-- Story 2 -->
          <article class="jn-story" data-story-topic="materials">
            <img class="jn-story-bg" src="assets/img/products/pastel-highlighters.jpg" width="736" height="981"
              loading="lazy"
              alt="Muted grey-mood pastel highlighters arranged beside soft ink swatches on cream paper.">
            <div class="jn-story-scrim">
              <div class="jn-story-top">
                <span class="jn-story-tag"><em>02</em> Materials &middot; 5 min</span>
                <button type="button" class="jn-mini-save" data-bookmark="zebra-mildliner-calm" aria-pressed="false"
                  aria-label="Save article">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6.5 4.5h11a1 1 0 0 1 1 1V20l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z" fill="none"
                      stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
                  </svg>
                </button>
              </div>
              <div class="jn-story-copy">
                <h3>Why Tokyo muted the neon highlighter.</h3>
                <p>Grey-toned water inks soften harsh glare across dense study pages.</p>
                <div class="jn-story-foot">
                  <span>Tokyo Lab</span>
                  <button type="button" class="jn-read-zine" data-open-article="zebra-mildliner-calm">Read
                    &rarr;</button>
                </div>
              </div>
            </div>
          </article>

          <!-- Story 3 -->
          <article class="jn-story" data-story-topic="tutorial">
            <img class="jn-story-bg" src="assets/img/products/mechanical-pencils.jpg" width="736" height="736"
              loading="lazy" alt="Pair of Tombow MONO Zero precision 2.3 mm round and rectangular elastomer erasers.">
            <div class="jn-story-scrim">
              <div class="jn-story-top">
                <span class="jn-story-tag"><em>03</em> Tutorial &middot; 6 min</span>
                <button type="button" class="jn-mini-save" data-bookmark="subtractive-eraser-light" aria-pressed="false"
                  aria-label="Save article">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6.5 4.5h11a1 1 0 0 1 1 1V20l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z" fill="none"
                      stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
                  </svg>
                </button>
              </div>
              <div class="jn-story-copy">
                <h3>Carving light with a 2.3 mm eraser.</h3>
                <p>Tone paper mid-grey and pull crisp highlights back out in seconds.</p>
                <div class="jn-story-foot">
                  <span>Graphite</span>
                  <button type="button" class="jn-read-zine" data-open-article="subtractive-eraser-light">Read
                    &rarr;</button>
                </div>
              </div>
            </div>
          </article>

          <!-- Story 4 -->
          <article class="jn-story" data-story-topic="tutorial">
            <img class="jn-story-bg" src="assets/img/products/kraft-tape.jpg" width="736" height="981" loading="lazy"
              alt="Three rolls of natural brown water-activated gummed kraft framing and stretching tape on wood.">
            <div class="jn-story-scrim">
              <div class="jn-story-top">
                <span class="jn-story-tag"><em>04</em> Tutorial &middot; 5 min</span>
                <button type="button" class="jn-mini-save" data-bookmark="stretching-kraft-tape" aria-pressed="false"
                  aria-label="Save article">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6.5 4.5h11a1 1 0 0 1 1 1V20l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z" fill="none"
                      stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
                  </svg>
                </button>
              </div>
              <div class="jn-story-copy">
                <h3>Drum-tight wet washes with kraft tape.</h3>
                <p>Water-activated kraft tape shrinks taut as heavy wet paper dries.</p>
                <div class="jn-story-foot">
                  <span>Wet-Media Prep</span>
                  <button type="button" class="jn-read-zine" data-open-article="stretching-kraft-tape">Read
                    &rarr;</button>
                </div>
              </div>
            </div>
          </article>

          <!-- Story 5 -->
          <article class="jn-story" data-story-topic="materials">
            <img class="jn-story-bg" src="assets/img/products/kasimir-graphite-14.jpg" width="736" height="736"
              loading="lazy"
              alt="Close-up row of matte black graded artist graphite pencils stamped from 2H through 12B.">
            <div class="jn-story-scrim">
              <div class="jn-story-top">
                <span class="jn-story-tag"><em>05</em> Materials &middot; 6 min</span>
                <button type="button" class="jn-mini-save" data-bookmark="graphite-kiln-ratios" aria-pressed="false"
                  aria-label="Save article">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6.5 4.5h11a1 1 0 0 1 1 1V20l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z" fill="none"
                      stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
                  </svg>
                </button>
              </div>
              <div class="jn-story-copy">
                <h3>Inside the Conté kiln grade formula.</h3>
                <p>How kiln clay ratios prevent shiny glare and keep shadows matte.</p>
                <div class="jn-story-foot">
                  <span>Core Chemistry</span>
                  <button type="button" class="jn-read-zine" data-open-article="graphite-kiln-ratios">Read
                    &rarr;</button>
                </div>
              </div>
            </div>
          </article>

          <!-- Story 6 -->
          <article class="jn-story" data-story-topic="tutorial">
            <img class="jn-story-bg" src="assets/img/products/blush-366-dotted-journal.jpg" width="736" height="1008"
              loading="lazy" alt="Blush pink A5 366-page 100 gsm dotted daily studio journal with elastic closure.">
            <div class="jn-story-scrim">
              <div class="jn-story-top">
                <span class="jn-story-tag"><em>06</em> Tutorial &middot; 5 min</span>
                <button type="button" class="jn-mini-save" data-bookmark="twenty-min-habit" aria-pressed="false"
                  aria-label="Save article">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6.5 4.5h11a1 1 0 0 1 1 1V20l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z" fill="none"
                      stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
                  </svg>
                </button>
              </div>
              <div class="jn-story-copy">
                <h3>The twenty-minute evening journal page.</h3>
                <p>Beat first-page perfectionism with a calm three-zone daily layout.</p>
                <div class="jn-story-foot">
                  <span>Creative Habit</span>
                  <button type="button" class="jn-read-zine" data-open-article="twenty-min-habit">Read &rarr;</button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ==================== 8. EDITORIAL STUDIO COLOPHON ==================== -->
    <section class="jn-colophon">
      <div class="wrap jn-colophon-folio reveal">
        <div class="jn-colophon-statement">
          <span class="jn-colophon-mark">Closing Note</span>
          <blockquote>“Every quiet page teaches your hand something new. The right paper and pigment simply make you
            want
            to come back tomorrow.”</blockquote>
          <p class="jn-colophon-sign">&mdash; The Sketchify Desk</p>
        </div>

        <div class="jn-postcard">
          <div class="jn-postcard-letter">
            <div>
              <span class="jn-postcard-kicker">Reader Desk &middot; Upcoming</span>
              <h3>What should our studio unpack next?</h3>
              <p>Drop a paper, pigment, or sketching technique you want us to test and share in the next edition.</p>
            </div>
            <a class="jn-desk-link" href="collection.jsp">Browse the supply shelf &rarr;</a>
          </div>

          <div class="jn-postcard-compose">
            <div class="jn-postcard-top">
              <label class="jn-field-label" for="jn-topic-input">Your topic or question</label>
              <span class="jn-stamp" aria-hidden="true"><strong>Up</strong><span>Next</span></span>
            </div>

            <form class="jn-postcard-form" data-topic-form novalidate>
              <input type="text" id="jn-topic-input" name="topic" placeholder="e.g., Keeping synthetic brushes pointed…"
                maxlength="140" required>
              <div class="jn-prompt-line">
                <span>Try:</span>
                <button type="button" class="jn-prompt-link" data-topic-chip="Gouache vs. acrylic">Gouache vs.
                  acrylic</button>
                <span aria-hidden="true">&middot;</span>
                <button type="button" class="jn-prompt-link" data-topic-chip="Fountain ink care">Fountain ink
                  care</button>
                <span aria-hidden="true">&middot;</span>
                <button type="button" class="jn-prompt-link" data-topic-chip="Brush maintenance">Brush care</button>
              </div>
              <div class="jn-postcard-foot">
                <p class="jn-request-status" data-topic-status role="status" aria-live="polite" hidden></p>
                <button type="submit" class="jn-request-submit">Send note &rarr;</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- ==================== SLIDE-OVER EDITORIAL READING SHEET ==================== -->
  <div class="jn-reader-backdrop" data-reader-backdrop hidden>
    <article class="jn-reader-sheet" role="dialog" aria-modal="true" aria-labelledby="jn-reader-title"
      data-reader-sheet>
      <div class="jn-reader-progress" aria-hidden="true">
        <span data-reader-progress-bar></span>
      </div>
      <header class="jn-reader-bar">
        <span class="jn-reader-kicker" data-reader-kicker>Sketchify Journal</span>
        <div class="jn-reader-controls">
          <button type="button" class="jn-bookmark-btn" data-reader-bookmark aria-pressed="false">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6.5 4.5h11a1 1 0 0 1 1 1V20l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z" fill="none" stroke="currentColor"
                stroke-width="1.5" stroke-linejoin="round" />
            </svg>
            <span>Save</span>
          </button>
          <button type="button" class="jn-reader-close" data-reader-close aria-label="Close article">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <use href="#i-close"></use>
            </svg>
          </button>
        </div>
      </header>
      <div class="jn-reader-scroll" data-reader-scroll>
        <div class="jn-reader-body" data-reader-body></div>
      </div>
    </article>
  </div>

  <!-- ==================== SAVED READING LIST DRAWER ==================== -->
  <div class="jn-reader-backdrop" data-saved-backdrop hidden>
    <aside class="jn-saved-sheet" role="dialog" aria-modal="true" aria-labelledby="jn-saved-title">
      <header class="jn-reader-bar">
        <span id="jn-saved-title" class="jn-reader-kicker">Your Reading List</span>
        <button type="button" class="jn-reader-close" data-saved-close aria-label="Close reading list">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <use href="#i-close"></use>
          </svg>
        </button>
      </header>
      <div class="jn-saved-body" data-saved-list></div>
    </aside>
  </div>

  <div data-site-footer></div>
</body>

</html>