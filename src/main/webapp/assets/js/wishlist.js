(function () {
  var KEY = "sketchify.wish";
  var grid = document.querySelector("[data-wishlist-grid]");
  var countEl = document.querySelector("[data-wish-count]");
  var emptyEl = document.querySelector("[data-wish-empty]");
  var clearBtn = document.querySelector("[data-wish-clear]");
  if (!grid) return;

  function nameOf(item) {
    if (typeof item === "string") {
      return item.replace(/^Save\s+/i, "").replace(/\s+to wishlist$/i, "").trim();
    }
    return item && item.name ? String(item.name) : "";
  }

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      var list = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(list)) return [];
      return list
        .map(function (item) {
          return typeof item === "string" ? { name: nameOf(item) } : item;
        })
        .filter(function (item) {
          return item && item.name;
        });
    } catch (err) {
      return [];
    }
  }

  function write(list) {
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch (err) {
      /* storage unavailable */
    }
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function cardHTML(item) {
    var removeBtn = '<button class="wish-btn" type="button" data-remove="' + esc(item.name) + '" aria-label="Remove ' + esc(item.name) + ' from wishlist">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-close"></use></svg>' +
    '</button>';

    var media = item.img
      ? '<div class="product-media' + (item.tone ? " " + esc(item.tone) : "") + '">' +
          '<img class="product-photo" src="' + esc(item.img) + '" width="' + esc(item.width || "736") + '" height="' + esc(item.height || "736") + '" loading="lazy" alt="' + esc(item.alt || item.name) + '">' +
          removeBtn +
        '</div>'
      : removeBtn;

    var meta = '<span>' + esc(item.label || "Saved") + "</span>";
    var rating = item.rating
      ? '<span class="rating"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-star"></use></svg><span>' + esc(item.rating) + "</span></span>"
      : "";

    return '<article class="product-card">' +
      media +
      '<div class="product-body">' +
        '<div class="product-meta">' + meta + rating + '</div>' +
        '<h3><a href="collection.html">' + esc(item.name) + '</a></h3>' +
        (item.desc ? '<p class="product-desc">' + esc(item.desc) + '</p>' : "") +
        '<div class="product-foot">' +
          '<span class="price">' + esc(item.price || "") + '</span>' +
          '<button class="add-btn" type="button" data-add data-name="' + esc(item.name) + '">Add' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-plus"></use></svg>' +
          '</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function syncChrome(total) {
    var empty = total === 0;
    if (countEl) countEl.textContent = String(total);
    if (emptyEl) emptyEl.hidden = !empty;
    if (clearBtn) clearBtn.hidden = empty;
    grid.hidden = empty;
  }

  function paint() {
    var list = read();
    grid.innerHTML = list.map(cardHTML).join("");
    syncChrome(list.length);
    if (window.SketchifyMotion && grid.children.length) {
      window.SketchifyMotion.stagger(grid.children, 60, 65);
    }
  }

  var modal = document.querySelector("[data-wish-modal]");
  var modalTitle = document.querySelector("[data-wish-modal-title]");
  var modalDesc = document.querySelector("[data-wish-modal-desc]");
  var modalCancel = document.querySelector("[data-wish-cancel]");
  var modalConfirm = document.querySelector("[data-wish-confirm]");
  var pendingAction = null;

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    pendingAction = null;
  }

  function openConfirm(opts) {
    if (!modal) {
      opts.onConfirm();
      return;
    }
    modalTitle.textContent = opts.title;
    modalDesc.textContent = opts.desc;
    modalCancel.textContent = opts.cancelLabel || "Keep it";
    modalConfirm.textContent = opts.confirmLabel || "Remove";
    pendingAction = opts.onConfirm;
    modal.hidden = false;
    modalCancel.focus();
  }

  if (modal) {
    modalCancel.addEventListener("click", closeModal);
    modalConfirm.addEventListener("click", function () {
      var fn = pendingAction;
      closeModal();
      if (typeof fn === "function") fn();
    });
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });
  }

  grid.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-remove]");
    if (!btn) return;
    var name = btn.getAttribute("data-remove");
    openConfirm({
      title: "Remove this piece?",
      desc: "Remove \"" + name + "\" from your wishlist?",
      cancelLabel: "Keep it",
      confirmLabel: "Remove",
      onConfirm: function () {
        var list = read().filter(function (item) {
          return item.name !== name;
        });
        write(list);
        var card = btn.closest(".product-card");
        if (card) card.remove();
        syncChrome(list.length);
      }
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      var count = read().length;
      openConfirm({
        title: "Clear your wishlist?",
        desc: "Remove all " + count + " saved " + (count === 1 ? "piece" : "pieces") + " from your wishlist?",
        cancelLabel: "Cancel",
        confirmLabel: "Clear all",
        onConfirm: function () {
          write([]);
          grid.innerHTML = "";
          syncChrome(0);
        }
      });
    });
  }

  paint();
})();
