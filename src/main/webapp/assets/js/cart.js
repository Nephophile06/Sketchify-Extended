(function () {
  var FREE_AT = 2500;
  var STD_DELIVERY = 80;

  function esc(val) {
    return String(val == null ? "" : val).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function initCart() {
    var Bag = window.SketchifyBag;
    if (!Bag) return;

    var listEl = document.querySelector("[data-cart-list]");
    var layoutEl = document.querySelector("[data-cart-layout]");
    var emptyEl = document.querySelector("[data-cart-empty]");
    var pillEl = document.querySelector("[data-cart-pill]");
    var clearBtn = document.querySelector("[data-cart-clear]");
    var deliveryBar = document.querySelector("[data-cart-delivery]");
    var deliveryCopy = document.querySelector("[data-delivery-copy]");
    var deliveryFill = document.querySelector("[data-delivery-fill]");

    var sumCount = document.querySelector("[data-sum-count]");
    var sumSubtotal = document.querySelector("[data-sum-subtotal]");
    var sumDelivery = document.querySelector("[data-sum-delivery]");
    var sumTotal = document.querySelector("[data-sum-total]");

    var modal = document.querySelector("[data-cart-modal]");
    var modalDesc = document.querySelector("[data-cart-modal-desc]");
    var modalCancel = document.querySelector("[data-cart-modal-cancel]");
    var modalConfirm = document.querySelector("[data-cart-modal-confirm]");

    function rowHTML(item) {
      var lineTotal = (item.numPrice || 0) * (item.qty || 1);
      var thumb = item.img
        ? '<img src="' + esc(item.img) + '" width="' + esc(item.width || "736") + '" height="' + esc(item.height || "736") + '" loading="lazy" alt="' + esc(item.alt || item.name) + '">'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-bag"></use></svg>';

      return (
        '<article class="cart-row" data-cart-row data-item-key="' + esc(item.name) + '">' +
        '<div class="cart-item-main">' +
        '<div class="cart-thumb' + (item.tone ? " " + esc(item.tone) : "") + '">' + thumb + '</div>' +
        '<div class="cart-item-info">' +
        '<span class="cart-item-tag">' + esc(item.label || "Studio piece") + '</span>' +
        '<h2 class="cart-item-title"><a href="collection.html">' + esc(item.title || item.name) + '</a></h2>' +
        (item.desc ? '<p class="cart-item-desc">' + esc(item.desc) + '</p>' : "") +
        '<p class="cart-unit">' + esc(Bag.money(item.numPrice || 0)) + ' each</p>' +
        '</div>' +
        '</div>' +
        '<div class="cart-qty-cell">' +
        '<div class="cart-stepper" role="group" aria-label="Quantity for ' + esc(item.name) + '">' +
        '<button class="cart-step-btn" type="button" data-qty-step="-1" aria-label="Decrease quantity"' + (item.qty <= 1 ? " disabled" : "") + '>&minus;</button>' +
        '<span class="cart-step-val" data-qty-val>' + esc(item.qty) + '</span>' +
        '<button class="cart-step-btn" type="button" data-qty-step="1" aria-label="Increase quantity">+</button>' +
        '</div>' +
        '</div>' +
        '<div class="cart-line-cell">' +
        '<span class="cart-line-total" data-line-total>' + esc(Bag.money(lineTotal)) + '</span>' +
        '<button class="cart-remove-btn" type="button" data-cart-remove aria-label="Remove ' + esc(item.name) + '">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-close"></use></svg>' +
        'Remove' +
        '</button>' +
        '</div>' +
        '</article>'
      );
    }

    function syncTotals(items) {
      var count = items.reduce(function (s, it) { return s + (it.qty || 1); }, 0);
      var sub = items.reduce(function (s, it) { return s + (it.numPrice || 0) * (it.qty || 1); }, 0);
      var empty = items.length === 0;

      if (layoutEl) layoutEl.hidden = empty;
      if (emptyEl) emptyEl.hidden = !empty;
      if (clearBtn) clearBtn.hidden = empty;
      if (deliveryBar) deliveryBar.hidden = empty;
      if (pillEl) {
        pillEl.hidden = empty;
        pillEl.textContent = count + (count === 1 ? " piece in total" : " pieces in total");
      }

      if (empty) {
        if (window.SketchifyMotion && emptyEl) {
          emptyEl.classList.remove("sk-enter");
          void emptyEl.offsetWidth;
          emptyEl.classList.add("sk-enter");
        }
        return;
      }

      var freeUnlocked = sub >= FREE_AT;
      var delivery = freeUnlocked ? 0 : STD_DELIVERY;
      var rem = Math.max(0, FREE_AT - sub);
      var pct = Math.min(100, Math.round((sub / FREE_AT) * 100));

      if (deliveryCopy) {
        deliveryCopy.innerHTML = freeUnlocked
          ? '<strong>Complimentary delivery unlocked</strong> &mdash; orders over Tk. 2,500 ship free.'
          : 'Add <strong>' + esc(Bag.money(rem)) + '</strong> more to unlock complimentary delivery at Tk. 2,500.';
      }
      if (deliveryFill) {
        deliveryFill.style.setProperty("--fill", pct + "%");
      }

      if (sumCount) sumCount.textContent = String(count);
      if (sumSubtotal) sumSubtotal.textContent = Bag.money(sub);
      if (sumDelivery) {
        sumDelivery.innerHTML = freeUnlocked
          ? '<span class="cart-free-badge">Complimentary</span>'
          : esc(Bag.money(delivery));
      }
      if (sumTotal) {
        var nextTotalText = Bag.money(sub + delivery);
        if (sumTotal.textContent !== nextTotalText) {
          sumTotal.textContent = nextTotalText;
          sumTotal.classList.remove("is-updated");
          void sumTotal.offsetWidth;
          sumTotal.classList.add("is-updated");
        }
      }
    }

    function paint(withEntrance) {
      var items = Bag.read();
      if (listEl) {
        listEl.innerHTML = items.map(rowHTML).join("");
        if (withEntrance && window.SketchifyMotion) {
          window.SketchifyMotion.stagger(listEl.children, 60, 65);
        }
      }
      syncTotals(items);
    }

    if (listEl) {
      listEl.addEventListener("click", function (e) {
        var row = e.target.closest("[data-cart-row]");
        if (!row) return;
        var key = row.getAttribute("data-item-key");

        var stepBtn = e.target.closest("[data-qty-step]");
        if (stepBtn) {
          var delta = parseInt(stepBtn.getAttribute("data-qty-step"), 10) || 0;
          var curItems = Bag.read();
          var target = curItems.find(function (it) {
            return it.name.toLowerCase() === key.toLowerCase();
          });
          if (!target) return;
          var nextQty = Math.max(1, Math.min(99, (target.qty || 1) + delta));
          if (nextQty === target.qty) return;

          var updated = Bag.setQty(target.name, nextQty);
          var qtyEl = row.querySelector("[data-qty-val]");
          var lineEl = row.querySelector("[data-line-total]");
          var decBtn = row.querySelector('[data-qty-step="-1"]');
          if (qtyEl) qtyEl.textContent = String(nextQty);
          if (decBtn) decBtn.disabled = nextQty <= 1;
          if (lineEl) {
            lineEl.textContent = Bag.money((target.numPrice || 0) * nextQty);
            lineEl.classList.remove("is-updated");
            void lineEl.offsetWidth;
            lineEl.classList.add("is-updated");
          }
          syncTotals(updated);
          return;
        }

        var removeBtn = e.target.closest("[data-cart-remove]");
        if (removeBtn) {
          var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          var commitRemove = function () {
            var updated = Bag.remove(key);
            row.remove();
            syncTotals(updated);
            if (window.SketchifyToast) window.SketchifyToast(key + " removed from bag.");
          };
          if (reduce) {
            commitRemove();
          } else {
            row.classList.add("is-removing");
            window.setTimeout(commitRemove, 300);
          }
        }
      });
    }

    function closeModal() {
      if (!modal) return;
      modal.hidden = true;
    }

    if (clearBtn && modal) {
      clearBtn.addEventListener("click", function () {
        var count = Bag.totalCount();
        if (modalDesc) {
          modalDesc.textContent =
            "Remove all " + count + (count === 1 ? " piece" : " pieces") + " from your shopping bag?";
        }
        modal.hidden = false;
        if (modalCancel) modalCancel.focus();
      });

      if (modalCancel) modalCancel.addEventListener("click", closeModal);
      if (modalConfirm) {
        modalConfirm.addEventListener("click", function () {
          closeModal();
          Bag.clear();
          paint(false);
          if (window.SketchifyToast) window.SketchifyToast("Your shopping bag has been cleared.");
        });
      }
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !modal.hidden) closeModal();
      });
    }

    window.addEventListener("storage", function (e) {
      if (e.key === "sketchify.bag.items") paint(false);
    });

    paint(true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCart);
  } else {
    initCart();
  }
})();
