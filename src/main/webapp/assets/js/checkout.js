(function () {
  var FREE_AT = 2500;

  function esc(val) {
    return String(val == null ? "" : val).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function initCheckout() {
    var Bag = window.SketchifyBag;
    if (!Bag) return;

    var emptyEl = document.querySelector("[data-ck-empty]");
    var workspaceEl = document.querySelector("[data-ck-workspace]");
    var receiptEl = document.querySelector("[data-ck-receipt]");
    var step2El = document.querySelector("[data-step-2]");
    var step3El = document.querySelector("[data-step-3]");

    var form = document.querySelector("[data-checkout-form]");
    var errorBanner = document.querySelector("[data-ck-error]");
    var itemsBox = document.querySelector("[data-ck-items]");
    var countEl = document.querySelector("[data-ck-count]");
    var subEl = document.querySelector("[data-ck-sub]");
    var delivEl = document.querySelector("[data-ck-deliv]");
    var totalEl = document.querySelector("[data-ck-total]");
    var btnTotalEl = document.querySelector("[data-ck-btn-total]");

    var walletBox = document.querySelector("[data-pay-wallet]");
    var cardNoteBox = document.querySelector("[data-pay-card-note]");
    var personalBox = document.querySelector("[data-parcel-personal]");
    var giftBox = document.querySelector("[data-parcel-gift]");

    function currentZoneFee(sub) {
      if (sub >= FREE_AT) return 0;
      var checked = document.querySelector('input[name="zone"]:checked');
      return checked && checked.value === "outside" ? 130 : 80;
    }

    function syncChoiceCards() {
      document.querySelectorAll("[data-zone-card], [data-pay-card], [data-parcel-card], [data-chip-opt]").forEach(function (card) {
        var input = card.querySelector("input");
        card.classList.toggle("is-selected", !!(input && input.checked));
      });
      var payVal = (document.querySelector('input[name="payment"]:checked') || {}).value;
      if (walletBox) walletBox.hidden = payVal !== "bKash / Nagad";
      if (cardNoteBox) cardNoteBox.hidden = payVal !== "Card";

      var parcelVal = (document.querySelector('input[name="parcelType"]:checked') || {}).value;
      if (personalBox) personalBox.hidden = parcelVal === "gift";
      if (giftBox) giftBox.hidden = parcelVal !== "gift";
    }

    function paintSummary() {
      var items = Bag.read();
      if (!items.length) {
        if (emptyEl) emptyEl.hidden = false;
        if (workspaceEl) workspaceEl.hidden = true;
        return;
      }
      if (emptyEl) emptyEl.hidden = true;
      if (workspaceEl) workspaceEl.hidden = false;

      var count = items.reduce(function (s, it) { return s + (it.qty || 1); }, 0);
      var sub = items.reduce(function (s, it) { return s + (it.numPrice || 0) * (it.qty || 1); }, 0);
      var freeUnlocked = sub >= FREE_AT;
      var fee = currentZoneFee(sub);
      var grand = sub + fee;

      document.querySelectorAll("[data-zone-fee]").forEach(function (el) {
        var base = Number(el.getAttribute("data-zone-fee")) || 80;
        el.textContent = freeUnlocked ? "Complimentary" : Bag.money(base);
      });

      if (itemsBox) {
        itemsBox.innerHTML = items.map(function (item) {
          var line = (item.numPrice || 0) * (item.qty || 1);
          var thumb = item.img
            ? '<img src="' + esc(item.img) + '" width="' + esc(item.width || "736") + '" height="' + esc(item.height || "736") + '" loading="lazy" alt="' + esc(item.alt || item.name) + '">'
            : '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-bag"></use></svg>';
          return (
            '<div class="ck-item">' +
            '<div class="ck-item-thumb">' + thumb + '</div>' +
            '<div class="ck-item-meta">' +
            '<p class="ck-item-name">' + esc(item.title || item.name) + '</p>' +
            '<p class="ck-item-qty">Qty ' + esc(item.qty) + ' &middot; ' + esc(Bag.money(item.numPrice || 0)) + '</p>' +
            '</div>' +
            '<span class="ck-item-price">' + esc(Bag.money(line)) + '</span>' +
            '</div>'
          );
        }).join("");
      }

      if (countEl) countEl.textContent = String(count);
      if (subEl) subEl.textContent = Bag.money(sub);
      if (delivEl) delivEl.textContent = freeUnlocked ? "Complimentary" : Bag.money(fee);
      if (totalEl) totalEl.textContent = Bag.money(grand);
      if (btnTotalEl) btnTotalEl.textContent = Bag.money(grand);
    }

    document.querySelectorAll('input[name="zone"], input[name="payment"], input[name="parcelType"], input[name="giftWrap"], input[name="personalReq"]').forEach(function (input) {
      input.addEventListener("change", function () {
        syncChoiceCards();
        paintSummary();
      });
    });

    if (form) {
      form.addEventListener("input", function (e) {
        if (e.target && e.target.classList.contains("is-invalid")) {
          e.target.classList.remove("is-invalid");
        }
      });

      form.addEventListener("submit", async function (e) {
        e.preventDefault();
        var items = Bag.read();
        if (!items.length) {
          paintSummary();
          return;
        }

        var reqNames = ["name", "phone", "street", "area"];
        var firstBad = null;
        reqNames.forEach(function (fieldName) {
          var input = form.elements[fieldName];
          if (!input) return;
          var ok = Boolean(input.value && input.value.trim().length >= 2);
          input.classList.toggle("is-invalid", !ok);
          if (!ok && !firstBad) firstBad = input;
        });

        var emailInput = form.elements["email"];
        if (emailInput && emailInput.value.trim() && !emailInput.checkValidity()) {
          emailInput.classList.add("is-invalid");
          if (!firstBad) firstBad = emailInput;
        }

        if (firstBad) {
          if (errorBanner) {
            errorBanner.textContent = "Please fill in your name, mobile number, and delivery address before placing the order.";
            errorBanner.hidden = false;
          }
          firstBad.focus();
          return;
        }

        if (errorBanner) errorBanner.hidden = true;

        var sub = items.reduce(function (s, it) { return s + (it.numPrice || 0) * (it.qty || 1); }, 0);
        var fee = currentZoneFee(sub);
        var grand = sub + fee;
        var zoneRadio = document.querySelector('input[name="zone"]:checked');
        var zoneVal = zoneRadio && zoneRadio.value === "outside" ? "outside" : "dhaka";
        var payRadio = document.querySelector('input[name="payment"]:checked');
        var zoneLabel = zoneVal === "outside" ? "Outside Dhaka" : "Inside Dhaka";
        var payLabel = payRadio ? payRadio.value : "Cash on Delivery";
        var parcelRadio = document.querySelector('input[name="parcelType"]:checked');
        var isGift = !!(parcelRadio && parcelRadio.value === "gift");
        var wrapRadio = document.querySelector('input[name="giftWrap"]:checked');
        var reqChecks = Array.from(document.querySelectorAll('input[name="personalReq"]:checked')).map(function (c) { return c.value; });
        var parcelSummary = isGift
          ? "Gift parcel" + (wrapRadio ? " (" + wrapRadio.value + ")" : "")
          : "Personal parcel" + (reqChecks.length ? " (" + reqChecks.join(", ") + ")" : "");

        var rName = form.elements["name"].value.trim();
        var rPhone = form.elements["phone"].value.trim();
        var rEmail = form.elements["email"] ? form.elements["email"].value.trim() : "";
        var rStreet = form.elements["street"].value.trim();
        var rArea = form.elements["area"].value.trim();
        var rPostcode = form.elements["postcode"] ? form.elements["postcode"].value.trim() : "";
        var walletPhone = form.elements["wallet"] ? form.elements["wallet"].value.trim() : "";

        var giftNotePayload = null;
        if (isGift) {
          var gWrap = wrapRadio ? wrapRadio.value : "Studio Gift Wrap";
          var gHide = !!(form.elements["hidePrice"] && form.elements["hidePrice"].checked);
          var gTo = form.elements["giftTo"] ? form.elements["giftTo"].value.trim() : "";
          var gOcc = form.elements["giftOccasion"] ? form.elements["giftOccasion"].value.trim() : "";
          var gMsg = form.elements["giftNote"] ? form.elements["giftNote"].value.trim() : "";
          var gParts = ["GIFT", gWrap];
          if (gHide) gParts.push("Hide price");
          if (gTo) gParts.push("To: " + gTo);
          if (gOcc) gParts.push(gOcc);
          giftNotePayload = ("[" + gParts.join(" · ") + "]" + (gMsg ? " " + gMsg : "")).slice(0, 500);
        } else {
          var pMsg = form.elements["note"] ? form.elements["note"].value.trim() : "";
          if (reqChecks.length || pMsg) {
            var pHeader = "DELIVERY" + (reqChecks.length ? " · " + reqChecks.join(", ") : "");
            giftNotePayload = ("[" + pHeader + "]" + (pMsg ? " " + pMsg : "")).slice(0, 500);
          }
        }

        var submitBtn = document.querySelector('.ck-submit');
        var origBtnHtml = submitBtn ? submitBtn.innerHTML : "";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Placing studio order…";
        }

        var orderId = "SK-2026-" + String(Math.floor(1000 + Math.random() * 9000));
        var apiBase = window.location.port === "4100" ? "" : "http://127.0.0.1:4100";

        try {
          var apiResp = await fetch(apiBase + "/api/orders", {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              recipient_name: rName,
              recipient_phone: rPhone,
              recipient_email: rEmail || null,
              delivery_zone: zoneVal,
              street_address: rStreet,
              area_city: rArea,
              postcode: rPostcode || null,
              gift_note: giftNotePayload,
              payment_method: payLabel,
              wallet_sender_phone: walletPhone || null,
              delivery_fee_bdt: fee,
              items: items.map(function (it) {
                return {
                  product_id: it.id || null,
                  slug: it.slug || "",
                  title: it.title || it.name,
                  quantity: it.qty || 1,
                  unit_price_bdt: it.numPrice || 0
                };
              })
            })
          });
          var apiData = null;
          try { apiData = await apiResp.json(); } catch (_) { apiData = null; }

          if (apiResp.status === 400 || apiResp.status === 409) {
            if (errorBanner) {
              errorBanner.textContent = (apiData && apiData.message) || "Please check your order details and try again.";
              errorBanner.hidden = false;
            }
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = origBtnHtml;
            }
            return;
          }

          if (apiResp.ok && apiData && apiData.ok && apiData.order) {
            orderId = apiData.order.order_ref || orderId;
            if (typeof apiData.order.subtotal_bdt === "number") sub = apiData.order.subtotal_bdt;
            if (typeof apiData.order.delivery_fee_bdt === "number") fee = apiData.order.delivery_fee_bdt;
            if (typeof apiData.order.total_bdt === "number") grand = apiData.order.total_bdt;
          }
        } catch (netErr) {
          /* Backend offline — fall back cleanly to local receipt */
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = origBtnHtml;
          }
        }

        var savedOrder = {
          id: orderId,
          date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
          status: "PROCESSING",
          recipient: rName,
          phone: rPhone,
          email: rEmail,
          address: rStreet + ", " + rArea,
          zone: zoneLabel,
          payment: payLabel,
          parcelType: parcelSummary,
          subtotal: sub,
          delivery: fee,
          total: grand,
          items: items.map(function (it) {
            return {
              id: it.id || null,
              slug: it.slug || "",
              name: it.name,
              title: it.title || it.name,
              qty: it.qty || 1,
              numPrice: it.numPrice || 0,
              img: it.img || "",
              label: it.label || "Studio piece"
            };
          })
        };
        try {
          var existingOrders = JSON.parse(localStorage.getItem("sketchify.orders") || "[]");
          if (!Array.isArray(existingOrders)) existingOrders = [];
          existingOrders.unshift(savedOrder);
          localStorage.setItem("sketchify.orders", JSON.stringify(existingOrders));
        } catch (err) {
          /* storage unavailable */
        }

        var metaEl = document.querySelector("[data-receipt-meta]");
        var rItemsEl = document.querySelector("[data-receipt-items]");
        var rTotalEl = document.querySelector("[data-receipt-total]");

        if (metaEl) {
          metaEl.innerHTML =
            '<div><dt>Reference</dt><dd>' + esc(orderId) + '</dd></div>' +
            '<div><dt>Recipient</dt><dd>' + esc(rName) + ' &middot; ' + esc(rPhone) + '</dd></div>' +
            '<div><dt>Delivery address</dt><dd>' + esc(rStreet) + ', ' + esc(rArea) + ' (' + zoneLabel + ')</dd></div>' +
            '<div><dt>Payment &amp; parcel</dt><dd>' + esc(payLabel) + ' &middot; ' + esc(parcelSummary) + '</dd></div>';
        }

        if (rItemsEl) {
          rItemsEl.innerHTML = items.map(function (item) {
            return '<div class="ck-receipt-row"><span>' + esc(item.title || item.name) + ' &times; ' + esc(item.qty) + '</span><strong>' + esc(Bag.money((item.numPrice || 0) * (item.qty || 1))) + '</strong></div>';
          }).join("") +
            '<div class="ck-receipt-row" style="color: var(--muted);"><span>Delivery</span><span>' + (fee === 0 ? "Complimentary" : esc(Bag.money(fee))) + '</span></div>';
        }
        if (rTotalEl) rTotalEl.textContent = Bag.money(grand);

        Bag.clear();

        if (workspaceEl) workspaceEl.hidden = true;
        if (receiptEl) {
          receiptEl.hidden = false;
          receiptEl.classList.add("sk-enter");
        }
        if (step2El) {
          step2El.classList.remove("is-active");
          step2El.classList.add("is-done");
        }
        if (step3El) {
          step3El.classList.add("is-active");
        }

        window.scrollTo({ top: 0, behavior: "smooth" });
        if (window.SketchifyToast) window.SketchifyToast("Studio order " + orderId + " logged.");
      });
    }

    try {
      var prof = JSON.parse(localStorage.getItem("sketchify.profile") || "null");
      if (prof && form) {
        if (prof.name && !form.elements["name"].value) form.elements["name"].value = prof.name;
        if (prof.phone && !form.elements["phone"].value) form.elements["phone"].value = prof.phone;
        if (prof.email && !form.elements["email"].value) form.elements["email"].value = prof.email;
        var addrs = Array.isArray(prof.addresses) ? prof.addresses : [];
        var defAddr = addrs.find(function (a) { return a.isDefault; }) || addrs[0];
        if (defAddr) {
          if (defAddr.street && !form.elements["street"].value) form.elements["street"].value = defAddr.street;
          if (defAddr.area && !form.elements["area"].value) form.elements["area"].value = defAddr.area;
          if (defAddr.postcode && !form.elements["postcode"].value) form.elements["postcode"].value = defAddr.postcode;
          if (defAddr.zone) {
            var zRadio = form.querySelector('input[name="zone"][value="' + defAddr.zone + '"]');
            if (zRadio) zRadio.checked = true;
          }
        }
      }
    } catch (err) {
      /* ignore storage read errors */
    }

    syncChoiceCards();
    paintSummary();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCheckout);
  } else {
    initCheckout();
  }
})();
