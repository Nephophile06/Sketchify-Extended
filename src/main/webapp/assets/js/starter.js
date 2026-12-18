(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rootStyle = document.documentElement.style;

  /* 1. Top reading progress bar */
  function updateProgress() {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - doc.clientHeight);
    const pct = Math.min(1, Math.max(0, window.scrollY / max));
    rootStyle.setProperty("--st-progress", pct.toFixed(4));
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  /* 2. Tactile pulse on Add / Add-bundle clicks */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add], [data-add-bundle]");
    if (!btn) return;
    btn.classList.remove("is-added");
    void btn.offsetWidth;
    btn.classList.add("is-added");
    window.setTimeout(() => btn.classList.remove("is-added"), 650);
  });

  /* 3. Hero Expanding Editorial Gallery */
  const accordion = document.querySelector("[data-accordion]");
  if (accordion) {
    const panels = Array.from(accordion.querySelectorAll("[data-acc-panel]"));
    let cur = 0;
    let autoTimer = null;

    function openPanel(idx) {
      cur = (idx + panels.length) % panels.length;
      panels.forEach((panel, i) => {
        panel.classList.toggle("is-open", i === cur);
      });
    }

    function stopAuto() {
      if (autoTimer) {
        window.clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    function startAuto() {
      stopAuto();
      if (reduceMotion) return;
      autoTimer = window.setInterval(() => openPanel(cur + 1), 4800);
    }

    panels.forEach((panel, i) => {
      panel.addEventListener("mouseenter", () => {
        openPanel(i);
        stopAuto();
      });
      panel.addEventListener("click", () => {
        openPanel(i);
        stopAuto();
      });
      panel.addEventListener("focus", () => {
        openPanel(i);
        stopAuto();
      });
      panel.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          const nxt = (i + 1) % panels.length;
          openPanel(nxt);
          panels[nxt].focus();
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          const prv = (i - 1 + panels.length) % panels.length;
          openPanel(prv);
          panels[prv].focus();
        } else if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPanel(i);
        }
      });
    });

    accordion.addEventListener("mouseleave", startAuto);
    accordion.addEventListener("focusout", () => {
      window.setTimeout(() => {
        if (!accordion.contains(document.activeElement)) startAuto();
      }, 20);
    });

    openPanel(0);
    startAuto();
  }

  /* 5. Interactive Supply Bench Lab */
  const labTabs = Array.from(document.querySelectorAll("[data-lab-tab]"));
  const labPanels = Array.from(document.querySelectorAll("[data-lab-panel]"));

  function activateLab(key, focusTab) {
    labTabs.forEach((t) => {
      const on = t.dataset.labTab === key;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focusTab) t.focus();
    });
    labPanels.forEach((p) => {
      p.hidden = p.dataset.labPanel !== key;
    });
  }

  labTabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => activateLab(tab.dataset.labTab, false));
    tab.addEventListener("keydown", (e) => {
      let nxt = null;
      if (e.key === "ArrowRight") nxt = labTabs[(idx + 1) % labTabs.length];
      else if (e.key === "ArrowLeft") nxt = labTabs[(idx - 1 + labTabs.length) % labTabs.length];
      if (nxt) {
        e.preventDefault();
        activateLab(nxt.dataset.labTab, true);
      }
    });
  });

  /* 5a. GSM Simulator */
  const gsmSpecs = [
    {
      gsm: "80 gsm",
      badge: "Featherweight everyday",
      barH: "10px",
      title: "Ruled everyday notebook",
      desc: "Ideal for daily notes, checklists, and 0.5 mm gel ink \u2014 feels light in a bag, though wet markers or washes will ghost.",
      rule: "<strong>Best for first-timers:</strong> Stick to dry ballpoints, gel pens, and mild highlighters on 80\u2013100 gsm sheets.",
      gel: ["Clean notes", "ok", "92%"],
      brush: ["Slight ghosting", "mid", "48%"],
      wc: ["Buckles & bleeds", "no", "18%"]
    },
    {
      gsm: "130 gsm",
      badge: "Smooth sketch weight",
      barH: "20px",
      title: "Travel sketchbook & journal",
      desc: "Stepping up to 130 gsm stops reverse-page ghosting for fineliners, gentle brush lettering, and creamy wax crayons.",
      rule: "<strong>Best for first-timers:</strong> A versatile travel weight when you carry one book for notes and ink doodles.",
      gel: ["Zero show-through", "ok", "98%"],
      brush: ["Clean single pass", "ok", "78%"],
      wc: ["Very dry washes", "mid", "45%"]
    },
    {
      gsm: "160 gsm",
      badge: "Medium-heavyweight",
      barH: "28px",
      title: "All-round sketch pad",
      desc: "Sturdy enough for repeated graphite erasing, crisp pigment fineliners, and pastel markers with barely any show-through.",
      rule: "<strong>Best for first-timers:</strong> Pick 130\u2013160 gsm if you want one book that handles daily pencils and brush pens cleanly.",
      gel: ["Crisp & clean", "ok", "99%"],
      brush: ["Zero bleed", "ok", "92%"],
      wc: ["Light dry coats only", "mid", "62%"]
    },
    {
      gsm: "300 gsm",
      badge: "Studio heavy board",
      barH: "42px",
      title: "Watercolour & gouache card",
      desc: "Heavyweight board absorbs generous water, multi-layer gouache, and colour washes while lying stubbornly flat.",
      rule: "<strong>Best for first-timers:</strong> Mandatory once you pick up wet paint pans or want postcard prints worth framing.",
      gel: ["Slight tooth skip", "mid", "80%"],
      brush: ["Supports wet blend", "ok", "98%"],
      wc: ["Flat & vibrant", "ok", "99%"]
    }
  ];

  function setBadge(el, label, kind) {
    if (!el) return;
    el.textContent = label;
    el.className = "st-metric-badge st-metric-badge--" + kind;
  }

  const gsmSlider = document.querySelector("[data-gsm-slider]");
  const gsmBtns = Array.from(document.querySelectorAll("[data-gsm-opt]"));
  function setGSM(i) {
    const idx = Math.max(0, Math.min(3, Number(i)));
    const d = gsmSpecs[idx];
    if (gsmSlider) gsmSlider.value = String(idx);
    gsmBtns.forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.gsmOpt) === idx)));
    const setT = (sel, txt) => { const el = document.querySelector(sel); if (el) el.textContent = txt; };
    setT("[data-gsm-readout]", d.gsm);
    setT("[data-gsm-badge]", d.badge);
    setT("[data-gsm-title]", d.title);
    setT("[data-gsm-desc]", d.desc);
    const ruleEl = document.querySelector("[data-gsm-rule]");
    if (ruleEl) ruleEl.innerHTML = d.rule;
    const sheetBar = document.querySelector("[data-gsm-bar]");
    if (sheetBar) sheetBar.style.height = d.barH;
    setBadge(document.querySelector("[data-gsm-gel-tag]"), d.gel[0], d.gel[1]);
    document.querySelector("[data-gsm-gel-bar]").style.setProperty("--bar-w", d.gel[2]);
    setBadge(document.querySelector("[data-gsm-brush-tag]"), d.brush[0], d.brush[1]);
    document.querySelector("[data-gsm-brush-bar]").style.setProperty("--bar-w", d.brush[2]);
    setBadge(document.querySelector("[data-gsm-wc-tag]"), d.wc[0], d.wc[1]);
    document.querySelector("[data-gsm-wc-bar]").style.setProperty("--bar-w", d.wc[2]);
  }
  if (gsmSlider) gsmSlider.addEventListener("input", () => setGSM(gsmSlider.value));
  gsmBtns.forEach((b) => b.addEventListener("click", () => setGSM(b.dataset.gsmOpt)));

  /* 5b. Pencil Grade Tester */
  const pencilSpecs = {
    "2H": { title: "2H \u2014 Light technical guidelines", desc: "Firm clay-rich core draws pale whisper lines for perspective grids and vanishing points that erase cleanly.", rule: "<strong>Start here tip:</strong> Never press hard with 2H \u2014 sharp lead dents soft sketch paper.", op: "0.32", w: "2.4", dark: ["Pale grey", "mid", "22%"], erase: ["Effortless lift", "ok", "96%"], smudge: ["Almost zero", "ok", "12%"] },
    "HB": { title: "HB \u2014 Everyday outline sweet spot", desc: "Balanced clay and graphite: dark enough to read comfortably, firm enough to hold a sharp point while you map shapes.", rule: "<strong>Start here tip:</strong> HB + 2B + 4B gives you crisp lines, soft mid-tones, and rich shadows without confusing twelve barrels.", op: "0.56", w: "4.2", dark: ["Medium", "mid", "48%"], erase: ["Easy lift", "ok", "84%"], smudge: ["Low", "ok", "24%"] },
    "2B": { title: "2B \u2014 Relaxed daily sketching", desc: "Glides onto cream cartridge paper with light wrist pressure \u2014 ideal for contour portraits and cafe thumbnails.", rule: "<strong>Start here tip:</strong> If you buy only one pencil for warm sketchbook doodles, pick 2B.", op: "0.74", w: "6", dark: ["Warm dark", "ok", "68%"], erase: ["Clean on 130+ gsm", "ok", "72%"], smudge: ["Mild", "mid", "44%"] },
    "4B": { title: "4B \u2014 Rich tonal shading", desc: "Soft velvety graphite lays smooth gradients fast without hand fatigue.", rule: "<strong>Start here tip:</strong> Switch to 4B only in the last five minutes of a drawing to deepen shadows.", op: "0.86", w: "8", dark: ["Rich shadow", "ok", "82%"], erase: ["Needs kneaded lift", "mid", "56%"], smudge: ["Moderate", "mid", "64%"] },
    "6B": { title: "6B \u2014 Dramatic contrast & texture", desc: "Broad creamy strokes capture charcoal-like depth; dull points shade backgrounds in seconds.", rule: "<strong>Start here tip:</strong> Rest a clean scrap tissue beneath your palm so your pinky doesn\u2019t drag graphite sideways.", op: "0.94", w: "10.5", dark: ["Deep velvet", "ok", "92%"], erase: ["Soft ghost remains", "mid", "38%"], smudge: ["High", "no", "82%"] },
    "8B": { title: "8B \u2014 Maximum velvet black", desc: "Pure buttery lead for final pupil, hair, and cast-shadow accents that anchor the whole page.", rule: "<strong>Start here tip:</strong> Save 8B strictly for finishing touches right before closing the sketchbook.", op: "1", w: "13", dark: ["Pure black", "ok", "98%"], erase: ["Permanent stain", "no", "22%"], smudge: ["Very high", "no", "95%"] }
  };

  function retriggerStroke(el) {
    if (!el || reduceMotion) return;
    el.classList.remove("is-animating");
    void el.getBoundingClientRect();
    el.classList.add("is-animating");
  }

  const penBtns = Array.from(document.querySelectorAll("[data-pen-opt]"));
  const penPath = document.querySelector("[data-pen-path]");
  function setPencil(grade) {
    const d = pencilSpecs[grade] || pencilSpecs["HB"];
    penBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.penOpt === grade)));
    document.querySelector("[data-pen-title]").textContent = d.title;
    document.querySelector("[data-pen-desc]").textContent = d.desc;
    document.querySelector("[data-pen-rule]").innerHTML = d.rule;
    document.querySelector("[data-pen-label]").textContent = "Grade " + grade;
    if (penPath) {
      penPath.setAttribute("stroke-opacity", d.op);
      penPath.setAttribute("stroke-width", d.w);
      retriggerStroke(penPath);
    }
    setBadge(document.querySelector("[data-pen-dark-txt]"), d.dark[0], d.dark[1]);
    document.querySelector("[data-pen-dark-bar]").style.setProperty("--bar-w", d.dark[2]);
    setBadge(document.querySelector("[data-pen-erase-txt]"), d.erase[0], d.erase[1]);
    document.querySelector("[data-pen-erase-bar]").style.setProperty("--bar-w", d.erase[2]);
    setBadge(document.querySelector("[data-pen-smudge-txt]"), d.smudge[0], d.smudge[1]);
    document.querySelector("[data-pen-smudge-bar]").style.setProperty("--bar-w", d.smudge[2]);
  }
  penBtns.forEach((b) => b.addEventListener("click", () => setPencil(b.dataset.penOpt)));

  /* 5c. Pen & Ink Tester */
  const inkSpecs = {
    gel: { title: "0.5 mm Gel Pen \u2014 Smooth journal writer", desc: "Effortless daily writing ink that never scratches. Let strokes pause 3 seconds before swiping a highlighter across them.", rule: "<strong>Under watercolour?</strong> Pair watercolour pans with a waterproof Pigment Fineliner \u2014 water melts standard gel ink.", dry: "Dries ~2.5s", w: "2.8", hl: ["Wait 3s first", "mid", "64%"], wat: ["Smears if wet", "no", "22%"] },
    pigment: { title: "Pigment Fineliner \u2014 Archival & waterproof", desc: "India or pigment ink bonds straight to cotton paper fibres so crisp architectural outlines stay razor sharp under wet washes.", rule: "<strong>Start here tip:</strong> Ideal under pastel watercolours and gouache \u2014 highlight right away without fear.", dry: "Dries ~1s waterproof", w: "2", hl: ["Zero smear", "ok", "98%"], wat: ["100% waterproof", "ok", "99%"] },
    brush: { title: "Water Brush Pen \u2014 Expressive thick-to-thin nib", desc: "Flexible felt tip bends softly on downstrokes for hand lettering and can be blended with a damp brush on heavy paper.", rule: "<strong>Start here tip:</strong> Keep markers horizontal and hold at a gentle 45\u00b0 slant so bristles stay pointed.", dry: "Dries ~4s blendable", w: "8", hl: ["Draws on top cleanly", "ok", "85%"], wat: ["Water-soluble washes", "mid", "58%"] }
  };
  const inkBtns = Array.from(document.querySelectorAll("[data-ink-opt]"));
  const inkPath = document.querySelector("[data-ink-path]");
  function setInk(k) {
    const d = inkSpecs[k] || inkSpecs.gel;
    inkBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.inkOpt === k)));
    document.querySelector("[data-ink-title]").textContent = d.title;
    document.querySelector("[data-ink-desc]").textContent = d.desc;
    document.querySelector("[data-ink-rule]").innerHTML = d.rule;
    document.querySelector("[data-ink-dry]").textContent = d.dry;
    if (inkPath) {
      inkPath.setAttribute("stroke-width", d.w);
      retriggerStroke(inkPath);
    }
    setBadge(document.querySelector("[data-ink-hl-txt]"), d.hl[0], d.hl[1]);
    document.querySelector("[data-ink-hl-bar]").style.setProperty("--bar-w", d.hl[2]);
    setBadge(document.querySelector("[data-ink-water-txt]"), d.wat[0], d.wat[1]);
    document.querySelector("[data-ink-water-bar]").style.setProperty("--bar-w", d.wat[2]);
  }
  inkBtns.forEach((b) => b.addEventListener("click", () => setInk(b.dataset.inkOpt)));

  /* 5d. Paint Feel Comparator */
  const paintSpecs = {
    crayon: { title: "Wax & Oil Pastels \u2014 Zero setup colour", desc: "Pick up a stick and fill warm botanical blocks right onto cartridge paper \u2014 no water jar, palette rinsing, or drying wait.", rule: "<strong>Day-1 desk trick:</strong> Layer light shades first and soften sharp edges with a folded fingertip or paper stump.", colors: ["#e8b4b8", "#c77d83", "#68465f"], setup: ["Open & go", "ok", "98%"], fix: ["Easy over-layer", "ok", "78%"], clean: ["Zero water mess", "ok", "96%"] },
    gouache: { title: "Watercolour & Gouache \u2014 Reactivates anytime", desc: "Wakes right back up with a wet brush even after drying on your ceramic dish, so rough edges are easy to lift or blend.", rule: "<strong>Day-1 desk trick:</strong> Squeeze tiny pea-sized blobs; re-wet your dried dish tomorrow with clean water.", colors: ["#c9dbd5", "#d99296", "#879c8f"], setup: ["Needs water cup", "mid", "66%"], fix: ["Most forgiving", "ok", "92%"], clean: ["Rinses in seconds", "ok", "84%"] },
    acrylic: { title: "Matte Acrylic \u2014 Bold opaque cover", desc: "Dries permanent in five minutes like creamy butter paint \u2014 paint bright flowers straight over dark sky mistakes.", rule: "<strong>Day-1 desk trick:</strong> Rinse bristles promptly before stepping away so polymer paint never stiffens on the brush.", colors: ["#f1c9b5", "#e09f7d", "#523449"], setup: ["Quick plate setup", "mid", "74%"], fix: ["Paint straight over", "ok", "94%"], clean: ["Wash brushes fast", "mid", "58%"] }
  };
  const pntBtns = Array.from(document.querySelectorAll("[data-pnt-opt]"));
  function setPaint(k) {
    const d = paintSpecs[k] || paintSpecs.crayon;
    pntBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.pntOpt === k)));
    document.querySelector("[data-pnt-title]").textContent = d.title;
    document.querySelector("[data-pnt-desc]").textContent = d.desc;
    document.querySelector("[data-pnt-rule]").innerHTML = d.rule;
    document.querySelector("[data-pnt-s1]").style.background = d.colors[0];
    document.querySelector("[data-pnt-s2]").style.background = d.colors[1];
    document.querySelector("[data-pnt-s3]").style.background = d.colors[2];
    setBadge(document.querySelector("[data-pnt-setup-txt]"), d.setup[0], d.setup[1]);
    document.querySelector("[data-pnt-setup-bar]").style.setProperty("--bar-w", d.setup[2]);
    setBadge(document.querySelector("[data-pnt-fix-txt]"), d.fix[0], d.fix[1]);
    document.querySelector("[data-pnt-fix-bar]").style.setProperty("--bar-w", d.fix[2]);
    setBadge(document.querySelector("[data-pnt-clean-txt]"), d.clean[0], d.clean[1]);
    document.querySelector("[data-pnt-clean-bar]").style.setProperty("--bar-w", d.clean[2]);
  }
  pntBtns.forEach((b) => b.addEventListener("click", () => setPaint(b.dataset.pntOpt)));

  /* 6. Interactive Day-1 Practice Studio (Glider + Checklist) */
  const workWrap = document.querySelector("[data-work-tabs]");
  const tabs = Array.from(document.querySelectorAll("[data-st-tab]"));
  const panels = Array.from(document.querySelectorAll("[data-st-panel]"));

  function moveGlider(btn) {
    if (!workWrap || !btn) return;
    const wrapRect = workWrap.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    rootStyle.setProperty("--st-glider-x", (btnRect.left - wrapRect.left) + "px");
    rootStyle.setProperty("--st-glider-w", btnRect.width + "px");
  }

  function activateWork(key, focusTab) {
    let activeBtn = null;
    tabs.forEach((tab) => {
      const active = tab.dataset.stTab === key;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active) {
        activeBtn = tab;
        if (focusTab) tab.focus();
      }
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.stPanel !== key;
    });
    if (activeBtn) moveGlider(activeBtn);
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => activateWork(tab.dataset.stTab, false));
    tab.addEventListener("keydown", (e) => {
      let next = null;
      if (e.key === "ArrowRight") next = tabs[(idx + 1) % tabs.length];
      else if (e.key === "ArrowLeft") next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (e.key === "Home") next = tabs[0];
      else if (e.key === "End") next = tabs[tabs.length - 1];
      if (next) {
        e.preventDefault();
        activateWork(next.dataset.stTab, true);
      }
    });
  });

  const activeInitTab = tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0];
  if (activeInitTab) {
    requestAnimationFrame(() => moveGlider(activeInitTab));
    window.addEventListener("resize", () => {
      const current = tabs.find((t) => t.getAttribute("aria-selected") === "true");
      if (current) moveGlider(current);
    });
  }

  /* Interactive Day-1 step checklist */
  document.querySelectorAll("[data-step-check]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", String(next));
      btn.classList.toggle("is-checked", next);
      const card = btn.closest(".st-howto-card");
      if (!card) return;
      const all = Array.from(card.querySelectorAll("[data-step-check]"));
      const done = all.filter((b) => b.getAttribute("aria-pressed") === "true").length;
      const badge = card.querySelector("[data-step-count]");
      if (badge) {
        badge.textContent = done === all.length ? "Ready for Day 1 \u2713" : done + " / " + all.length + " steps checked";
        badge.classList.toggle("is-done", done === all.length);
      }
    });
  });

  /* 7. Live Budget Desk Builder */
  const budgetSlider = document.querySelector("[data-budget-slider]");
  const budgetReadout = document.querySelector("[data-budget-ceiling]");
  const budgetSnaps = Array.from(document.querySelectorAll("[data-budget-snap]"));
  const budgetCards = Array.from(document.querySelectorAll("[data-budget-card]"));
  let budgetCeiling = 1600;

  function syncBudgetCard(card) {
    const checks = Array.from(card.querySelectorAll("[data-basket-check]"));
    let sum = 0;
    let count = 0;
    checks.forEach((chk) => {
      const row = chk.closest("[data-basket-row]");
      if (row) row.classList.toggle("is-unchecked", !chk.checked);
      if (chk.checked) {
        sum += Number(chk.dataset.itemPrice || 0);
        count += 1;
      }
    });

    const totalEl = card.querySelector("[data-basket-total]");
    const countEl = card.querySelector("[data-basket-count-label]");
    const fillEl = card.querySelector("[data-deliv-fill]");
    const noteEl = card.querySelector("[data-deliv-note]");
    const btn = card.querySelector("[data-add-bundle]");
    const btnLabel = card.querySelector("[data-bundle-label]");
    const fitBadge = card.querySelector("[data-fit-badge]");

    if (totalEl) {
      totalEl.textContent = "Tk. " + sum.toLocaleString("en-US");
      if (!reduceMotion) {
        totalEl.classList.remove("is-popping");
        void totalEl.offsetWidth;
        totalEl.classList.add("is-popping");
      }
    }
    if (countEl) countEl.textContent = count === 3 ? "3 matched pieces" : count + " selected piece" + (count === 1 ? "" : "s");
    if (fillEl) fillEl.style.setProperty("--bar-w", Math.min(100, Math.round((sum / 2500) * 100)) + "%");
    if (noteEl) {
      const rem = 2500 - sum;
      noteEl.textContent = sum === 0
        ? "Select at least one piece above to calculate your basket."
        : rem <= 0
          ? "Unlocked complimentary Dhaka delivery at Tk. 2,500+."
          : "Add Tk. " + rem.toLocaleString("en-US") + " more for free delivery at Tk. 2,500.";
    }
    if (btn) {
      btn.dataset.count = String(count);
      btn.disabled = count === 0;
    }
    if (btnLabel) {
      btnLabel.textContent = count === 0
        ? "Pick a piece above"
        : "Add " + (count === 3 ? "all 3" : count) + " piece" + (count === 1 ? "" : "s") + " \u00b7 Tk. " + sum.toLocaleString("en-US");
    }

    const fits = sum > 0 && sum <= budgetCeiling;
    card.classList.toggle("is-in-budget", fits);
    card.classList.toggle("is-over-budget", sum > budgetCeiling);
    if (fitBadge) {
      if (budgetCeiling >= 9000) {
        fitBadge.textContent = "Ready to add";
        fitBadge.classList.remove("is-above");
      } else if (sum === 0) {
        fitBadge.textContent = "Empty basket";
        fitBadge.classList.add("is-above");
      } else if (fits) {
        fitBadge.textContent = "Fits your budget";
        fitBadge.classList.remove("is-above");
      } else {
        fitBadge.textContent = "Above Tk. " + budgetCeiling.toLocaleString("en-US");
        fitBadge.classList.add("is-above");
      }
    }
  }

  function applyBudgetCeiling(val) {
    budgetCeiling = Number(val);
    if (budgetSlider && budgetCeiling <= 2500) budgetSlider.value = String(budgetCeiling);
    if (budgetReadout) {
      budgetReadout.textContent = budgetCeiling >= 9000
        ? "Showing all tiers"
        : "Up to Tk. " + budgetCeiling.toLocaleString("en-US");
    }
    budgetSnaps.forEach((b) => {
      b.setAttribute("aria-pressed", String(Number(b.dataset.budgetSnap) === budgetCeiling));
    });
    budgetCards.forEach(syncBudgetCard);
  }

  if (budgetSlider) {
    budgetSlider.addEventListener("input", () => applyBudgetCeiling(budgetSlider.value));
  }
  budgetSnaps.forEach((b) => b.addEventListener("click", () => applyBudgetCeiling(b.dataset.budgetSnap)));
  budgetCards.forEach((card) => {
    card.querySelectorAll("[data-basket-check]").forEach((chk) => {
      chk.addEventListener("change", () => syncBudgetCard(card));
    });
    syncBudgetCard(card);
  });

  /* 8. Interactive Pairing Matrix Crosshair & Verdict Bar */
  const matrix = document.querySelector("[data-matrix]");
  if (matrix) {
    const allCells = Array.from(matrix.querySelectorAll("[data-cell]"));
    const colHeads = Array.from(matrix.querySelectorAll("thead th[data-col]"));
    const vPair = document.querySelector("[data-v-pair]");
    const vBadge = document.querySelector("[data-v-badge]");
    const vCopy = document.querySelector("[data-v-copy]");

    function clearCross() {
      matrix.querySelectorAll(".is-cross").forEach((el) => el.classList.remove("is-cross"));
    }

    function showCross(cell) {
      clearCross();
      const r = cell.dataset.row;
      const c = cell.dataset.col;
      const tr = cell.closest("tr");
      if (tr) {
        tr.querySelectorAll("th, td").forEach((el) => el.classList.add("is-cross"));
      }
      colHeads.forEach((th) => { if (th.dataset.col === c) th.classList.add("is-cross"); });
      allCells.forEach((td) => { if (td.dataset.col === c) td.classList.add("is-cross"); });
    }

    function updateVerdict(cell) {
      if (!cell) return;
      if (vPair) vPair.textContent = cell.dataset.pair || "";
      if (vBadge) {
        vBadge.textContent = cell.dataset.statusLabel || "";
        vBadge.className = "st-chip st-chip--" + (cell.dataset.status || "mid");
      }
      const p = cell.querySelector("p");
      if (vCopy && p) vCopy.textContent = p.textContent;
    }

    allCells.forEach((cell) => {
      cell.addEventListener("mouseenter", () => showCross(cell));
      cell.addEventListener("click", () => {
        allCells.forEach((c) => c.classList.remove("is-active"));
        cell.classList.add("is-active");
        showCross(cell);
        updateVerdict(cell);
      });
    });

    matrix.addEventListener("mouseleave", () => {
      clearCross();
      const pinned = matrix.querySelector("[data-cell].is-active");
      if (pinned) showCross(pinned);
    });
  }

  /* 9. Pointer-Reactive 3D Tilt Cards + Day-1 Tip Drawers */
  if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      let rafId = null;
      card.addEventListener("pointermove", (e) => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / Math.max(1, rect.width);
          const py = (e.clientY - rect.top) / Math.max(1, rect.height);
          card.style.setProperty("--st-mx", (px * 100).toFixed(1) + "%");
          card.style.setProperty("--st-my", (py * 100).toFixed(1) + "%");
          card.style.setProperty("--st-ry", ((px - 0.5) * 6).toFixed(2) + "deg");
          card.style.setProperty("--st-rx", ((0.5 - py) * 6).toFixed(2) + "deg");
        });
      });
      card.addEventListener("pointerleave", () => {
        if (rafId) cancelAnimationFrame(rafId);
        card.style.setProperty("--st-rx", "0deg");
        card.style.setProperty("--st-ry", "0deg");
      });
    });
  }

  document.querySelectorAll("[data-drawer-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      const body = btn.nextElementSibling;
      if (body && body.hasAttribute("data-drawer-body")) {
        body.classList.toggle("is-open", open);
      }
    });
  });
})();
