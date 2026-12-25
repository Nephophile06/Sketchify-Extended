<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Start here â€” Sketchify</title>
  <meta name="description"
    content="An interactive first-timer's studio workbench: test paper GSM, pencil grades, inks, Day-1 drills, budget-matched starter baskets, and 3D-paired kits.">
  <link rel="icon" type="image/png" href="assets/img/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;0,700;1,400;1,600&amp;family=Source+Sans+3:ital,wght@0,300..700;1,300..600&amp;family=Style+Script&amp;display=swap"
    rel="stylesheet">
  <link rel="stylesheet" href="assets/css/main.css">
  <script src="assets/js/site.js" defer></script>
  <link rel="stylesheet" href="assets/css/starter.css">
</head>

<body data-page="starter">
  <div class="st-progress" aria-hidden="true">
    <div class="st-progress-fill"></div>
  </div>

  <div data-site-header></div>

  <main id="main">
    <!-- SECTION 1: KINETIC ATELIER HERO + LAYERED SPOTLIGHT STAGE -->
    <section class="st-hero">
      <div class="st-hero-orb" aria-hidden="true"></div>
      <div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="index.jsp">Home</a>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <use href="#i-chevron-right"></use>
          </svg>
          <span>Start here</span>
        </nav>

        <div class="st-hero-grid">
          <div class="st-hero-copy">
            <span class="st-script">your calm beginning</span>
            <h1>
              Start your
              <em class="st-ink-word">first page</em>
              with confidence.
            </h1>

            <div class="st-hero-actions">
              <a class="btn btn-primary" href="#workshop">Pick your practice
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-arrow"></use>
                </svg>
              </a>
              <a class="btn btn-ghost" href="#budgets">Open Budget Builder</a>
            </div>
          </div>

          <div class="st-accordion" data-accordion role="region" aria-label="Featured beginner picks">
            <figure class="st-acc-panel is-open" data-acc-panel="0" tabindex="0">
              <img src="assets/img/products/monochrome-swatch-memos.jpg" width="736" height="978" fetchpriority="high"
                alt="Flatlay of cream, taupe, and charcoal sticky notes and swatch cards.">
              <div class="st-acc-scrim" aria-hidden="true"></div>
              <figcaption class="st-acc-content">
                <div class="st-acc-head">
                  <h3>Monochrome Memo &amp;<br>Swatch Pad Set</h3>
                </div>
                <div class="st-acc-foot">
                  <p class="st-acc-note">Warm neutral sticky notes, dot stickers, and swatch cards for calm journaling.</p>
                  <span class="p">Tk. 380</span>
                </div>
              </figcaption>
              <span class="st-acc-bar" aria-hidden="true"></span>
            </figure>

            <figure class="st-acc-panel" data-acc-panel="1" tabindex="0">
              <img src="assets/img/products/playlist-gouache-12.jpg" width="728" height="728"
                alt="White gift box of twelve Playlist gouache tubes with a fine brush.">
              <div class="st-acc-scrim" aria-hidden="true"></div>
              <figcaption class="st-acc-content">
                <div class="st-acc-head">
                  <h3>Playlist Gouache Paint Tubes</h3>
                </div>
                <div class="st-acc-foot">
                  <p class="st-acc-note">Matte gouache tubes re-wet cleanly with water so dried mistakes lift off easily.</p>
                  <span class="p">Tk. 1,250</span>
                </div>
              </figcaption>
              <span class="st-acc-bar" aria-hidden="true"></span>
            </figure>

            <figure class="st-acc-panel" data-acc-panel="2" tabindex="0">
              <img src="assets/img/products/zip-pouches.jpg" width="736" height="736"
                alt="Black and cream corduroy zip pouches with NAMI labels and wrist straps.">
              <div class="st-acc-scrim" aria-hidden="true"></div>
              <figcaption class="st-acc-content">
                <div class="st-acc-head">
                  <h3>NAMI Zip Pouch Duo</h3>
                </div>
                <div class="st-acc-foot">
                  <p class="st-acc-note">Two corduroy zip pouches &mdash; black and cream &mdash; to keep starter pens tidy.</p>
                  <span class="p">Tk. 450</span>
                </div>
              </figcaption>
              <span class="st-acc-bar" aria-hidden="true"></span>
            </figure>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 2: INTERACTIVE PAPER & TOOL SIMULATOR LAB -->
    <section class="st-sec st-sec--cream" id="lab" data-chapter="lab">
      <div class="wrap">
        <header class="st-sec-head reveal">
          <div>
            <h2>Test the labels before you spend your money.</h2>
          </div>
          <p class="st-sec-note">Slide paper weight, click pencil hardness, compare dry times, or test paint feel below-
            see how packaging numbers convert to real pages.</p>
        </header>

        <div class="st-lab-shell reveal">
          <div class="st-lab-bar" role="tablist" aria-label="Simulator modes">
            <button class="st-lab-btn" type="button" role="tab" aria-selected="true" data-lab-tab="gsm"><span>01</span>
              Paper GSM Simulator</button>
            <button class="st-lab-btn" type="button" role="tab" aria-selected="false" tabindex="-1"
              data-lab-tab="pencil"><span>02</span> Pencil Grades (2H&ndash;8B)</button>
            <button class="st-lab-btn" type="button" role="tab" aria-selected="false" tabindex="-1"
              data-lab-tab="ink"><span>03</span> Pen &amp; Ink Dry-Time</button>
            <button class="st-lab-btn" type="button" role="tab" aria-selected="false" tabindex="-1"
              data-lab-tab="paint"><span>04</span> Paint Feel Comparator</button>
          </div>

          <!-- Lab 1: Paper GSM -->
          <div class="st-lab-panel" role="tabpanel" data-lab-panel="gsm">
            <div class="st-lab-grid">
              <div class="st-lab-controls">
                <div class="st-gsm-top">
                  <div class="st-chips-row">
                    <button class="st-opt-chip" type="button" data-gsm-opt="0" aria-pressed="false">80 gsm</button>
                    <button class="st-opt-chip" type="button" data-gsm-opt="1" aria-pressed="false">130 gsm</button>
                    <button class="st-opt-chip" type="button" data-gsm-opt="2" aria-pressed="true">160 gsm</button>
                    <button class="st-opt-chip" type="button" data-gsm-opt="3" aria-pressed="false">300 gsm</button>
                  </div>
                  <strong class="st-gsm-readout" data-gsm-readout>160 gsm</strong>
                </div>
                <h3 data-gsm-title>All-round sketch pad</h3>
                <p class="st-lab-desc" data-gsm-desc>Sturdy enough for repeated graphite erasing, crisp pigment
                  fineliners, and pastel markers with barely any show-through.</p>
                <p class="st-verdict-note" data-gsm-rule><strong>Best for first-timers:</strong> Pick 130&ndash;160 gsm
                  if you want one book that handles daily pencils and brush pens cleanly.</p>
              </div>

              <div class="st-lab-preview">
                <div class="st-sheet-meter">
                  <div class="st-sheet-label">
                    <span>Simulated sheet thickness</span>
                    <span data-gsm-badge>Medium-heavyweight</span>
                  </div>
                  <div class="st-sheet-stage">
                    <div class="st-sheet-bar" data-gsm-bar style="height: 28px;"></div>
                  </div>
                </div>

                <div class="st-metric-list">
                  <div class="st-metric-row">
                    <div class="st-metric-head">
                      <strong>0.5 mm Gel Pen</strong>
                      <span class="st-metric-badge st-metric-badge--ok" data-gsm-gel-tag>Crisp &amp; clean</span>
                    </div>
                    <div class="st-bar-track">
                      <div class="st-bar-fill" data-gsm-gel-bar style="--bar-w: 96%;"></div>
                    </div>
                  </div>

                  <div class="st-metric-row">
                    <div class="st-metric-head">
                      <strong>Water-Based Brush Pen</strong>
                      <span class="st-metric-badge st-metric-badge--ok" data-gsm-brush-tag>Zero bleed</span>
                    </div>
                    <div class="st-bar-track">
                      <div class="st-bar-fill" data-gsm-brush-bar style="--bar-w: 92%;"></div>
                    </div>
                  </div>

                  <div class="st-metric-row">
                    <div class="st-metric-head">
                      <strong>Watercolour Wash</strong>
                      <span class="st-metric-badge st-metric-badge--mid" data-gsm-wc-tag>Light dry coats only</span>
                    </div>
                    <div class="st-bar-track">
                      <div class="st-bar-fill" data-gsm-wc-bar style="--bar-w: 62%;"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Lab 2: Pencil Grades -->
          <div class="st-lab-panel" role="tabpanel" data-lab-panel="pencil" hidden>
            <div class="st-lab-grid">
              <div class="st-lab-controls">
                <span class="eyebrow">Pick a graphite grade</span>
                <div class="st-chips-row">
                  <button class="st-opt-chip" type="button" data-pen-opt="2H" aria-pressed="false">2H</button>
                  <button class="st-opt-chip" type="button" data-pen-opt="HB" aria-pressed="true">HB</button>
                  <button class="st-opt-chip" type="button" data-pen-opt="2B" aria-pressed="false">2B</button>
                  <button class="st-opt-chip" type="button" data-pen-opt="4B" aria-pressed="false">4B</button>
                  <button class="st-opt-chip" type="button" data-pen-opt="6B" aria-pressed="false">6B</button>
                  <button class="st-opt-chip" type="button" data-pen-opt="8B" aria-pressed="false">8B</button>
                </div>
                <h3 data-pen-title>HB &mdash; Everyday outline sweet spot</h3>
                <p class="st-lab-desc" data-pen-desc>Balanced clay and graphite: dark enough to read comfortably, firm
                  enough to hold a sharp point while you map shapes.</p>
                <p class="st-verdict-note" data-pen-rule><strong>Start here tip:</strong> HB + 2B + 4B gives you crisp
                  lines, soft mid-tones, and rich shadows without confusing twelve barrels.</p>
              </div>

              <div class="st-lab-preview">
                <div class="st-stroke-canvas">
                  <div class="st-sheet-label">
                    <span>Live graphite mark preview</span>
                    <span data-pen-label>Grade HB</span>
                  </div>
                  <svg class="st-stroke-svg" viewBox="0 0 360 68" fill="none">
                    <path class="st-stroke-path" data-pen-path d="M12 46 C 72 16, 128 54, 188 26 S 292 48, 348 22"
                      stroke="#523449" stroke-opacity="0.62" stroke-width="5" stroke-linecap="round" />
                  </svg>
                </div>

                <div class="st-metric-list">
                  <div class="st-metric-row">
                    <div class="st-metric-head"><strong>Mark Darkness</strong><span
                        class="st-metric-badge st-metric-badge--mid" data-pen-dark-txt>Medium</span></div>
                    <div class="st-bar-track">
                      <div class="st-bar-fill" data-pen-dark-bar style="--bar-w: 48%;"></div>
                    </div>
                  </div>
                  <div class="st-metric-row">
                    <div class="st-metric-head"><strong>Clean Erasability</strong><span
                        class="st-metric-badge st-metric-badge--ok" data-pen-erase-txt>Easy lift</span></div>
                    <div class="st-bar-track">
                      <div class="st-bar-fill" data-pen-erase-bar style="--bar-w: 84%;"></div>
                    </div>
                  </div>
                  <div class="st-metric-row">
                    <div class="st-metric-head"><strong>Hand Smudge Risk</strong><span
                        class="st-metric-badge st-metric-badge--ok" data-pen-smudge-txt>Low</span></div>
                    <div class="st-bar-track">
                      <div class="st-bar-fill" data-pen-smudge-bar style="--bar-w: 24%;"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Lab 3: Pen & Ink -->
          <div class="st-lab-panel" role="tabpanel" data-lab-panel="ink" hidden>
            <div class="st-lab-grid">
              <div class="st-lab-controls">
                <span class="eyebrow">Compare ink types</span>
                <div class="st-chips-row">
                  <button class="st-opt-chip" type="button" data-ink-opt="gel" aria-pressed="true">0.5 mm Gel
                    Pen</button>
                  <button class="st-opt-chip" type="button" data-ink-opt="pigment" aria-pressed="false">Pigment
                    Fineliner</button>
                  <button class="st-opt-chip" type="button" data-ink-opt="brush" aria-pressed="false">Water Brush
                    Pen</button>
                </div>
                <h3 data-ink-title>0.5 mm Gel Pen &mdash; Smooth journal writer</h3>
                <p class="st-lab-desc" data-ink-desc>Effortless daily writing ink that never scratches. Let strokes
                  pause 3 seconds before swiping a highlighter across them.</p>
                <p class="st-verdict-note" data-ink-rule><strong>Under watercolour?</strong> Pair watercolour pans with
                  a waterproof Pigment Fineliner &mdash; water melts standard gel ink.</p>
              </div>

              <div class="st-lab-preview">
                <div class="st-stroke-canvas">
                  <div class="st-sheet-label">
                    <span>Nib behaviour &amp; dry speed</span>
                    <span data-ink-dry>Dries ~2.5s</span>
                  </div>
                  <svg class="st-stroke-svg" viewBox="0 0 360 68" fill="none">
                    <path class="st-stroke-path" data-ink-path
                      d="M16 48 C 68 18, 122 52, 182 28 C 234 10, 286 52, 344 20" stroke="#68465f" stroke-width="3.2"
                      stroke-linecap="round" />
                  </svg>
                </div>

                <div class="st-metric-list">
                  <div class="st-metric-row">
                    <div class="st-metric-head"><strong>Highlighter Safety</strong><span
                        class="st-metric-badge st-metric-badge--mid" data-ink-hl-txt>Wait 3s first</span></div>
                    <div class="st-bar-track">
                      <div class="st-bar-fill" data-ink-hl-bar style="--bar-w: 64%;"></div>
                    </div>
                  </div>
                  <div class="st-metric-row">
                    <div class="st-metric-head"><strong>Watercolour Resistance</strong><span
                        class="st-metric-badge st-metric-badge--no" data-ink-water-txt>Smears if wet</span></div>
                    <div class="st-bar-track">
                      <div class="st-bar-fill" data-ink-water-bar style="--bar-w: 22%;"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Lab 4: Beginner Paint Feel -->
          <div class="st-lab-panel" role="tabpanel" data-lab-panel="paint" hidden>
            <div class="st-lab-grid">
              <div class="st-lab-controls">
                <span class="eyebrow">Choose your colour pace</span>
                <div class="st-chips-row">
                  <button class="st-opt-chip" type="button" data-pnt-opt="crayon" aria-pressed="true">Wax &amp; Oil
                    Pastels</button>
                  <button class="st-opt-chip" type="button" data-pnt-opt="gouache" aria-pressed="false">Watercolour
                    &amp; Gouache</button>
                  <button class="st-opt-chip" type="button" data-pnt-opt="acrylic" aria-pressed="false">Matte
                    Acrylic</button>
                </div>
                <h3 data-pnt-title>Wax &amp; Oil Pastels &mdash; Zero setup colour</h3>
                <p class="st-lab-desc" data-pnt-desc>Pick up a stick and fill warm botanical blocks right onto cartridge
                  paper &mdash; no water jar, palette rinsing, or drying wait.</p>
                <p class="st-verdict-note" data-pnt-rule><strong>Day-1 desk trick:</strong> Layer light shades first and
                  soften sharp edges with a folded fingertip or paper stump.</p>
              </div>

              <div class="st-lab-preview">
                <div class="st-swatch-stage" data-pnt-stage>
                  <span class="st-swatch-blob" data-pnt-s1 style="background: #e8b4b8;"></span>
                  <span class="st-swatch-blob" data-pnt-s2 style="background: #c77d83;"></span>
                  <span class="st-swatch-blob" data-pnt-s3 style="background: #68465f;"></span>
                </div>

                <div class="st-metric-list">
                  <div class="st-metric-row">
                    <div class="st-metric-head"><strong>Instant Setup Speed</strong><span
                        class="st-metric-badge st-metric-badge--ok" data-pnt-setup-txt>Open &amp; go</span></div>
                    <div class="st-bar-track">
                      <div class="st-bar-fill" data-pnt-setup-bar style="--bar-w: 98%;"></div>
                    </div>
                  </div>
                  <div class="st-metric-row">
                    <div class="st-metric-head"><strong>Fixing Mistakes</strong><span
                        class="st-metric-badge st-metric-badge--ok" data-pnt-fix-txt>Easy over-layer</span></div>
                    <div class="st-bar-track">
                      <div class="st-bar-fill" data-pnt-fix-bar style="--bar-w: 78%;"></div>
                    </div>
                  </div>
                  <div class="st-metric-row">
                    <div class="st-metric-head"><strong>Clean-Up Effort</strong><span
                        class="st-metric-badge st-metric-badge--ok" data-pnt-clean-txt>Zero water mess</span></div>
                    <div class="st-bar-track">
                      <div class="st-bar-fill" data-pnt-clean-bar style="--bar-w: 96%;"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 3: INTERACTIVE DAY-1 PRACTICE STUDIO -->
    <section class="st-sec st-sec--paper" id="workshop" data-chapter="workshop">
      <div class="wrap">
        <header class="st-sec-head reveal">
          <div>
            <h2>Choose a practice &mdash; tick off Day 1 as you go.</h2>
          </div>
          <p class="st-sec-note">Switch between four beginner tracks, check off the three first-sitting drills, and see
            three matched pieces doing distinct jobs on your desk.</p>
        </header>

        <div class="st-work-tabs-wrap reveal" role="tablist" aria-label="Beginner practices" data-work-tabs>
          <span class="st-glider" aria-hidden="true" data-work-glider></span>
          <button class="st-tab" type="button" role="tab" id="tab-sketch" aria-selected="true"
            aria-controls="panel-sketch" data-st-tab="sketch">
            <span>01</span> Pencil &amp; Sketching
          </button>
          <button class="st-tab" type="button" role="tab" id="tab-paint" aria-selected="false"
            aria-controls="panel-paint" tabindex="-1" data-st-tab="paint">
            <span>02</span> Acrylic &amp; Painting
          </button>
          <button class="st-tab" type="button" role="tab" id="tab-journal" aria-selected="false"
            aria-controls="panel-journal" tabindex="-1" data-st-tab="journal">
            <span>03</span> Daily Journaling
          </button>
          <button class="st-tab" type="button" role="tab" id="tab-letter" aria-selected="false"
            aria-controls="panel-letter" tabindex="-1" data-st-tab="letter">
            <span>04</span> Brush Pens &amp; Lettering
          </button>
        </div>

        <!-- Panel 1: Sketching -->
        <div class="st-work-panel" role="tabpanel" id="panel-sketch" aria-labelledby="tab-sketch"
          data-st-panel="sketch">
          <div class="st-work-grid">
            <article class="st-howto-card">
              <div class="st-howto-top">
                <span class="st-feel-tag">Zero mess &middot; Light setup</span>
                <span class="st-step-badge" data-step-count>0 / 3 steps checked</span>
              </div>
              <h3>Starting with graphite &amp; paper.</h3>
              <p class="st-howto-why">Graphite builds hand confidence faster than colour because you only think about
                shape and light-versus-dark values &mdash; tap each step to track your first sitting.</p>
              <ol class="st-steps-list">
                <li>
                  <button class="st-step-btn" type="button" data-step-check aria-pressed="false">
                    <span class="st-step-n"><span class="st-n-txt">01</span><svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-check"></use>
                      </svg></span>
                    <span>
                      <h4>Relax your grip mid-barrel</h4>
                      <p>Hold your HB pencil halfway up like a butter knife for light guidelines; choke near the tip
                        only for crisp edges.</p>
                    </span>
                  </button>
                </li>
                <li>
                  <button class="st-step-btn" type="button" data-step-check aria-pressed="false">
                    <span class="st-step-n"><span class="st-n-txt">02</span><svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-check"></use>
                      </svg></span>
                    <span>
                      <h4>Fill a 5-box tonal value bar</h4>
                      <p>Draw five squares: leave square 1 paper-white, tap square 2 lightly with HB, build 2B
                        mid-tones, and finish dark with 4B.</p>
                    </span>
                  </button>
                </li>
                <li>
                  <button class="st-step-btn" type="button" data-step-check aria-pressed="false">
                    <span class="st-step-n"><span class="st-n-txt">03</span><svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-check"></use>
                      </svg></span>
                    <span>
                      <h4>Protect soft graphite pages</h4>
                      <p>Fold the top spiral back cleanly and slip a spare tissue sheet over dark 6B drawings before
                        slipping the pad into a tote.</p>
                    </span>
                  </button>
                </li>
              </ol>
              <p class="st-skip-box"><strong>Mistake to skip:</strong> Pressing hard with HB right away carves shiny
                dents into paper that refuse to erase.</p>
              <a class="link-arrow st-clean-link" href="collection.jsp?cat=sketching&amp;level=beginner">Browse
                beginner sketching supplies
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-arrow"></use>
                </svg>
              </a>
            </article>

            <div class="st-trio">
              <article class="st-trio-item">
                <div class="st-trio-thumb">
                  <img src="assets/img/products/chiisen-a5-sketch-pad.jpg" width="736" height="920" loading="lazy"
                    alt="A5 spiral CHIISEN sketch pad with architectural ink sketch cover.">
                </div>
                <div class="st-trio-body">
                  <span class="st-trio-role">Role 01 &middot; The Surface</span>
                  <h4>CHIISEN A5 Spiral Sketch Pad &mdash; 160 gsm</h4>
                  <p class="st-trio-tip"><strong>How to use it:</strong> Test grades in the upper margin first &mdash;
                    160 gsm holds tooth for layered graphite and repeated erasing without fuzzing.</p>
                  <div class="st-trio-foot">
                    <span class="price">Tk. 420</span>
                    <button class="add-btn" type="button" data-add
                      data-name="CHIISEN A5 Spiral Sketch Pad â€” 160 gsm">Add
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-plus"></use>
                      </svg>
                    </button>
                  </div>
                </div>
              </article>

              <article class="st-trio-item">
                <div class="st-trio-thumb">
                  <img src="assets/img/products/black-graphite-pencils.jpg" width="736" height="980" loading="lazy"
                    alt="Twelve matte black pre-sharpened graphite sketching pencils lined up.">
                </div>
                <div class="st-trio-body">
                  <span class="st-trio-role">Role 02 &middot; The Main Tool</span>
                  <h4>Matte Black Sketching Pencils &mdash; Set of 12</h4>
                  <p class="st-trio-tip"><strong>How to use it:</strong> Keep HB, 2B, and 4B side by side on your desk;
                    layer light to dark instead of juggling all 12 pencils at once.</p>
                  <div class="st-trio-foot">
                    <span class="price">Tk. 580</span>
                    <button class="add-btn" type="button" data-add
                      data-name="Matte Black Sketching Pencils â€” Set of 12">Add
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-plus"></use>
                      </svg>
                    </button>
                  </div>
                </div>
              </article>

              <article class="st-trio-item">
                <div class="st-trio-thumb">
                  <img src="assets/img/products/sharpener.jpg" width="736" height="1104" loading="lazy"
                    alt="Minimalist cream square pencil sharpener surrounded by fresh cedar wood shavings.">
                </div>
                <div class="st-trio-body">
                  <span class="st-trio-role">Role 03 &middot; The Helper</span>
                  <h4>Minimalist Pocket Sharpener &mdash; Cream</h4>
                  <p class="st-trio-tip"><strong>How to use it:</strong> Turn gently rather than twisting hard so soft
                    4B&ndash;6B cores sharpen cleanly with zero snap inside the wood.</p>
                  <div class="st-trio-foot">
                    <span class="price">Tk. 180</span>
                    <button class="add-btn" type="button" data-add data-name="Minimalist Pocket Sharpener">Add
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-plus"></use>
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>

        <!-- Panel 2: Painting -->
        <div class="st-work-panel" role="tabpanel" id="panel-paint" aria-labelledby="tab-paint" data-st-panel="paint"
          hidden>
          <div class="st-work-grid">
            <article class="st-howto-card">
              <div class="st-howto-top">
                <span class="st-feel-tag">Forgiving layers &middot; Dries fast</span>
                <span class="st-step-badge" data-step-count>0 / 3 steps checked</span>
              </div>
              <h3>Starting with pastel acrylic &amp; primed panels.</h3>
              <p class="st-howto-why">Acrylic dries opaque in five minutes, so any stray brushstroke vanishes cleanly
                under your next coat &mdash; check each step as you paint.</p>
              <ol class="st-steps-list">
                <li>
                  <button class="st-step-btn" type="button" data-step-check aria-pressed="false">
                    <span class="st-step-n"><span class="st-n-txt">01</span><svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-check"></use>
                      </svg></span>
                    <span>
