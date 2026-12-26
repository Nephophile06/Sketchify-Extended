'use strict';

function normalizeCouponCode(raw) {
  return String(raw || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9_-]/g, '')
    .slice(0, 40);
}

function computeCouponState(row, nowMs = Date.now()) {
  if (!row) return 'INVALID';
  if (Number(row.IS_ACTIVE) !== 1) return 'PAUSED';
  if (row.STARTS_AT && new Date(row.STARTS_AT).getTime() > nowMs) return 'SCHEDULED';
  if (row.EXPIRES_AT && new Date(row.EXPIRES_AT).getTime() < nowMs) return 'EXPIRED';
  if (row.USAGE_LIMIT != null && Number(row.USED_COUNT || 0) >= Number(row.USAGE_LIMIT)) {
    return 'DEPLETED';
  }
  return 'ACTIVE';
}

function formatCouponBenefit(type, value, maxDiscount) {
  const numVal = Number(value || 0);
  if (type === 'FREE_DELIVERY') return 'Free Delivery';
  if (type === 'FIXED') return `Tk. ${Math.round(numVal).toLocaleString('en-IN')} off`;
  const cap = maxDiscount != null && Number(maxDiscount) > 0
    ? ` (up to Tk. ${Math.round(Number(maxDiscount)).toLocaleString('en-IN')})`
    : '';
  return `${numVal}% off${cap}`;
}

function evaluateCoupon(row, subtotalBdt, deliveryFeeBdt = 0) {
  if (!row) {
    return { ok: false, reason: 'NOT_FOUND', message: 'Promo code not found. Double-check the spelling.' };
  }
  const st = computeCouponState(row);
  if (st === 'PAUSED') {
    return { ok: false, reason: 'PAUSED', message: `Code ${row.CODE} is currently paused.` };
  }
  if (st === 'SCHEDULED') {
    const startStr = new Date(row.STARTS_AT).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    return { ok: false, reason: 'SCHEDULED', message: `Code ${row.CODE} starts on ${startStr}.` };
  }
  if (st === 'EXPIRED') {
    return { ok: false, reason: 'EXPIRED', message: `Code ${row.CODE} has expired.` };
  }
  if (st === 'DEPLETED') {
    return { ok: false, reason: 'DEPLETED', message: `Code ${row.CODE} has reached its usage limit.` };
  }

  const sub = Math.max(0, Number(subtotalBdt || 0));
  const deliv = Math.max(0, Number(deliveryFeeBdt || 0));
  const minOrd = Math.max(0, Number(row.MIN_ORDER_BDT || 0));

  if (sub < minOrd) {
    return {
      ok: false,
      reason: 'MIN_ORDER',
      message: `Add Tk. ${Math.ceil(minOrd - sub).toLocaleString('en-IN')} more to use ${row.CODE} (min. Tk. ${Math.round(minOrd).toLocaleString('en-IN')}).`,
    };
  }

  const dtype = String(row.DISCOUNT_TYPE || 'FIXED').toUpperCase();
  const dval = Math.max(0, Number(row.DISCOUNT_VALUE || 0));
  const maxCap = row.MAX_DISCOUNT_BDT != null ? Number(row.MAX_DISCOUNT_BDT) : null;

  let discountBdt = 0;
  if (dtype === 'PERCENT') {
    let raw = Math.round((sub * dval) / 100);
    if (maxCap !== null && maxCap > 0) raw = Math.min(raw, Math.round(maxCap));
    discountBdt = Math.min(sub, Math.max(0, raw));
  } else if (dtype === 'FIXED') {
    discountBdt = Math.min(sub, Math.max(0, Math.round(dval)));
  } else if (dtype === 'FREE_DELIVERY') {
    discountBdt = deliv;
  }

  const totalBdt = Math.max(0, Number((sub + deliv - discountBdt).toFixed(2)));
  return {
    ok: true,
    coupon_id: row.COUPON_ID,
    code: row.CODE,
    title: row.TITLE || row.CODE,
    discount_type: dtype,
    discount_value: dval,
    min_order_bdt: minOrd,
    max_discount_bdt: maxCap,
    discount_bdt: discountBdt,
    total_bdt: totalBdt,
    summary_label: formatCouponBenefit(dtype, dval, maxCap),
  };
}

module.exports = {
  normalizeCouponCode,
  computeCouponState,
  formatCouponBenefit,
  evaluateCoupon,
};
