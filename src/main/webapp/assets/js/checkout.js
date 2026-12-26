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

    var promoInput = document.querySelector("[data-ck-promo-input]");
    var promoApplyBtn = document.querySelector("[data-ck-promo-apply]");
    var promoChipsBox = document.querySelector("[data-ck-promo-chips]");
    var promoAppliedBox = document.querySelector("[data-ck-promo-applied]");
    var promoCodeEl = document.querySelector("[data-ck-promo-code]");
    var promoDescEl = document.querySelector("[data-ck-promo-desc]");
    var promoRemoveBtn = document.querySelector("[data-ck-promo-remove]");
    var promoMsgEl = document.querySelector("[data-ck-promo-msg]");
    var discountRow = document.querySelector("[data-ck-discount-row]");
    var discountCodeEl = document.querySelector("[data-ck-discount-code]");
    var discountValEl = document.querySelector("[data-ck-discount]");

    var apiBase = window.location.port === "4100" ? "" : "http://127.0.0.1:4100";
    var appliedPromo = null;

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

    function computeLocalDiscount(promo, sub, fee) {
      if (!promo) return 0;
      if (sub < Number(promo.min_order_bdt || 0)) return 0;
      var dtype = String(promo.discount_type || "").toUpperCase();
      var dval = Number(promo.discount_value || 0);
      if (dtype === "FREE_DELIVERY") return Math.max(0, fee);
      if (dtype === "FIXED") return Math.min(sub, Math.max(0, Math.round(dval)));
      var raw = Math.round((sub * dval) / 100);
      if (promo.max_discount_bdt != null && Number(promo.max_discount_bdt) > 0) {
        raw = Math.min(raw, Math.round(Number(promo.max_discount_bdt)));
      }
      return Math.min(sub, Math.max(0, raw));
    }

    function showPromoMsg(text, isOk) {
      if (!promoMsgEl) return;
      if (!text) {
        promoMsgEl.hidden = true;
        promoMsgEl.textContent = "";
        promoMsgEl.classList.remove("is-ok");
        return;
      }
      promoMsgEl.textContent = text;
      promoMsgEl.classList.toggle("is-ok", Boolean(isOk));
      promoMsgEl.hidden = false;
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
      var discount = 0;

      if (appliedPromo) {
        if (sub < Number(appliedPromo.min_order_bdt || 0)) {
          showPromoMsg("Add " + Bag.money(Math.ceil(Number(appliedPromo.min_order_bdt) - sub)) + " more to keep " + appliedPromo.code + ".", false);
          appliedPromo = null;
        } else {
          discount = computeLocalDiscount(appliedPromo, sub, fee);
        }
      }

      var grand = Math.max(0, sub + fee - discount);

      if (promoAppliedBox) {
        promoAppliedBox.hidden = !appliedPromo;
        if (appliedPromo) {
          if (promoCodeEl) promoCodeEl.textContent = appliedPromo.code;
          if (promoDescEl) promoDescEl.textContent = appliedPromo.summary_label || "Applied";
        }
      }
      if (discountRow) {
        discountRow.hidden = !(appliedPromo && discount > 0);
        if (discountCodeEl) discountCodeEl.textContent = appliedPromo ? appliedPromo.code : "";
        if (discountValEl) discountValEl.textContent = "\u2212 " + Bag.money(discount);
      }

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

    async function applyPromoCode(rawCode) {
      var code = String(rawCode || (promoInput ? promoInput.value : "")).trim().toUpperCase();
      if (!code) {
        showPromoMsg("Enter a promo code first.", false);
        return;
      }
      var items = Bag.read();
      var sub = items.reduce(function (s, it) { return s + (it.numPrice || 0) * (it.qty || 1); }, 0);
      var fee = currentZoneFee(sub);
      if (promoApplyBtn) {
        promoApplyBtn.disabled = true;
        promoApplyBtn.textContent = "Checking…";
      }
      showPromoMsg("", false);
      try {
        var resp = await fetch(apiBase + "/api/coupons/validate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code: code, subtotal_bdt: sub, delivery_fee_bdt: fee })
        });
        var data = await resp.json().catch(function () { return null; });
        if (!resp.ok || !data || !data.ok) {
          appliedPromo = null;
          showPromoMsg((data && data.message) || "Promo code could not be applied.", false);
          paintSummary();
          return;
        }
        appliedPromo = data;
        if (promoInput) promoInput.value = "";
        showPromoMsg("Applied " + data.code + " — you save " + Bag.money(data.discount_bdt) + ".", true);
        paintSummary();
      } catch (_) {
        showPromoMsg("Promo service is unavailable right now.", false);
      } finally {
        if (promoApplyBtn) {
          promoApplyBtn.disabled = false;
          promoApplyBtn.textContent = "Apply";
        }
      }
    }

    async function loadActivePromoChips() {
      if (!promoChipsBox) return;
      try {
        var resp = await fetch(apiBase + "/api/coupons/active");
        var data = await resp.json().catch(function () { return null; });
        var list = data && data.ok && Array.isArray(data.items) ? data.items : [];
        if (!list.length) {
          promoChipsBox.hidden = true;
          return;
        }
        promoChipsBox.innerHTML = list.map(function (c) {
          return '<button type="button" class="ck-promo-chip" data-chip-code="' + esc(c.code) + '">' +
            esc(c.code) + ' &middot; ' + esc(c.summary_label) + '</button>';
        }).join("");
        promoChipsBox.hidden = false;
        promoChipsBox.querySelectorAll("[data-chip-code]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            applyPromoCode(btn.getAttribute("data-chip-code"));
          });
        });
      } catch (_) {
        /* hide hints silently if offline */
      }
    }

    if (promoApplyBtn) {
      promoApplyBtn.addEventListener("click", function () { applyPromoCode(); });
    }
    if (promoInput) {
      promoInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          applyPromoCode();
        }
      });
    }
    if (promoRemoveBtn) {
      promoRemoveBtn.addEventListener("click", function () {
        appliedPromo = null;
        showPromoMsg("", false);
        paintSummary();
      });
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
        var discountAmt = appliedPromo ? computeLocalDiscount(appliedPromo, sub, fee) : 0;
        var appliedCode = appliedPromo ? appliedPromo.code : "";
        var grand = Math.max(0, sub + fee - discountAmt);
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
              coupon_code: appliedCode || null,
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
            if (typeof apiData.order.discount_bdt === "number") discountAmt = apiData.order.discount_bdt;
            if (apiData.order.coupon_code) appliedCode = apiData.order.coupon_code;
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
            '<div class="ck-receipt-row" style="color: var(--muted);"><span>Delivery</span><span>' + (fee === 0 ? "Complimentary" : esc(Bag.money(fee))) + '</span></div>' +
            (discountAmt > 0
              ? '<div class="ck-receipt-row" style="color: #285742;"><span>Promo (' + esc(appliedCode || "PROMO") + ')</span><strong>&minus; ' + esc(Bag.money(discountAmt)) + '</strong></div>'
              : '');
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
    loadActivePromoChips();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCheckout);
  } else {
    initCheckout();
  }
})();
