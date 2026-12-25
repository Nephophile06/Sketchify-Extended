<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Start here — Sketchify</title>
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
                      data-name="CHIISEN A5 Spiral Sketch Pad — 160 gsm">Add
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
                      data-name="Matte Black Sketching Pencils — Set of 12">Add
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
                      <h4>Keep a water jar &amp; blot tissue</h4>
                      <p>Fold a dry kitchen tissue next to clean rinse water so bristles blot damp, never dripping wet,
                        before touching paint.</p>
                    </span>
                  </button>
                </li>
                <li>
                  <button class="st-step-btn" type="button" data-step-check aria-pressed="false">
                    <span class="st-step-n"><span class="st-n-txt">02</span><svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-check"></use>
                      </svg></span>
                    <span>
                      <h4>Block big shapes before details</h4>
                      <p>Cover sky or background with the 1-inch wash brush, wait 5 minutes to touch-dry, then add clean
                        petals with a fine round.</p>
                    </span>
                  </button>
                </li>
                <li>
                  <button class="st-step-btn" type="button" data-step-check aria-pressed="false">
                    <span class="st-step-n"><span class="st-n-txt">03</span><svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-check"></use>
                      </svg></span>
                    <span>
                      <h4>Wash brushes immediately</h4>
                      <p>Swirl synthetic bristles in lukewarm water right after finishing and rest them flat &mdash;
                        dried acrylic glues bristles stiff.</p>
                    </span>
                  </button>
                </li>
              </ol>
              <p class="st-skip-box"><strong>Mistake to skip:</strong> Skipping the blot tissue floods paint with water,
                turning velvety matte acrylic thin and streaky.</p>
              <a class="link-arrow st-clean-link" href="collection.jsp?cat=painting&amp;level=beginner">Browse beginner
                painting supplies
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-arrow"></use>
                </svg>
              </a>
            </article>

            <div class="st-trio">
              <article class="st-trio-item">
                <div class="st-trio-thumb tone-2">
                  <img src="assets/img/products/canvas-panels.jpg" width="600" height="600" loading="lazy"
                    alt="Six blank white cotton canvas panels stacked on a wooden table.">
                </div>
                <div class="st-trio-body">
                  <span class="st-trio-role">Role 01 &middot; The Surface</span>
                  <h4>Cotton Canvas Panels &mdash; Set of 6</h4>
                  <p class="st-trio-tip"><strong>How to use it:</strong> Pre-primed cotton boards stay completely flat
                    with zero warping &mdash; six panels keep practice pressure low.</p>
                  <div class="st-trio-foot">
                    <span class="price">Tk. 1,150</span>
                    <button class="add-btn" type="button" data-add data-name="Cotton Canvas Panels">Add
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-plus"></use>
                      </svg>
                    </button>
                  </div>
                </div>
              </article>

              <article class="st-trio-item">
                <div class="st-trio-thumb">
                  <img src="assets/img/products/pastel-acrylic-jars-6.jpg" width="736" height="1103" loading="lazy"
                    alt="Six open glass jars of peach, orange, mint, and yellow acrylic paint.">
                </div>
                <div class="st-trio-body">
                  <span class="st-trio-role">Role 02 &middot; The Main Tool</span>
                  <h4>Matte Pastel Acrylic Jars &mdash; Set of 6</h4>
                  <p class="st-trio-tip"><strong>How to use it:</strong> Spoon coin-sized dabs onto a ceramic plate and
                    tighten jar lids right away so wide jars stay creamy.</p>
                  <div class="st-trio-foot">
                    <span class="price">Tk. 950</span>
                    <button class="add-btn" type="button" data-add data-name="Matte Pastel Acrylic Jars — Set of 6">Add
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-plus"></use>
                      </svg>
                    </button>
                  </div>
                </div>
              </article>

              <article class="st-trio-item">
                <div class="st-trio-thumb tone-2">
                  <img src="assets/img/products/himi-brushes.jpg" width="736" height="736" loading="lazy"
                    alt="Five matte dove-grey HIMI flat and round synthetic brushes lined diagonally.">
                </div>
                <div class="st-trio-body">
                  <span class="st-trio-role">Role 03 &middot; The Helper</span>
                  <h4>HIMI Gouache &amp; Wash Brushes &mdash; Set of 5</h4>
                  <p class="st-trio-tip"><strong>How to use it:</strong> Use the 1&quot; flat for background washes, No.
                    12 for crisp shapes, and Nos. 3&ndash;7 rounds for fine stems.</p>
                  <div class="st-trio-foot">
                    <span class="price">Tk. 950</span>
                    <button class="add-btn" type="button" data-add data-name="HIMI Gouache Brushes">Add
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

        <!-- Panel 3: Journaling -->
        <div class="st-work-panel" role="tabpanel" id="panel-journal" aria-labelledby="tab-journal"
          data-st-panel="journal" hidden>
          <div class="st-work-grid">
            <article class="st-howto-card">
              <div class="st-howto-top">
                <span class="st-feel-tag">10 minutes a day &middot; Anywhere</span>
                <span class="st-step-badge" data-step-count>0 / 3 steps checked</span>
              </div>
              <h3>Starting a calm daily journal habit.</h3>
              <p class="st-howto-why">Two muted ink shades plus repositionable sticky tabs cure blank-page perfectionism
                &mdash; try these three simple steps on evening one.</p>
              <ol class="st-steps-list">
                <li>
                  <button class="st-step-btn" type="button" data-step-check aria-pressed="false">
                    <span class="st-step-n"><span class="st-n-txt">01</span><svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-check"></use>
                      </svg></span>
                    <span>
                      <h4>Turn page one into an ink test</h4>
                      <p>Leave the very first leaf for testing new pens and markers so spread two opens completely
                        pressure-free.</p>
                    </span>
                  </button>
                </li>
                <li>
                  <button class="st-step-btn" type="button" data-step-check aria-pressed="false">
                    <span class="st-step-n"><span class="st-n-txt">02</span><svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-check"></use>
                      </svg></span>
                    <span>
                      <h4>Pair one dark pen &amp; one soft accent</h4>
                      <p>Write body notes in dark slate or taupe and highlight dates or small headers in blush or sky
                        blue for instant clarity.</p>
                    </span>
                  </button>
                </li>
                <li>
                  <button class="st-step-btn" type="button" data-step-check aria-pressed="false">
                    <span class="st-step-n"><span class="st-n-txt">03</span><svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-check"></use>
                      </svg></span>
                    <span>
                      <h4>Keep temporary lists on movable tabs</h4>
                      <p>Stick errands onto reusable flags inside the front flap instead of filling bound journal
                        spreads with crossed-out chores.</p>
                    </span>
                  </button>
                </li>
              </ol>
              <p class="st-skip-box"><strong>Mistake to skip:</strong> Drawing giant 30-day trackers on night one
                &mdash; a date stamp and three honest lines builds the habit faster.</p>
              <a class="link-arrow st-clean-link" href="collection.jsp?cat=notebooks&amp;level=beginner">Browse
                beginner notebooks
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-arrow"></use>
                </svg>
              </a>
            </article>

            <div class="st-trio">
              <article class="st-trio-item">
                <div class="st-trio-thumb">
                  <img src="assets/img/products/oatmeal-linen-journal.jpg" width="736" height="1308" loading="lazy"
                    alt="Textured oatmeal woven linen hardcover journal with black ribbon bookmark.">
                </div>
                <div class="st-trio-body">
                  <span class="st-trio-role">Role 01 &middot; The Surface</span>
                  <h4>Oatmeal Woven Linen Journal</h4>
                  <p class="st-trio-tip"><strong>How to use it:</strong> Flex covers gently along the spine before
                    writing so spreads lie relaxed and bookmark tonight with the ribbon.</p>
                  <div class="st-trio-foot">
                    <span class="price">Tk. 790</span>
                    <button class="add-btn" type="button" data-add data-name="Oatmeal Woven Linen Journal">Add
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-plus"></use>
                      </svg>
                    </button>
                  </div>
                </div>
              </article>

              <article class="st-trio-item">
                <div class="st-trio-thumb">
                  <img src="assets/img/products/neutral-gel-pens-4.jpg" width="560" height="560" loading="lazy"
                    alt="Four pastel Morandi matte gel pens lined up on white paper.">
                </div>
                <div class="st-trio-body">
                  <span class="st-trio-role">Role 02 &middot; The Main Tool</span>
                  <h4>Morandi Matte Gel Pens &mdash; Set of 4</h4>
                  <p class="st-trio-tip"><strong>How to use it:</strong> Crisp 0.5 mm ink keeps handwriting airy without
                    soaking thin spreads &mdash; pause 2 seconds before closing the book.</p>
                  <div class="st-trio-foot">
                    <span class="price">Tk. 240</span>
                    <button class="add-btn" type="button" data-add data-name="Morandi Matte Gel Pens — Set of 4">Add
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-plus"></use>
                      </svg>
                    </button>
                  </div>
                </div>
              </article>

              <article class="st-trio-item">
                <div class="st-trio-thumb tone-2">
                  <img src="assets/img/products/weekly-index-tabs-book.jpg" width="736" height="736" loading="lazy"
                    alt="Open booklet of warm neutral sticky notes, arch flags, and index tabs.">
                </div>
                <div class="st-trio-body">
                  <span class="st-trio-role">Role 03 &middot; The Helper</span>
                  <h4>Neutral Planner Sticky Tabs Booklet</h4>
                  <p class="st-trio-tip"><strong>How to use it:</strong> Anchor arch tabs along outer page edges for
                    monthly sections and use weekly flags for movable study lists.</p>
                  <div class="st-trio-foot">
                    <span class="price">Tk. 320</span>
                    <button class="add-btn" type="button" data-add data-name="Neutral Planner Sticky Tabs Booklet">Add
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

        <!-- Panel 4: Brush Lettering -->
        <div class="st-work-panel" role="tabpanel" id="panel-letter" aria-labelledby="tab-letter" data-st-panel="letter"
          hidden>
          <div class="st-work-grid">
            <article class="st-howto-card">
              <div class="st-howto-top">
                <span class="st-feel-tag">Rhythm drill &middot; Gift cards</span>
                <span class="st-step-badge" data-step-count>0 / 3 steps checked</span>
              </div>
              <h3>Starting brush lettering without fraying nibs.</h3>
              <p class="st-howto-why">Water-based brush markers create bold calligraphy strokes from sitting one once
                you hold the nib at the right slant on smooth cardstock.</p>
              <ol class="st-steps-list">
                <li>
                  <button class="st-step-btn" type="button" data-step-check aria-pressed="false">
                    <span class="st-step-n"><span class="st-n-txt">01</span><svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-check"></use>
                      </svg></span>
                    <span>
                      <h4>Tilt the marker to 45&deg;</h4>
                      <p>Keep the felt cone leaning gently sideways across the paper instead of pressing vertically
                        straight down onto the delicate point.</p>
                    </span>
                  </button>
                </li>
                <li>
                  <button class="st-step-btn" type="button" data-step-check aria-pressed="false">
                    <span class="st-step-n"><span class="st-n-txt">02</span><svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-check"></use>
                      </svg></span>
                    <span>
                      <h4>Press down, whisper back up</h4>
                      <p>Practise one card of thick pressed downstrokes followed by feather-light upstrokes before
                        joining letters into short words.</p>
                    </span>
                  </button>
                </li>
                <li>
                  <button class="st-step-btn" type="button" data-step-check aria-pressed="false">
                    <span class="st-step-n"><span class="st-n-txt">03</span><svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-check"></use>
                      </svg></span>
                    <span>
                      <h4>Outline dried ink with fineliner</h4>
                      <p>Add a hairline drop shadow down and right with waterproof India ink once dry to turn practice
                        words into finished gift tags.</p>
                    </span>
                  </button>
                </li>
              </ol>
              <p class="st-skip-box"><strong>Mistake to skip:</strong> Drilling brush pens on rough textured cotton
                paper acts like fine sandpaper and splits felt tips early.</p>
              <a class="link-arrow st-clean-link" href="collection.jsp?cat=pens&amp;level=beginner">Browse beginner
                pens &amp; markers
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-arrow"></use>
                </svg>
              </a>
            </article>

            <div class="st-trio">
              <article class="st-trio-item">
                <div class="st-trio-thumb">
                  <img src="assets/img/products/textured-pastel-art-paper.jpg" width="600" height="900" loading="lazy"
                    alt="Eight sheets of textured pastel art paper fanned in muted tones.">
                </div>
                <div class="st-trio-body">
                  <span class="st-trio-role">Role 01 &middot; The Surface</span>
                  <h4>Textured Pastel Art Paper Sheets &mdash; Set of 8</h4>
                  <p class="st-trio-tip"><strong>How to use it:</strong> Cut one sheet into four small A6 cards for gift
                    tags, quote bookmarks, and stress-free brushstroke drills.</p>
                  <div class="st-trio-foot">
                    <span class="price">Tk. 450</span>
                    <button class="add-btn" type="button" data-add data-name="Textured Pastel Art Paper Sheets">Add
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-plus"></use>
                      </svg>
                    </button>
                  </div>
                </div>
              </article>

              <article class="st-trio-item">
                <div class="st-trio-thumb">
                  <img src="assets/img/products/brush-markers.jpg" width="736" height="980" loading="lazy"
                    alt="Pastel and botanical twin-tip water-based brush markers fanned beside vertical colour strokes.">
                </div>
                <div class="st-trio-body">
                  <span class="st-trio-role">Role 02 &middot; The Main Tool</span>
                  <h4>Twin-Tip Water-Based Brush Markers &mdash; Set of 24</h4>
                  <p class="st-trio-tip"><strong>How to use it:</strong> Letter headlines with the soft brush cone,
                    switch ends for fine bullet labels, and store trays flat.</p>
                  <div class="st-trio-foot">
                    <span class="price">Tk. 1,150</span>
                    <button class="add-btn" type="button" data-add data-name="Twin-Tip Water-Based Brush Markers">Add
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <use href="#i-plus"></use>
                      </svg>
                    </button>
                  </div>
                </div>
              </article>

              <article class="st-trio-item">
                <div class="st-trio-thumb tone-2">
                  <img src="assets/img/products/faber-eccentric-fineliners-2.jpg" width="400" height="533"
                    loading="lazy" alt="Two grey Faber-Castell Pitt Artist fineliner pens on white.">
                </div>
                <div class="st-trio-body">
                  <span class="st-trio-role">Role 03 &middot; The Helper</span>
                  <h4>Faber-Castell Pitt Artist Pens &mdash; Duo</h4>
                  <p class="st-trio-tip"><strong>How to use it:</strong> Hold upright for shadows and botanical frames
                    &mdash; waterproof India ink never smears beside damp colour.</p>
                  <div class="st-trio-foot">
                    <span class="price">Tk. 450</span>
                    <button class="add-btn" type="button" data-add data-name="Faber-Castell Pitt Artist Pens — Duo">Add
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
      </div>
    </section>

    <!-- SECTION 4: INTERACTIVE LIVE BUDGET DESK BUILDER -->
    <section class="st-sec st-sec--blush" id="budgets" data-chapter="budgets">
      <div class="wrap">
        <header class="st-sec-head reveal">
          <div>
            <h2>Slide your budget &mdash;<br>build your basket live.</h2>
          </div>
          <p class="st-sec-note">Drag the ceiling slider to filter baskets, or untick any item inside to update its live total before adding to bag.</p>
        </header>

        <div class="st-budget-controls reveal">
          <div class="st-budget-slider-box">
            <div class="st-range-head">
              <strong data-budget-ceiling>Up to Tk. 1,600</strong>
            </div>
            <input class="st-range" type="range" min="700" max="2500" step="50" value="1600"
              aria-label="Filter baskets by maximum budget" data-budget-slider>
          </div>

          <div class="st-chips-row" role="group" aria-label="Quick budget presets">
            <button class="st-opt-chip" type="button" data-budget-snap="800" aria-pressed="false">Under Tk. 800</button>
            <button class="st-opt-chip" type="button" data-budget-snap="1600" aria-pressed="true">Up to Tk.
              1,600</button>
            <button class="st-opt-chip" type="button" data-budget-snap="2500" aria-pressed="false">Up to Tk.
              2,500</button>
            <button class="st-opt-chip" type="button" data-budget-snap="9999" aria-pressed="false">Show all</button>
          </div>
        </div>

        <div class="st-budget-grid reveal">
          <!-- Basket 1 -->
          <article class="st-budget-card is-in-budget" data-budget-card>
            <div class="st-budget-head">
              <div class="st-budget-badges">
                <span class="st-tier-pill">Tier 01 &middot; Under Tk. 800</span>
                <span class="st-fit-pill" data-fit-badge>Fits your budget</span>
              </div>
              <h3>The Pocket Desk Starter</h3>
              <p>For low-budget starters who want neat daily planning, smooth gel ink, and zero blank-book hesitation.
              </p>
            </div>

            <div class="st-basket-list">
              <div class="st-basket-row" data-basket-row>
                <input class="st-b-check" type="checkbox" checked data-basket-check data-item-price="320"
                  aria-label="Include Daily To-Do Notepad">
                <div class="st-basket-thumb">
                  <img src="assets/img/products/daily-notepad.jpg" width="499" height="499" loading="lazy"
                    alt="Blush pink tear-off to-do notepad with a pen resting across it.">
                </div>
                <div class="st-basket-info">
                  <strong>Daily To-Do Notepad &mdash; Blush</strong>
                  <span>Tear-off grid keeps first pages light</span>
                </div>
                <div class="st-basket-right">
                  <span class="p">Tk. 320</span>
                  <button class="st-mini-add" type="button" data-add data-name="Daily To-Do Notepad"
                    aria-label="Add Daily To-Do Notepad to bag">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <use href="#i-plus"></use>
                    </svg>
                  </button>
                </div>
              </div>

              <div class="st-basket-row" data-basket-row>
                <input class="st-b-check" type="checkbox" checked data-basket-check data-item-price="220"
                  aria-label="Include Botanical Olive and Cream Gel Pens">
                <div class="st-basket-thumb tone-2">
                  <img src="assets/img/products/sage-cream-gel-pens-2.jpg" width="736" height="735" loading="lazy"
                    alt="Two minimalist gel pens in deep olive green and cream on a sage background.">
                </div>
                <div class="st-basket-info">
                  <strong>Botanical Olive &amp; Cream Gel Pens &mdash; Duo</strong>
                  <span>Soft-grip 0.5 mm daily writers</span>
                </div>
                <div class="st-basket-right">
                  <span class="p">Tk. 220</span>
                  <button class="st-mini-add" type="button" data-add
                    data-name="Botanical Olive &amp; Cream Gel Pens — Duo"
                    aria-label="Add Botanical Olive and Cream Gel Pens to bag">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <use href="#i-plus"></use>
                    </svg>
                  </button>
                </div>
              </div>

              <div class="st-basket-row" data-basket-row>
                <input class="st-b-check" type="checkbox" checked data-basket-check data-item-price="240"
                  aria-label="Include Folder-Tab Sticky Notes">
                <div class="st-basket-thumb tone-2">
                  <img src="assets/img/products/folder-index-sticky-notes.jpg" width="735" height="727" loading="lazy"
                    alt="Two folder-shaped sticky note pads in butter cream and periwinkle blue.">
                </div>
                <div class="st-basket-info">
                  <strong>Folder-Tab Sticky Notes &mdash; Set of 2</strong>
                  <span>Dividers &amp; movable page reminders</span>
                </div>
                <div class="st-basket-right">
                  <span class="p">Tk. 240</span>
                  <button class="st-mini-add" type="button" data-add data-name="Folder-Tab Sticky Notes — Set of 2"
                    aria-label="Add Folder-Tab Sticky Notes to bag">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <use href="#i-plus"></use>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div class="st-basket-foot">
              <div class="st-basket-total">
                <span data-basket-count-label>3 matched pieces</span>
                <strong data-basket-total>Tk. 780</strong>
              </div>
              <div class="st-deliv-track" aria-hidden="true">
                <div class="st-deliv-fill" data-deliv-fill style="--bar-w: 31%;"></div>
              </div>
              <p class="st-basket-note" data-deliv-note>Light everyday spend &mdash; add Tk. 1,720 more for free
                delivery.</p>
              <div class="st-basket-actions">
                <button class="btn btn-primary" type="button" data-add-bundle="The Pocket Desk Starter" data-count="3">
                  <span data-bundle-label>Add all 3 pieces &middot; Tk. 780</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-plus"></use>
                  </svg>
                </button>
                <a class="link-arrow st-clean-link st-basket-sub"
                  href="collection.jsp?level=beginner&amp;price=under">Browse singles under Tk. 500
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-arrow"></use>
                  </svg>
                </a>
              </div>
            </div>
          </article>

          <!-- Basket 2 -->
          <article class="st-budget-card st-budget-card--featured is-in-budget" data-budget-card>
            <div class="st-budget-head">
              <div class="st-budget-badges">
                <span class="st-tier-pill">Tier 02 &middot; Tk. 800 &ndash; 1,600</span>
                <span class="st-fit-pill" data-fit-badge>Fits your budget</span>
              </div>
              <h3>The Daily Journaling Desk</h3>
              <p>A sturdy lay-flat cloth journal paired with mild highlighters and clean sticky tabs for nightly
                writing.</p>
            </div>

            <div class="st-basket-list">
              <div class="st-basket-row" data-basket-row>
                <input class="st-b-check" type="checkbox" checked data-basket-check data-item-price="780"
                  aria-label="Include Cotton-Linen Writing Journal">
                <div class="st-basket-thumb">
                  <img src="assets/img/products/cotton-linen-journal.jpg" width="640" height="640" loading="lazy"
                    alt="Grey cotton-linen hardcover notebook with an elastic band and ivory pages.">
                </div>
                <div class="st-basket-info">
                  <strong>Cotton-Linen Writing Journal</strong>
                  <span>Cloth hardcover with ivory ruled sheets</span>
                </div>
                <div class="st-basket-right">
                  <span class="p">Tk. 780</span>
                  <button class="st-mini-add" type="button" data-add data-name="Cotton-Linen Writing Journal"
                    aria-label="Add Cotton-Linen Writing Journal to bag">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <use href="#i-plus"></use>
                    </svg>
                  </button>
                </div>
              </div>

              <div class="st-basket-row" data-basket-row>
                <input class="st-b-check" type="checkbox" checked data-basket-check data-item-price="380"
                  aria-label="Include Retro Mild-Tone Highlighters">
                <div class="st-basket-thumb tone-2">
                  <img src="assets/img/products/retro-pastel-highlighters-5.jpg" width="735" height="954" loading="lazy"
                    alt="Five retro pastel highlighters standing in a row.">
                </div>
                <div class="st-basket-info">
                  <strong>Retro Mild-Tone Highlighters &mdash; Set of 5</strong>
                  <span>Muted headers without harsh glare</span>
                </div>
                <div class="st-basket-right">
                  <span class="p">Tk. 380</span>
                  <button class="st-mini-add" type="button" data-add data-name="Retro Mild-Tone Highlighters — Set of 5"
                    aria-label="Add Retro Mild-Tone Highlighters to bag">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <use href="#i-plus"></use>
                    </svg>
                  </button>
                </div>
              </div>

              <div class="st-basket-row" data-basket-row>
                <input class="st-b-check" type="checkbox" checked data-basket-check data-item-price="420"
                  aria-label="Include Gingham Washi Tape Set of 5">
                <div class="st-basket-thumb tone-2">
                  <img src="assets/img/products/gingham-washi.jpg" width="736" height="980" loading="lazy"
                    alt="Five pastel gingham washi tape rolls for journaling and borders.">
                </div>
                <div class="st-basket-info">
                  <strong>Gingham Washi Tape &mdash; Set of 5</strong>
                  <span>Soft check tape for journal borders</span>
                </div>
                <div class="st-basket-right">
                  <span class="p">Tk. 420</span>
                  <button class="st-mini-add" type="button" data-add data-name="Gingham Washi Tape"
                    aria-label="Add Gingham Washi Tape Set of 5 to bag">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <use href="#i-plus"></use>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div class="st-basket-foot">
              <div class="st-basket-total">
                <span data-basket-count-label>3 matched pieces</span>
                <strong data-basket-total>Tk. 1,580</strong>
              </div>
              <div class="st-deliv-track" aria-hidden="true">
                <div class="st-deliv-fill" data-deliv-fill style="--bar-w: 63%;"></div>
              </div>
              <p class="st-basket-note" data-deliv-note>Most popular balance &mdash; Tk. 920 away from free delivery.
              </p>
              <div class="st-basket-actions">
                <button class="btn btn-primary" type="button" data-add-bundle="The Daily Journaling Desk"
                  data-count="3">
                  <span data-bundle-label>Add all 3 pieces &middot; Tk. 1,580</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-plus"></use>
                  </svg>
                </button>
                <a class="link-arrow st-clean-link st-basket-sub"
                  href="collection.jsp?level=beginner&amp;price=mid">Browse Tk. 500 &ndash; 1,000 picks
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-arrow"></use>
                  </svg>
                </a>
              </div>
            </div>
          </article>

          <!-- Basket 3 -->
          <article class="st-budget-card is-over-budget" data-budget-card>
            <div class="st-budget-head">
              <div class="st-budget-badges">
                <span class="st-tier-pill">Tier 03 &middot; Tk. 1,600 &ndash; 2,500</span>
                <span class="st-fit-pill is-above" data-fit-badge>Above Tk. 1,600</span>
              </div>
              <h3>The Sketch &amp; Colour Studio</h3>
              <p>For beginners ready to sketch outdoors in ink and layer creamy botanical wax colour with zero messy
                water cups.</p>
            </div>

            <div class="st-basket-list">
              <div class="st-basket-row" data-basket-row>
                <input class="st-b-check" type="checkbox" checked data-basket-check data-item-price="1250"
                  aria-label="Include Hand Book Journal Co. Travelogue Olive">
                <div class="st-basket-thumb">
                  <img src="assets/img/products/handbook-olive-sketchbook.jpg" width="735" height="698" loading="lazy"
                    alt="Olive green linen Hand Book Journal Co. landscape sketchbook.">
                </div>
                <div class="st-basket-info">
                  <strong>Hand Book Journal Co. Travelogue &mdash; Olive</strong>
                  <span>130 gsm landscape book for ink &amp; colour</span>
                </div>
                <div class="st-basket-right">
                  <span class="p">Tk. 1,250</span>
                  <button class="st-mini-add" type="button" data-add
                    data-name="Hand Book Journal Co. Travelogue — Olive"
                    aria-label="Add Hand Book Journal Co. Travelogue to bag">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <use href="#i-plus"></use>
                    </svg>
                  </button>
                </div>
              </div>

              <div class="st-basket-row" data-basket-row>
                <input class="st-b-check" type="checkbox" checked data-basket-check data-item-price="680"
                  aria-label="Include Yamatoya Botanical Wax Crayons">
                <div class="st-basket-thumb">
                  <img src="assets/img/products/yamatoya-wax-crayons.jpg" width="640" height="640" loading="lazy"
                    alt="Twelve paper-wrapped wax crayons in an illustrated Japanese kraft box.">
                </div>
                <div class="st-basket-info">
                  <strong>Yamatoya Botanical Wax Crayons &mdash; Set of 12</strong>
                  <span>Dry textured colour anywhere</span>
                </div>
                <div class="st-basket-right">
                  <span class="p">Tk. 680</span>
                  <button class="st-mini-add" type="button" data-add
                    data-name="Yamatoya Botanical Wax Crayons — Set of 12"
                    aria-label="Add Yamatoya Botanical Wax Crayons to bag">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <use href="#i-plus"></use>
                    </svg>
                  </button>
                </div>
              </div>

              <div class="st-basket-row" data-basket-row>
                <input class="st-b-check" type="checkbox" checked data-basket-check data-item-price="360"
                  aria-label="Include Liquid-Ink Rollerball Pens">
                <div class="st-basket-thumb tone-2">
                  <img src="assets/img/products/liquid-ink-fineliners-6.jpg" width="736" height="980" loading="lazy"
                    alt="Six black liquid-ink rollerball pens arranged beside a spiral notebook.">
                </div>
                <div class="st-basket-info">
                  <strong>Liquid-Ink Rollerball Pens &mdash; Set of 6</strong>
                  <span>Crisp 0.5 mm needle tips for contours</span>
                </div>
                <div class="st-basket-right">
                  <span class="p">Tk. 360</span>
                  <button class="st-mini-add" type="button" data-add data-name="Liquid-Ink Rollerball Pens — Set of 6"
                    aria-label="Add Liquid-Ink Rollerball Pens to bag">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <use href="#i-plus"></use>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div class="st-basket-foot">
              <div class="st-basket-total">
                <span data-basket-count-label>3 matched pieces</span>
                <strong data-basket-total>Tk. 2,290</strong>
              </div>
              <div class="st-deliv-track" aria-hidden="true">
                <div class="st-deliv-fill" data-deliv-fill style="--bar-w: 92%;"></div>
              </div>
              <p class="st-basket-note" data-deliv-note>Add Tk. 210 more for complimentary delivery at Tk. 2,500.</p>
              <div class="st-basket-actions">
                <button class="btn btn-primary" type="button" data-add-bundle="The Sketch &amp; Colour Studio"
                  data-count="3">
                  <span data-bundle-label>Add all 3 pieces &middot; Tk. 2,290</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-plus"></use>
                  </svg>
                </button>
                <a class="link-arrow st-clean-link st-basket-sub"
                  href="collection.jsp?level=beginner&amp;price=high">Browse Tk. 1,000 &ndash; 2,000 picks
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-arrow"></use>
                  </svg>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- SECTION 5: INTERACTIVE BLEED & PAIRING EXPLORER -->
    <section class="st-sec st-sec--cream" id="pairings" data-chapter="pairings">
      <div class="wrap">
        <header class="st-sec-head reveal">
          <div>
            <h2>Click or hover any pair to inspect compatibility.</h2>
          </div>
          <p class="st-sec-note">Before uncapping a marker on a fresh spread, tap any row &amp; column intersection
            below for an instant studio verdict.</p>
        </header>

        <div class="st-verdict-bar reveal" aria-live="polite">
          <div class="st-verdict-main">
            <span class="st-verdict-pair" data-v-pair>Water-Based Brush Pens &times; 110&ndash;160 gsm Sketch Pad</span>
            <span class="st-chip st-chip--ok" data-v-badge>Best match</span>
          </div>
          <p class="st-verdict-copy" data-v-copy>Smooth 130&ndash;160 gsm protects delicate felt brush tips and prevents
            bleed-through on reverse pages.</p>
        </div>

        <div class="st-matrix-wrap reveal">
          <table class="st-matrix" data-matrix>
            <thead>
              <tr>
                <th scope="col">Tool / Medium</th>
                <th scope="col" data-col="0">80&ndash;100 gsm Notebook<small>Daily journals &amp; ruled pads</small>
                </th>
                <th scope="col" data-col="1">110&ndash;160 gsm Sketch Pad<small>All-round drawing books</small></th>
                <th scope="col" data-col="2">200&ndash;300 gsm Heavy Card<small>Watercolour &amp; marker pads</small>
                </th>
                <th scope="col" data-col="3">Primed Canvas Panel<small>Cotton boards &amp; frames</small></th>
              </tr>
            </thead>
            <tbody>
              <tr data-row="0">
                <th scope="row">Graphite Pencils<span>HB, 2B, 4B</span></th>
                <td data-cell data-row="0" data-col="0" data-status="mid" data-status-label="Light sketches"
                  data-pair="Graphite Pencils × 80–100 gsm Notebook"><span class="st-chip st-chip--mid">Light
                    sketches</span>
                  <p>Fine for quick diagrams, though heavy erasing can polish smooth paper.</p>
                </td>
                <td data-cell data-row="0" data-col="1" data-status="ok" data-status-label="Best match"
                  data-pair="Graphite Pencils × 110–160 gsm Sketch Pad"><span class="st-chip st-chip--ok">Best
                    match</span>
                  <p>Ideal tooth holds layered shading and takes clean erasing without fuzzing.</p>
                </td>
                <td data-cell data-row="0" data-col="2" data-status="ok" data-status-label="Works cleanly"
                  data-pair="Graphite Pencils × 200–300 gsm Heavy Card"><span class="st-chip st-chip--ok">Works
                    cleanly</span>
                  <p>Cold-press grain softens tonal gradients nicely.</p>
                </td>
                <td data-cell data-row="0" data-col="3" data-status="mid" data-status-label="Underdrawing"
                  data-pair="Graphite Pencils × Primed Canvas Panel"><span
                    class="st-chip st-chip--mid">Underdrawing</span>
                  <p>Use faint HB outlines solely to map shapes before acrylic.</p>
                </td>
              </tr>
              <tr data-row="1">
                <th scope="row">Gel Pens &amp; Mildliners<span>0.5 mm notes &amp; headers</span></th>
                <td data-cell data-row="1" data-col="0" data-status="ok" data-status-label="Best match"
                  data-pair="Gel Pens &amp; Mildliners × 80–100 gsm Notebook"><span class="st-chip st-chip--ok">Best
                    match</span>
                  <p>Glides cleanly on smooth pages with crisp edges and tiny show-through.</p>
                </td>
                <td data-cell data-row="1" data-col="1" data-status="ok" data-status-label="Clean flow"
                  data-pair="Gel Pens &amp; Mildliners × 110–160 gsm Sketch Pad"><span class="st-chip st-chip--ok">Clean
                    flow</span>
                  <p>Wait 3 seconds for ink to set before touching with a highlighter.</p>
                </td>
                <td data-cell data-row="1" data-col="2" data-status="mid" data-status-label="Light texture"
                  data-pair="Gel Pens &amp; Mildliners × 200–300 gsm Heavy Card"><span
                    class="st-chip st-chip--mid">Light texture</span>
                  <p>Fine gel tips skip slightly on very bumpy cotton sheets.</p>
                </td>
                <td data-cell data-row="1" data-col="3" data-status="no" data-status-label="Skip"
                  data-pair="Gel Pens &amp; Mildliners × Primed Canvas Panel"><span
                    class="st-chip st-chip--no">Skip</span>
                  <p>Water-based gel ink beads off gessoed canvas surfaces.</p>
                </td>
              </tr>
              <tr data-row="2">
                <th scope="row">Water-Based Brush Pens<span>Calligraphy &amp; washes</span></th>
                <td data-cell data-row="2" data-col="0" data-status="mid" data-status-label="Gentle pressure"
                  data-pair="Water-Based Brush Pens × 80–100 gsm Notebook"><span class="st-chip st-chip--mid">Gentle
                    pressure</span>
                  <p>Keep strokes single-pass on 100 gsm so paper fibres don&rsquo;t fuzz.</p>
                </td>
                <td class="is-active" data-cell data-row="2" data-col="1" data-status="ok"
                  data-status-label="Best match" data-pair="Water-Based Brush Pens × 110–160 gsm Sketch Pad"><span
                    class="st-chip st-chip--ok">Best match</span>
                  <p>Smooth 130&ndash;160 gsm protects delicate felt tips and prevents bleed.</p>
                </td>
                <td data-cell data-row="2" data-col="2" data-status="ok" data-status-label="Supports washes"
                  data-pair="Water-Based Brush Pens × 200–300 gsm Heavy Card"><span class="st-chip st-chip--ok">Supports
                    washes</span>
                  <p>Blendable with a damp brush on 200+ gsm pads.</p>
                </td>
                <td data-cell data-row="2" data-col="3" data-status="no" data-status-label="Frays tip"
                  data-pair="Water-Based Brush Pens × Primed Canvas Panel"><span class="st-chip st-chip--no">Frays
                    tip</span>
                  <p>Woven canvas abrades felt brush nibs fast.</p>
                </td>
              </tr>
              <tr data-row="3">
                <th scope="row">Alcohol Art Markers<span>Vivid flat fills</span></th>
                <td data-cell data-row="3" data-col="0" data-status="no" data-status-label="Bleeds through"
                  data-pair="Alcohol Art Markers × 80–100 gsm Notebook"><span class="st-chip st-chip--no">Bleeds
                    through</span>
                  <p>Sinks straight to the next three pages unless backed with heavy card.</p>
                </td>
                <td data-cell data-row="3" data-col="1" data-status="no" data-status-label="Back sheet needed"
                  data-pair="Alcohol Art Markers × 110–160 gsm Sketch Pad"><span class="st-chip st-chip--no">Back sheet
                    needed</span>
                  <p>Works single-sided only when you slip a spare card under the page.</p>
                </td>
                <td data-cell data-row="3" data-col="2" data-status="ok" data-status-label="Bleedproof pads"
                  data-pair="Alcohol Art Markers × 200–300 gsm Heavy Card"><span class="st-chip st-chip--ok">Bleedproof
                    pads</span>
                  <p>Coated marker pads stop ink cleanly and blend seamlessly.</p>
                </td>
                <td data-cell data-row="3" data-col="3" data-status="mid" data-status-label="Accent marks"
                  data-pair="Alcohol Art Markers × Primed Canvas Panel"><span class="st-chip st-chip--mid">Accent
                    marks</span>
                  <p>Works on dried paint, though raw canvas drinks ink quickly.</p>
                </td>
              </tr>
              <tr data-row="4">
                <th scope="row">Watercolour, Gouache &amp; Acrylic<span>Brush-applied colour</span></th>
                <td data-cell data-row="4" data-col="0" data-status="no" data-status-label="Buckles page"
                  data-pair="Watercolour &amp; Gouache × 80–100 gsm Notebook"><span class="st-chip st-chip--no">Buckles
                    page</span>
                  <p>Wet washes ripple and bleed straight through thin 80 gsm sheets.</p>
                </td>
                <td data-cell data-row="4" data-col="1" data-status="mid" data-status-label="Dry gouache only"
                  data-pair="Watercolour &amp; Gouache × 110–160 gsm Sketch Pad"><span class="st-chip st-chip--mid">Dry
                    gouache only</span>
                  <p>Handles thick low-water gouache dabs; heavy water warps sheets.</p>
                </td>
                <td data-cell data-row="4" data-col="2" data-status="ok" data-status-label="Watercolour &amp; gouache"
                  data-pair="Watercolour &amp; Gouache × 200–300 gsm Heavy Card"><span
                    class="st-chip st-chip--ok">Watercolour &amp; gouache</span>
                  <p>Absorbs wet layered washes without tearing or pilling.</p>
                </td>
                <td data-cell data-row="4" data-col="3" data-status="ok" data-status-label="Best for acrylic"
                  data-pair="Acrylic Paint × Primed Canvas Panel"><span class="st-chip st-chip--ok">Best for
                    acrylic</span>
                  <p>Supports bold opaque layers, texture, and palette-knife edges.</p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- SECTION 6: 3D TILT STUDIO KITS + EXPANDABLE DAY-1 TIPS -->
    <section class="st-sec st-sec--paper" id="kits" data-chapter="kits">
      <div class="wrap">
        <header class="st-sec-head reveal">
          <div>
            <h2>One-box starter kits,<br>ready to open.</h2>
          </div>
          <p class="st-sec-note">Prefer everything paired inside one box? Hover a kit for its Day-1 tip, save to wishlist, or add straight to your bag.</p>
        </header>

        <div class="product-grid st-kits-grid reveal">
          <article class="product-card st-tilt-card" data-tilt data-rating="4.8">
            <div class="product-media">
              <span class="badge">Pocket draw</span>
              <button class="wish-btn" type="button" data-wish aria-pressed="false"
                aria-label="Save Malevich Pocket Sketchbook, Pencils &amp; Eraser Kit to wishlist">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-heart"></use>
                </svg>
              </button>
              <img class="product-photo" src="assets/img/products/malevich-pocket-sketch-kit.jpg" width="736"
                height="981" loading="lazy"
                alt="Malevich pocket sketchbook bundled with three graded graphite pencils and eraser.">
            </div>
            <div class="product-body">
              <div class="product-meta">
                <span>Studio Kits</span>
                <span class="rating"><svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-star"></use>
                  </svg><span>4.8</span></span>
              </div>
              <h3><a href="collection.jsp?q=malevich">Malevich Pocket Sketchbook, Pencils &amp; Eraser Kit</a></h3>
              <p class="product-desc">Navy hardcover Malevich pocket sketchbook with 3 graphite pencils and pink eraser.
              </p>

              <button class="st-drawer-toggle" type="button" data-drawer-btn aria-expanded="true">
                <span>Day-1 start tip</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-chevron-right"></use>
                </svg>
              </button>
              <div class="st-drawer-body is-open" data-drawer-body>
                <div class="st-drawer-inner">
                  <p>Block silhouettes lightly with the HB pencil on 140 gsm pocket sheets, then push dark shadows with
                    4B.</p>
                </div>
              </div>

              <div class="product-foot">
                <span class="price">Tk. 690</span>
                <button class="add-btn" type="button" data-add
                  data-name="Malevich Pocket Sketchbook, Pencils &amp; Eraser Kit">Add
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-plus"></use>
                  </svg>
                </button>
              </div>
            </div>
          </article>

          <article class="product-card st-tilt-card" data-tilt data-rating="4.8">
            <div class="product-media tone-2">
              <span class="badge">Study &amp; notes</span>
              <button class="wish-btn" type="button" data-wish aria-pressed="false"
                aria-label="Save Snoopy Spiral Planner &amp; Mildliner Kit to wishlist">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-heart"></use>
                </svg>
              </button>
              <img class="product-photo" src="assets/img/products/snoopy-planner-mildliner-kit.jpg" width="736"
                height="981" loading="lazy"
                alt="Two Snoopy spiral planners with a 5-pack of pastel Zebra Mildliner highlighters.">
            </div>
            <div class="product-body">
              <div class="product-meta">
                <span>Studio Kits</span>
                <span class="rating"><svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-star"></use>
                  </svg><span>4.8</span></span>
              </div>
              <h3><a href="collection.jsp?q=snoopy">Snoopy Spiral Planner &amp; Mildliner Kit</a></h3>
              <p class="product-desc">Two Peanuts spiral planners paired with a 5-pack of Zebra Mildliner highlighters.
              </p>

              <button class="st-drawer-toggle" type="button" data-drawer-btn aria-expanded="false">
                <span>Day-1 start tip</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-chevron-right"></use>
                </svg>
              </button>
              <div class="st-drawer-body" data-drawer-body>
                <div class="st-drawer-inner">
                  <p>Swipe the chisel nib across weekly day headers and use the opposite fine bullet tip to circle exam
                    or studio dates.</p>
                </div>
              </div>

              <div class="product-foot">
                <span class="price">Tk. 1,150</span>
                <button class="add-btn" type="button" data-add data-name="Snoopy Spiral Planner &amp; Mildliner Kit">Add
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-plus"></use>
                  </svg>
                </button>
              </div>
            </div>
          </article>

          <article class="product-card st-tilt-card" data-tilt data-rating="4.9">
            <div class="product-media tone-2">
              <span class="badge badge--rose">Travel paint</span>
              <button class="wish-btn" type="button" data-wish aria-pressed="false"
                aria-label="Save Wooden Mini Watercolour &amp; Travel Brush Kit to wishlist">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-heart"></use>
                </svg>
              </button>
              <img class="product-photo" src="assets/img/products/wooden-mini-watercolor-kit.jpg" width="735"
                height="793" loading="lazy"
                alt="Wooden mini watercolour palette box with ceramic mixing wells, clipboard, and brushes.">
            </div>
            <div class="product-body">
              <div class="product-meta">
                <span>Studio Kits</span>
                <span class="rating"><svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-star"></use>
                  </svg><span>4.9</span></span>
              </div>
              <h3><a href="collection.jsp?q=wooden%20mini">Wooden Mini Watercolour &amp; Travel Brush Kit</a></h3>
              <p class="product-desc">Walnut pocket palette box, ceramic wells, mini clipboard, and wooden travel
                brushes.</p>

              <button class="st-drawer-toggle" type="button" data-drawer-btn aria-expanded="false">
                <span>Day-1 start tip</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-chevron-right"></use>
                </svg>
              </button>
              <div class="st-drawer-body" data-drawer-body>
                <div class="st-drawer-inner">
                  <p>Clip a heavyweight postcard onto the walnut board, wake pans with two drops of water, and mix soft
                    tints inside the ceramic lid.</p>
                </div>
              </div>

              <div class="product-foot">
                <span class="price">Tk. 1,450</span>
                <button class="add-btn" type="button" data-add
                  data-name="Wooden Mini Watercolour &amp; Travel Brush Kit">Add
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-plus"></use>
                  </svg>
                </button>
              </div>
            </div>
          </article>

          <article class="product-card st-tilt-card" data-tilt data-rating="4.9">
            <div class="product-media">
              <span class="badge">Full canvas</span>
              <button class="wish-btn" type="button" data-wish aria-pressed="false"
                aria-label="Save Tabletop Easel, Canvas, Acrylics &amp; Palette Kit to wishlist">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-heart"></use>
                </svg>
              </button>
              <img class="product-photo" src="assets/img/products/tabletop-easel-painting-kit.jpg" width="736"
                height="981" loading="lazy"
                alt="Wooden tabletop easel with blank canvas, acrylic tubes, brush pot, and palette.">
            </div>
            <div class="product-body">
              <div class="product-meta">
                <span>Studio Kits</span>
                <span class="rating"><svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-star"></use>
                  </svg><span>4.9</span></span>
              </div>
              <h3><a href="collection.jsp?q=tabletop%20easel">Tabletop Easel, Canvas, Acrylics &amp; Palette Kit</a>
              </h3>
              <p class="product-desc">Wooden tabletop easel with primed canvas, 12 acrylic tubes, brushes, and palette.
              </p>

              <button class="st-drawer-toggle" type="button" data-drawer-btn aria-expanded="false">
                <span>Day-1 start tip</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-chevron-right"></use>
                </svg>
              </button>
              <div class="st-drawer-body" data-drawer-body>
                <div class="st-drawer-inner">
                  <p>Prop the canvas upright on the wooden notch so you paint from the elbow instead of hunching
                    straight over a flat desk.</p>
                </div>
              </div>

              <div class="product-foot">
                <span class="price">Tk. 2,250</span>
                <button class="add-btn" type="button" data-add
                  data-name="Tabletop Easel, Canvas, Acrylics &amp; Palette Kit">Add
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-plus"></use>
                  </svg>
                </button>
              </div>
            </div>
          </article>
        </div>

        <div class="st-kits-foot reveal">
          <a class="link-arrow section-link st-clean-link" href="collection.jsp?cat=kits">All 29 studio kits
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <use href="#i-arrow"></use>
            </svg>
          </a>
        </div>
      </div>
    </section>
  </main>

  <div data-site-footer></div>

  <script src="assets/js/starter.js" defer></script>
</body>

</html>