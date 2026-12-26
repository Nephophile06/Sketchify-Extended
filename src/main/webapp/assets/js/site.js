/* =========================================================
   Sketchify — shared site shell and interactions
   Header, footer, icon + illustration sprite, prototype behaviours.
   ========================================================= */
document.documentElement.classList.add("js");

(function () {
  "use strict";

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const money = (n) => "Tk. " + Number(n).toLocaleString("en-US");

  /* -------------------------------------------------------
     Sprite: icons + hand-drawn product illustrations
     ------------------------------------------------------- */
  const sprite = `
  <svg class="svg-sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <defs>
      <g id="sk-pencil">
        <rect x="-6" y="0" width="6" height="15" rx="1" fill="#C77D83" stroke="#68465F" stroke-width="1.6"/>
        <rect x="0" y="0" width="96" height="15" rx="1" fill="#F5E3E0" stroke="#68465F" stroke-width="1.6"/>
        <path d="M96 0l16 7.5L96 15" fill="#FFF9F4" stroke="#68465F" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M111 4.7l5 2.8-5 2.8z" fill="#68465F"/>
        <path d="M8 3.5h80M8 11.5h80" stroke="#68465F" stroke-width="1" opacity=".5"/>
      </g>
      <g id="sk-pen">
        <rect x="0" y="0" width="11" height="88" rx="5" fill="#FFF9F4" stroke="#68465F" stroke-width="1.6"/>
        <rect x="0" y="0" width="11" height="24" rx="5" fill="#C77D83" stroke="#68465F" stroke-width="1.6"/>
        <path d="M8 26v11" stroke="#68465F" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M0 30h11" stroke="#68465F" stroke-width="1" opacity=".45"/>
        <path d="M2.6 88L5.5 97 8.4 88z" fill="#68465F"/>
      </g>
    </defs>

    <symbol id="mark" viewBox="0 0 28 28">
      <path d="M4.5 20.5c3.6-8.8 6.2 2.9 10-2.6 2.4-3.5 3-8.2 8.2-9.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
      <circle cx="22.6" cy="8.5" r="1.5" fill="currentColor"/>
    </symbol>

    <symbol id="i-arrow" viewBox="0 0 24 24">
      <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </symbol>
    <symbol id="i-arrow-up-right" viewBox="0 0 24 24">
      <path d="M7 17L17 7M8 7h9v9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </symbol>
    <symbol id="i-arrow-up" viewBox="0 0 24 24">
      <path d="M12 20V5M6 11l6-6 6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </symbol>
    <symbol id="i-chevron-right" viewBox="0 0 24 24">
      <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </symbol>
    <symbol id="i-chevron-left" viewBox="0 0 24 24">
      <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </symbol>
    <symbol id="i-search" viewBox="0 0 24 24">
      <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <path d="M15.4 15.4L21 21" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    </symbol>
    <symbol id="i-user" viewBox="0 0 24 24">
      <circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <path d="M4 21c1.5-4.2 4.4-6.2 8-6.2s6.5 2 8 6.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    </symbol>
    <symbol id="i-bag" viewBox="0 0 24 24">
      <path d="M5.5 8h13l-1 12.5h-11z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    </symbol>
    <symbol id="i-menu" viewBox="0 0 24 24">
      <path d="M3.5 8h17M3.5 16h17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    </symbol>
    <symbol id="i-close" viewBox="0 0 24 24">
      <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    </symbol>
    <symbol id="i-heart" viewBox="0 0 24 24">
      <path d="M12 20.2s-7.2-4.5-7.2-9.5A4.15 4.15 0 0 1 12 7.5a4.15 4.15 0 0 1 7.2 3.2c0 5-7.2 9.5-7.2 9.5z" fill="var(--heart-fill, none)" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    </symbol>
    <symbol id="i-plus" viewBox="0 0 24 24">
      <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    </symbol>
    <symbol id="i-star" viewBox="0 0 24 24">
      <path d="M12 3.4l2.6 5.4 5.9.8-4.3 4.2 1.1 5.9L12 16.9l-5.3 2.8 1.1-5.9L3.5 9.6l5.9-.8z" fill="currentColor"/>
    </symbol>
    <symbol id="i-check" viewBox="0 0 24 24">
      <path d="M4 12.5l5 5L20 6.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    </symbol>
    <symbol id="i-eye" viewBox="0 0 24 24">
      <path d="M2.2 12S5.8 5.5 12 5.5 21.8 12 21.8 12 18.2 18.5 12 18.5 2.2 12 2.2 12z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
      <circle cx="12" cy="12" r="2.7" fill="none" stroke="currentColor" stroke-width="1.5"/>
    </symbol>
    <symbol id="i-eye-off" viewBox="0 0 24 24">
      <path d="M2.2 12S5.8 5.5 12 5.5c1.7 0 3.2.5 4.5 1.2M21.8 12S18.2 18.5 12 18.5c-1.7 0-3.2-.5-4.5-1.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M4 4l16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
    </symbol>
    <symbol id="i-spark" viewBox="0 0 24 24">
      <path d="M12 2.5v19M2.5 12h19M5.3 5.3l13.4 13.4M18.7 5.3L5.3 18.7" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
    </symbol>

    <symbol id="art-pencils" viewBox="0 0 160 160">
      <use href="#sk-pencil" transform="translate(24 118) rotate(-58)"/>
      <use href="#sk-pencil" transform="translate(44 130) rotate(-49) scale(.92)"/>
      <use href="#sk-pencil" transform="translate(8 100) rotate(-63) scale(.88)"/>
      <path d="M108 128c8-3 15-2 22 2" fill="none" stroke="#C77D83" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>
    </symbol>

    <symbol id="art-sketching" viewBox="0 0 160 160">
      <rect x="30" y="28" width="76" height="98" rx="4" fill="#FFF9F4" stroke="#68465F" stroke-width="1.8"/>
      <rect x="30" y="28" width="76" height="14" rx="4" fill="#F5E3E0" stroke="#68465F" stroke-width="1.6"/>
      <path d="M42 23v9M54 23v9M66 23v9M78 23v9M90 23v9" stroke="#68465F" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="63" cy="77" r="18" fill="#F5E3E0" stroke="#68465F" stroke-width="1.4"/>
      <path d="M50 83c4 4 10 6 16 5M54 89c5 3 11 3 16 1" fill="none" stroke="#C77D83" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M40 52h54M40 110h34" stroke="#68465F" stroke-width="1" stroke-linecap="round" opacity=".4"/>
      <use href="#sk-pencil" transform="translate(66 132) rotate(-38) scale(.76)"/>
      <path d="M26 132c9-4 17-3 24 2" fill="none" stroke="#C77D83" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>
    </symbol>

    <symbol id="art-watercolour" viewBox="0 0 160 160">
      <path d="M30 78c-4-24 19-43 48-43 32 0 55 16 55 38 0 13-11 21-22 22-8 1-11 6-8 13 3 7-3 15-17 16-28 2-52-20-56-46z" fill="#FFF9F4" stroke="#68465F" stroke-width="1.8" stroke-linejoin="round"/>
      <ellipse cx="95" cy="98" rx="7" ry="5.5" transform="rotate(-14 95 98)" fill="#FFF9F4" stroke="#68465F" stroke-width="1.5"/>
      <circle cx="47" cy="65" r="7" fill="#F5E3E0" stroke="#68465F" stroke-width="1.2"/>
      <circle cx="65" cy="52" r="7.5" fill="#E8C4C4" stroke="#68465F" stroke-width="1.2"/>
      <circle cx="87" cy="49" r="7.5" fill="#C77D83" stroke="#68465F" stroke-width="1.2"/>
      <circle cx="109" cy="57" r="7" fill="#68465F" stroke="#68465F" stroke-width="1.2"/>
      <circle cx="118" cy="75" r="6" fill="#F0D8D4" stroke="#68465F" stroke-width="1.2"/>
      <path d="M48 91c6-7 16-6 21 0 4 5-3 12-11 11-7-1-13-6-10-11z" fill="#F5E3E0" stroke="#C77D83" stroke-width="1.2" opacity=".9"/>
      <g transform="rotate(38 92 84)">
        <rect x="87" y="64" width="9" height="62" rx="4.5" fill="#E8C4C4" stroke="#68465F" stroke-width="1.6"/>
        <rect x="85.5" y="53" width="12" height="11" rx="2" fill="#FFF9F4" stroke="#68465F" stroke-width="1.6"/>
        <path d="M86 53c0-9 2.8-16 5.5-20 2.7 4 5.5 11 5.5 20z" fill="#C77D83" stroke="#68465F" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M89 39c1-2.5 2-3.8 2.5-5 .5 1.2 1.5 2.5 2.5 5-1.5 1.5-3.5 1.5-5 0z" fill="#68465F"/>
      </g>
      <circle cx="129" cy="36" r="2.6" fill="#C77D83" opacity=".75"/>
      <path d="M29 128c8-3 15-2 22 2" fill="none" stroke="#C77D83" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>
    </symbol>

    <symbol id="art-palette" viewBox="0 0 160 160">
      <rect x="26" y="52" width="108" height="66" rx="12" fill="#FFF9F4" stroke="#68465F" stroke-width="1.8"/>
      <rect x="34" y="60" width="92" height="50" rx="8" fill="none" stroke="#68465F" stroke-width="1.2" opacity=".5"/>
      <rect x="40" y="67" width="18" height="16" rx="3" fill="#F5E3E0" stroke="#68465F" stroke-width="1"/>
      <rect x="63" y="67" width="18" height="16" rx="3" fill="#E8C4C4" stroke="#68465F" stroke-width="1"/>
      <rect x="86" y="67" width="18" height="16" rx="3" fill="#C77D83" stroke="#68465F" stroke-width="1"/>
      <rect x="109" y="67" width="18" height="16" rx="3" fill="#F0D8D4" stroke="#68465F" stroke-width="1"/>
      <rect x="40" y="89" width="18" height="16" rx="3" fill="#DDAFB0" stroke="#68465F" stroke-width="1"/>
      <rect x="63" y="89" width="18" height="16" rx="3" fill="#68465F" stroke="#68465F" stroke-width="1"/>
      <rect x="86" y="89" width="18" height="16" rx="3" fill="#FFF9F4" stroke="#68465F" stroke-width="1"/>
      <rect x="109" y="89" width="18" height="16" rx="3" fill="#E8C4C4" stroke="#68465F" stroke-width="1"/>
      <path d="M121 45c3-4 8-4 11 0" fill="none" stroke="#C77D83" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M31 129c6-2 11-2 16 1" fill="none" stroke="#C77D83" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>
    </symbol>

    <symbol id="art-brush" viewBox="0 0 160 160">
      <g transform="rotate(26 76 82)">
        <rect x="71" y="56" width="12" height="72" rx="5" fill="#E8C4C4" stroke="#68465F" stroke-width="1.8"/>
        <path d="M71 62h12" stroke="#68465F" stroke-width="1" opacity=".5"/>
        <rect x="68" y="42" width="18" height="14" rx="2" fill="#FFF9F4" stroke="#68465F" stroke-width="1.8"/>
        <path d="M68 47h18M68 52h18" stroke="#68465F" stroke-width="1" opacity=".5"/>
        <path d="M69 42c0-11 3.5-19 7.5-24 4 5 7.5 13 7.5 24z" fill="#C77D83" stroke="#68465F" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M73 24c1.5-3 3-4.5 4-6 1 1.5 2.5 3 4 6-2 2-6 2-8 0z" fill="#68465F"/>
      </g>
      <g transform="rotate(18 128 96)">
        <rect x="124" y="66" width="7" height="58" rx="3" fill="#F0D8D4" stroke="#68465F" stroke-width="1.6"/>
        <rect x="122" y="58" width="11" height="10" rx="2" fill="#FFF9F4" stroke="#68465F" stroke-width="1.6"/>
        <path d="M123 58c0-7 2-12 4.5-15 2.5 3 4.5 8 4.5 15z" fill="#C77D83" stroke="#68465F" stroke-width="1.6" stroke-linejoin="round"/>
      </g>
      <path d="M28 120c4-4 9-4 12 0s-4 9-8 6" fill="none" stroke="#C77D83" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>
    </symbol>

    <symbol id="art-book" viewBox="0 0 160 160">
      <path d="M80 55c-15-7-31-8-47-3v61c16-5 32-4 47 3 15-7 31-8 47-3V52c-16-5-32-4-47 3z" fill="#FFF9F4" stroke="#68465F" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M80 55v61" stroke="#68465F" stroke-width="1.2" opacity=".55"/>
      <path d="M42 64c5-1 10-1 15 0M42 72c5-1 10-1 15 0M42 80c4-1 8-1 12 0" fill="none" stroke="#68465F" stroke-width="1" stroke-linecap="round" opacity=".45"/>
      <path d="M97 103c2-12 6-20 16-27" fill="none" stroke="#C77D83" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M104 89c-5-1-8-5-8-10 5 0 9 3 9 8z" fill="#E8C4C4" stroke="#C77D83" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M108 82c-1-5 2-9 6-11 1 4-1 8-5 9z" fill="#E8C4C4" stroke="#C77D83" stroke-width="1.2" stroke-linejoin="round"/>
      <use href="#sk-pencil" transform="translate(30 130) rotate(-9) scale(.58)"/>
    </symbol>

    <symbol id="art-pens" viewBox="0 0 160 160">
      <use href="#sk-pen" transform="translate(30 42) rotate(-7 35 130)"/>
      <use href="#sk-pen" transform="translate(48 38) rotate(-3 53 126)"/>
      <use href="#sk-pen" transform="translate(66 40)"/>
      <use href="#sk-pen" transform="translate(84 38) rotate(3 89 126)"/>
      <use href="#sk-pen" transform="translate(102 42) rotate(7 107 130)"/>
      <path d="M36 142c10-3 20-3 30 1" fill="none" stroke="#C77D83" stroke-width="1.3" stroke-linecap="round" opacity=".6"/>
    </symbol>

    <symbol id="art-kit" viewBox="0 0 160 160">
      <rect x="28" y="38" width="66" height="90" rx="4" fill="#68465F"/>
      <rect x="34" y="44" width="54" height="78" rx="2" fill="none" stroke="#FFF9F4" stroke-width="1" opacity=".3"/>
      <path d="M86 38v90" stroke="#C77D83" stroke-width="2.4"/>
      <rect x="104" y="48" width="30" height="38" rx="2" fill="#FFF9F4" stroke="#68465F" stroke-width="1.5" transform="rotate(7 119 67)"/>
      <g transform="rotate(7 119 67)">
        <rect x="109" y="56" width="20" height="5" fill="#F5E3E0"/>
        <rect x="109" y="64" width="20" height="5" fill="#C77D83"/>
        <rect x="109" y="72" width="20" height="5" fill="#68465F" opacity=".7"/>
      </g>
      <circle cx="112" cy="112" r="15" fill="#F5E3E0" stroke="#68465F" stroke-width="1.6"/>
      <circle cx="112" cy="112" r="5" fill="#FFF9F4" stroke="#68465F" stroke-width="1.4"/>
      <use href="#sk-pencil" transform="translate(40 126) rotate(-14) scale(.6)"/>
    </symbol>

    <symbol id="art-eraser" viewBox="0 0 160 160">
      <path d="M38 82c-6-13 5-25 20-24 9 1 11 6 19 6 10 0 18 8 15 19-2 9-11 10-19 10-8-1-13 4-21 2-8-2-11-7-14-13z" fill="#F5E3E0" stroke="#68465F" stroke-width="1.8"/>
      <path d="M52 70c4-3 8-3 11-1M64 88c5 2 9 1 13-2M78 72c3-2 6-2 9 0" fill="none" stroke="#C77D83" stroke-width="1.2" stroke-linecap="round"/>
      <g transform="rotate(-6 108 110)">
        <rect x="88" y="94" width="42" height="34" rx="4" fill="#E8C4C4" stroke="#68465F" stroke-width="1.8"/>
        <rect x="96" y="101" width="26" height="9" rx="2" fill="#FFF9F4" stroke="#68465F" stroke-width="1.2" transform="rotate(-12 109 106)"/>
        <circle cx="109" cy="119" r="4.5" fill="#FFF9F4" stroke="#68465F" stroke-width="1.2"/>
      </g>
      <path d="M40 128c8-5 17-3 22 3-6 6-17 6-22-3z" fill="#F5E3E0" stroke="#68465F" stroke-width="1.4" stroke-linejoin="round"/>
    </symbol>

    <symbol id="art-roll" viewBox="0 0 160 160">
      <g transform="translate(52 98) rotate(-4 5 0)">
        <rect x="-5" y="-56" width="10" height="58" rx="3" fill="#F5E3E0" stroke="#68465F" stroke-width="1.5"/>
        <path d="M-5-56L0-67 5-56" fill="#FFF9F4" stroke="#68465F" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M-1.7-63.5L0-67 1.7-63.5z" fill="#68465F"/>
        <path d="M-5-22h10" stroke="#68465F" stroke-width="1" opacity=".4"/>
      </g>
      <g transform="translate(78 94) rotate(2 8 0)">
        <rect x="-5" y="-60" width="10" height="62" rx="3" fill="#E8C4C4" stroke="#68465F" stroke-width="1.5"/>
        <path d="M-5-60L0-71 5-60" fill="#FFF9F4" stroke="#68465F" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M-1.7-67.5L0-71 1.7-67.5z" fill="#68465F"/>
        <path d="M-5-26h10" stroke="#68465F" stroke-width="1" opacity=".4"/>
      </g>
      <g transform="translate(104 100) rotate(6 4 0)">
        <rect x="-5" y="-52" width="10" height="54" rx="3" fill="#F0D8D4" stroke="#68465F" stroke-width="1.5"/>
        <path d="M-5-52L0-63 5-52" fill="#FFF9F4" stroke="#68465F" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M-1.7-59.5L0-63 1.7-59.5z" fill="#68465F"/>
      </g>
      <rect x="26" y="70" width="108" height="50" rx="12" fill="#F0D8D4" stroke="#68465F" stroke-width="1.8"/>
      <rect x="34" y="78" width="92" height="34" rx="7" fill="none" stroke="#68465F" stroke-width="1" stroke-dasharray="2 4" opacity=".55"/>
      <path d="M134 92c12 3 14 12 4 16" fill="none" stroke="#C77D83" stroke-width="1.6" stroke-linecap="round"/>
    </symbol>
  </svg>`;

  /* -------------------------------------------------------
     Shell markup
     ------------------------------------------------------- */
  const headerHTML = `
    <a class="skip-link" href="#main">Skip to content</a>
    <div class="announce" role="note">
      <strong>Complimentary delivery</strong> over Tk. 2,500 &middot; hand-wrapped in Dhaka
      <a href="collection.jsp">Collection</a>
    </div>
    <header class="site-header">
      <div class="wrap header-inner">
        <button class="icon-btn menu-btn" data-menu-open aria-label="Open menu" aria-expanded="false">
          <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-menu"></use></svg>
        </button>
        <a class="brand brand-logo" href="index.jsp" aria-label="Sketchify home">
          <img src="assets/img/logo.png" alt="Sketchify" width="720" height="310">
        </a>
        <nav class="main-nav" aria-label="Primary">
          <a href="journal.jsp" data-nav="journal">Journal</a>
          <a href="starter.jsp" data-nav="starter">Start here</a>
          <a href="collection.jsp" data-nav="collection">Collection</a>
          <a href="about.jsp" data-nav="about">About</a>
          <a href="wishlist.jsp" data-nav="wishlist">Wishlist</a>
        </nav>
        <div class="header-actions">
          <button class="icon-btn" data-search-open aria-label="Search products" title="Search">
            <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg>
          </button>
          <a class="icon-btn account-btn" href="profile.jsp" data-account aria-label="My profile and account" title="My Profile">
            <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-user"></use></svg>
          </a>
          <a class="icon-btn bag" href="cart.jsp" data-bag aria-label="Shopping bag" title="Cart">
            <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-bag"></use></svg>
            <span class="bag-count" data-bag-count hidden>0</span>
          </a>
        </div>
      </div>
    </header>
    <div class="mobile-menu" data-mobile-menu aria-hidden="true">
      <div class="mobile-menu-head">
        <a class="brand brand-logo mobile-menu-logo" href="index.jsp" aria-label="Sketchify home">
          <img src="assets/img/logo.png" alt="Sketchify" width="720" height="310">
        </a>
        <button class="icon-btn" data-menu-close aria-label="Close menu">
          <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-close"></use></svg>
        </button>
      </div>
      <nav class="mobile-links" aria-label="Mobile">
        <a href="journal.jsp">Journal <span>01</span></a>
        <a href="starter.jsp">Start here <span>02</span></a>
        <a href="collection.jsp">Collection <span>03</span></a>
        <a href="about.jsp">About <span>04</span></a>
        <a href="wishlist.jsp">Wishlist <span>05</span></a>
        <a href="cart.jsp">Shopping bag <span>06</span></a>
        <a href="profile.jsp">My profile <span>07</span></a>
        <a href="login.jsp">Sign in <span>08</span></a>
      </nav>
      <div class="mobile-menu-foot">
        <span>Dhaka, Bangladesh</span>
        <span>Est. 2026</span>
      </div>
    </div>
    <div class="search-overlay" data-search-overlay>
      <div class="search-panel">
        <div class="wrap">
          <form class="search-form" role="search" data-search-form>
            <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg>
            <input type="search" name="q" placeholder="Search pencils, paper, paints&hellip;" aria-label="Search products" autocomplete="off">
            <button type="button" class="icon-btn" data-search-close aria-label="Close search">
              <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-close"></use></svg>
            </button>
          </form>
          <p class="search-hint">Try
            <button type="button" data-search-term="watercolour">watercolour</button>
            <button type="button" data-search-term="sketchbook">sketchbook</button>
            <button type="button" data-search-term="starter kit">starter kit</button>
          </p>
        </div>
      </div>
    </div>`;

  const footerHTML = `
    <footer class="site-footer" id="about">
      <div class="wrap">
        <div class="footer-top">
          <div class="footer-brand">
            <a class="brand" href="index.jsp" aria-label="Sketchify home">
              <span class="brand-type">Sketchify</span>
            </a>
            <p class="footer-tagline">Tools and quiet guidance for a slower kind of making.</p>
            <p class="footer-meta">Stationery &amp; art supplies &middot; Dhaka, Bangladesh</p>
          </div>
          <div class="footer-cols">
            <div class="footer-col">
              <h4>Studio</h4>
              <a href="journal.jsp">The journal</a>
              <a href="starter.jsp">Starter guides</a>
              <a href="about.jsp">Our story</a>
              <a href="profile.jsp">Creative profile</a>
            </div>
            <div class="footer-col">
              <h4>Support</h4>
              <a href="collection.jsp">Shipping &amp; returns</a>
              <a href="profile.jsp#orders">Order tracking</a>
              <a href="collection.jsp">Questions</a>
              <a href="profile.jsp#saved">Contact</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} Sketchify</p>
          <div class="footer-bottom-end">
            <a class="footer-top-link" href="#main">
              Back to top
              <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-arrow-up"></use></svg>
            </a>
            <nav aria-label="Legal">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
            </nav>
          </div>
        </div>
      </div>
    </footer>`;

  /* Inject sprite + shell */
  const spriteHost = document.createElement("div");
  spriteHost.innerHTML = sprite;
  document.body.prepend(spriteHost.firstElementChild);

  const headerHost = $("[data-site-header]");
  if (headerHost) headerHost.innerHTML = headerHTML;
  const footerHost = $("[data-site-footer]");
  if (footerHost) footerHost.innerHTML = footerHTML;

  const page = document.body.dataset.page;
  if (page === "collection" || page === "about" || page === "journal" || page === "wishlist" || page === "starter") {
    const link = $(`[data-nav="${page}"]`);
    if (link) link.setAttribute("aria-current", "page");
  }
  if (page === "cart" || page === "checkout") {
    const bagLink = $("[data-bag]");
    if (bagLink) bagLink.setAttribute("aria-current", "page");
  }
  if (page === "profile") {
    const accountLink = $("[data-account]");
    if (accountLink) accountLink.setAttribute("aria-current", "page");
  }

  const siteHeader = $(".site-header");
  if (siteHeader) {
    const syncHeaderScroll = () => {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 38);
    };
    window.addEventListener("scroll", syncHeaderScroll, { passive: true });
    syncHeaderScroll();
  }

  /* -------------------------------------------------------
     Toast
     ------------------------------------------------------- */
  const toastEl = document.createElement("div");
  toastEl.className = "toast";
  toastEl.setAttribute("role", "status");
  toastEl.setAttribute("aria-live", "polite");
  document.body.appendChild(toastEl);
  let toastTimer = null;

  function toast(message, opts) {
    toastEl.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-check"></use></svg><span></span>';
    toastEl.querySelector("span").textContent = message;
    if (opts && opts.actionLabel && opts.actionHref && page !== "cart") {
      const act = document.createElement("a");
      act.className = "toast-action";
      act.href = opts.actionHref;
      act.textContent = opts.actionLabel;
      toastEl.appendChild(act);
    }
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 3600);
  }
  window.SketchifyToast = toast;

  /* -------------------------------------------------------
     Bag (itemised cart state)
     ------------------------------------------------------- */
  const BAG_KEY = "sketchify.bag";
  const BAG_ITEMS_KEY = "sketchify.bag.items";
  const bagCount = $("[data-bag-count]");

  function parsePrice(val, fallback) {
    if (typeof val === "number" && Number.isFinite(val)) return Math.max(0, Math.round(val));
    const digits = String(val || "").replace(/[^\d]/g, "");
    const n = digits ? parseInt(digits, 10) : NaN;
    return Number.isFinite(n) && n >= 0 ? n : (fallback || 0);
  }

  function normalizeBagItem(raw) {
    if (!raw || !raw.name) return null;
    const name = String(raw.name).replace(/\s+/g, " ").trim();
    if (!name) return null;
    const numPrice = parsePrice(raw.numPrice !== undefined ? raw.numPrice : raw.price, 0);
    const qty = Math.max(1, Math.min(99, parseInt(raw.qty, 10) || 1));
    return {
      id: raw.id ? (parseInt(raw.id, 10) || null) : null,
      slug: raw.slug ? String(raw.slug).trim() : "",
      name: name,
      title: raw.title ? String(raw.title).replace(/\s+/g, " ").trim() : name,
      price: raw.price && String(raw.price).trim() ? String(raw.price).trim() : money(numPrice),
      numPrice: numPrice,
      qty: qty,
      label: raw.label ? String(raw.label).replace(/\s+/g, " ").trim() : "Studio piece",
      desc: raw.desc ? String(raw.desc).replace(/\s+/g, " ").trim() : "",
      img: raw.img ? String(raw.img).trim() : "",
      width: raw.width ? String(raw.width) : "",
      height: raw.height ? String(raw.height) : "",
      alt: raw.alt ? String(raw.alt) : name,
      tone: raw.tone === "tone-2" ? "tone-2" : "",
      addedAt: raw.addedAt || Date.now(),
    };
  }

  function readBagItems() {
    try {
      const raw = localStorage.getItem(BAG_ITEMS_KEY);
      if (!raw) {
        if (localStorage.getItem(BAG_KEY)) localStorage.setItem(BAG_KEY, "0");
        return [];
      }
      const list = JSON.parse(raw);
      if (!Array.isArray(list)) return [];
      return list.map(normalizeBagItem).filter(Boolean);
    } catch (err) {
      return [];
    }
  }

  function totalBagQty(items) {
    return (items || readBagItems()).reduce((sum, item) => sum + (item.qty || 1), 0);
  }

  function bagSubtotal(items) {
    return (items || readBagItems()).reduce((sum, item) => sum + (item.numPrice || 0) * (item.qty || 1), 0);
  }

  function paintBag(animate = true, itemsArg) {
    const n = totalBagQty(itemsArg);
    if (!bagCount) return;
    bagCount.textContent = n > 99 ? "99+" : String(n);
    bagCount.hidden = n === 0;
    if (animate && n > 0) {
      bagCount.classList.remove("bump");
      void bagCount.offsetWidth;
      bagCount.classList.add("bump");
    }
  }

  function writeBagItems(items, animate = true) {
    const clean = (items || []).map(normalizeBagItem).filter(Boolean);
    const total = totalBagQty(clean);
    try {
      localStorage.setItem(BAG_ITEMS_KEY, JSON.stringify(clean));
      localStorage.setItem(BAG_KEY, String(total));
    } catch (err) {
      /* storage unavailable */
    }
    paintBag(animate, clean);
    window.dispatchEvent(new CustomEvent("sketchify:bagchange", { detail: { items: clean, total } }));
    return clean;
  }

  function mergeIntoList(list, rawItem, qtyDelta = 1) {
    const item = normalizeBagItem({ ...rawItem, qty: qtyDelta });
    if (!item) return list;
    const key = item.name.toLowerCase();
    const idx = list.findIndex((entry) =>
      (entry.id && item.id && entry.id === item.id) || entry.name.toLowerCase() === key
    );
    if (idx > -1) {
      const existing = list[idx];
      list[idx] = {
        ...existing,
        id: existing.id || item.id || null,
        slug: existing.slug || item.slug || "",
        numPrice: existing.numPrice || item.numPrice,
        price: existing.price || item.price,
        img: existing.img || item.img,
        desc: existing.desc || item.desc,
        label: existing.label || item.label,
        qty: Math.min(99, (existing.qty || 1) + (qtyDelta || 1)),
      };
    } else {
      list.unshift(item);
    }
    return list;
  }

  function addBagItem(snapshot, qty = 1) {
    const list = readBagItems();
    mergeIntoList(list, snapshot, qty);
    return writeBagItems(list, true);
  }

  function addBagMany(snapshots) {
    const list = readBagItems();
    (snapshots || []).forEach((snap) => mergeIntoList(list, snap, snap.qty || 1));
    return writeBagItems(list, true);
  }

  function setBagQty(name, qty) {
    const key = String(name || "").trim().toLowerCase();
    const list = readBagItems();
    const next = [];
    list.forEach((item) => {
      if (item.name.toLowerCase() === key) {
        if (qty > 0) next.push({ ...item, qty: Math.min(99, Math.round(qty)) });
      } else {
        next.push(item);
      }
    });
    return writeBagItems(next, false);
  }

  function removeBagItem(name) {
    const key = String(name || "").trim().toLowerCase();
    const next = readBagItems().filter((item) => item.name.toLowerCase() !== key);
    return writeBagItems(next, false);
  }

  function clearBag() {
    return writeBagItems([], false);
  }

  window.SketchifyBag = {
    read: readBagItems,
    write: writeBagItems,
    add: addBagItem,
    addMany: addBagMany,
    setQty: setBagQty,
    remove: removeBagItem,
    clear: clearBag,
    totalCount: () => totalBagQty(),
    subtotal: () => bagSubtotal(),
    money,
    parsePrice,
  };

  paintBag(false);

  window.addEventListener("storage", (e) => {
    if (e.key === BAG_ITEMS_KEY || e.key === BAG_KEY) {
      paintBag(false);
      window.dispatchEvent(new CustomEvent("sketchify:bagchange", { detail: { items: readBagItems() } }));
    }
  });

  function bagSnapshotFromRow(row) {
    if (!row) return null;
    const addBtn = row.querySelector("[data-add]");
    const strong = row.querySelector(".st-basket-info strong");
    const descEl = row.querySelector(".st-basket-info span");
    const chk = row.querySelector("[data-basket-check]");
    const priceEl = row.querySelector(".p");
    const img = row.querySelector(".st-basket-thumb img");
    const thumb = row.querySelector(".st-basket-thumb");
    const rawName = (addBtn && addBtn.dataset.name) || (strong ? strong.textContent : "") || "Starter piece";
    const numPrice = parsePrice(
      (chk && chk.dataset.itemPrice) || (priceEl ? priceEl.textContent : ""),
      0
    );
    return {
      name: rawName.replace(/\s+/g, " ").trim(),
      title: strong ? strong.textContent.replace(/\s+/g, " ").trim() : rawName.trim(),
      numPrice,
      price: money(numPrice),
      label: "Starter pick",
      desc: descEl ? descEl.textContent.replace(/\s+/g, " ").trim() : "",
      img: img ? img.getAttribute("src") : "",
      width: img ? img.getAttribute("width") : "",
      height: img ? img.getAttribute("height") : "",
      alt: img ? img.getAttribute("alt") : rawName,
      tone: thumb && thumb.classList.contains("tone-2") ? "tone-2" : "",
    };
  }

  function bagSnapshotFromButton(btn) {
    const card = btn.closest(".product-card");
    if (card) {
      const img = card.querySelector(".product-photo");
      const media = card.querySelector(".product-media");
      const priceEl = card.querySelector(".price");
      const labelEl = card.querySelector(".product-meta > span");
      const descEl = card.querySelector(".product-desc");
      const titleEl = card.querySelector("h3");
      const name = (btn.dataset.name || (titleEl ? titleEl.textContent : "") || "Studio piece")
        .replace(/\s+/g, " ")
        .trim();
      const numPrice = parsePrice(card.dataset.price || (priceEl ? priceEl.textContent : ""), 0);
      return {
        id: card.dataset.id ? (parseInt(card.dataset.id, 10) || null) : null,
        slug: card.dataset.slug ? String(card.dataset.slug).trim() : "",
        name,
        title: titleEl ? titleEl.textContent.replace(/\s+/g, " ").trim() : name,
        numPrice,
        price: priceEl ? priceEl.textContent.trim() : money(numPrice),
        label: labelEl ? labelEl.textContent.trim() : "Collection",
        desc: descEl ? descEl.textContent.replace(/\s+/g, " ").trim() : "",
        img: img ? img.getAttribute("src") : "",
        width: img ? img.getAttribute("width") : "",
        height: img ? img.getAttribute("height") : "",
        alt: img ? img.getAttribute("alt") : name,
        tone: media && media.classList.contains("tone-2") ? "tone-2" : "",
      };
    }

    const trio = btn.closest(".st-trio-item");
    if (trio) {
      const img = trio.querySelector(".st-trio-thumb img");
      const thumb = trio.querySelector(".st-trio-thumb");
      const priceEl = trio.querySelector(".price");
      const roleEl = trio.querySelector(".st-trio-role");
      const tipEl = trio.querySelector(".st-trio-tip");
      const titleEl = trio.querySelector("h4");
      const name = (btn.dataset.name || (titleEl ? titleEl.textContent : "") || "Studio piece")
        .replace(/\s+/g, " ")
        .trim();
      const numPrice = parsePrice(priceEl ? priceEl.textContent : "", 0);
      return {
        id: card.dataset.id ? (parseInt(card.dataset.id, 10) || null) : null,
        slug: card.dataset.slug ? String(card.dataset.slug).trim() : "",
        name,
        title: titleEl ? titleEl.textContent.replace(/\s+/g, " ").trim() : name,
        numPrice,
        price: priceEl ? priceEl.textContent.trim() : money(numPrice),
        label: roleEl ? roleEl.textContent.replace(/\s+/g, " ").trim() : "Practice tool",
        desc: tipEl ? tipEl.textContent.replace(/\s+/g, " ").trim() : "",
        img: img ? img.getAttribute("src") : "",
        width: img ? img.getAttribute("width") : "",
        height: img ? img.getAttribute("height") : "",
        alt: img ? img.getAttribute("alt") : name,
        tone: thumb && thumb.classList.contains("tone-2") ? "tone-2" : "",
      };
    }

    const row = btn.closest(".st-basket-row");
    if (row) return bagSnapshotFromRow(row);

    const numPrice = parsePrice(btn.dataset.price || 0, 0);
    return {
      name: (btn.dataset.name || "That piece").trim(),
      numPrice,
      price: money(numPrice),
      label: "Studio piece",
    };
  }

  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      const snap = bagSnapshotFromButton(addBtn);
      if (snap) {
        addBagItem(snap, 1);
        toast(snap.name + " \u2014 added to your bag.", {
          actionLabel: "View bag",
          actionHref: "cart.jsp",
        });
      }
      return;
    }

    const bundleBtn = e.target.closest("[data-add-bundle]");
    if (bundleBtn) {
      const card = bundleBtn.closest(".st-budget-card");
      const items = [];
      if (card) {
        card.querySelectorAll(".st-basket-row").forEach((row) => {
          const chk = row.querySelector("[data-basket-check]");
          if (chk && !chk.checked) return;
          const snap = bagSnapshotFromRow(row);
          if (snap) items.push(snap);
        });
      }
      if (items.length) {
        addBagMany(items);
        toast(
          (bundleBtn.dataset.addBundle || "Starter basket") +
            " (" +
            items.length +
            (items.length === 1 ? " piece" : " pieces") +
            ") \u2014 added to your bag.",
          { actionLabel: "View bag", actionHref: "cart.jsp" }
        );
      }
    }
  });

  const WISH_KEY = "sketchify.wish";

  function wishName(label) {
    return (label || "")
      .replace(/^Save\s+/i, "")
      .replace(/\s+to wishlist$/i, "")
      .trim();
  }

  /* Entries are objects so the wishlist page can render without refetching
     the catalogue. Older string entries are migrated to { name } on read. */
  function readWish() {
    try {
      const raw = localStorage.getItem(WISH_KEY);
      const list = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(list)) return [];
      return list
        .map((item) => {
          if (typeof item === "string") return { name: wishName(item) };
          return item && item.name ? item : null;
        })
        .filter(Boolean);
    } catch (err) {
      return [];
    }
  }

  function writeWish(list) {
    try {
      localStorage.setItem(WISH_KEY, JSON.stringify(list));
    } catch (err) {
      /* storage unavailable */
    }
  }

  function wishSnapshot(card, name) {
    const img = card ? card.querySelector(".product-photo") : null;
    const media = card ? card.querySelector(".product-media") : null;
    const price = card ? card.querySelector(".price") : null;
    const label = card ? card.querySelector(".product-meta > span") : null;
    const desc = card ? card.querySelector(".product-desc") : null;
    const rating = card ? card.querySelector(".rating > span") : null;
    return {
      name: name,
      price: price ? price.textContent.trim() : "",
      label: label ? label.textContent.trim() : "",
      desc: desc ? desc.textContent.trim() : "",
      rating: (card && card.dataset.rating) || (rating ? rating.textContent.trim() : ""),
      img: img ? img.getAttribute("src") : "",
      width: img ? img.getAttribute("width") : "",
      height: img ? img.getAttribute("height") : "",
      alt: img ? img.getAttribute("alt") : "",
      tone: media && media.classList.contains("tone-2") ? "tone-2" : "",
      savedAt: Date.now()
    };
  }

  const savedWish = readWish();
  $$("[data-wish]").forEach((btn, idx) => {
    const label = btn.getAttribute("aria-label") || String(idx);
    const name = wishName(label) || label;
    const card = btn.closest(".product-card");
    if (savedWish.some((item) => item.name === name)) btn.setAttribute("aria-pressed", "true");
    btn.addEventListener("click", () => {
      const on = btn.getAttribute("aria-pressed") === "true";
      const list = readWish();
      const at = list.findIndex((item) => item.name === name);
      btn.setAttribute("aria-pressed", String(!on));
      if (on) {
        if (at > -1) list.splice(at, 1);
      } else if (at < 0) {
        list.unshift(wishSnapshot(card, name));
      }
      writeWish(list);
      toast(on ? "Removed from your wishlist." : "Saved to your wishlist.");
    });
  });

  /* -------------------------------------------------------
     Mobile menu
     ------------------------------------------------------- */
  const mobileMenu = $("[data-mobile-menu]");
  const menuOpen = $("[data-menu-open]");

  function lockScroll(lock) {
    document.body.style.overflow = lock ? "hidden" : "";
  }

  function openMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.add("is-open");
    mobileMenu.setAttribute("aria-hidden", "false");
    if (menuOpen) menuOpen.setAttribute("aria-expanded", "true");
    lockScroll(true);
  }

  function closeMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    if (menuOpen) menuOpen.setAttribute("aria-expanded", "false");
    lockScroll(false);
  }

  if (menuOpen) menuOpen.addEventListener("click", openMenu);
  const menuClose = $("[data-menu-close]");
  if (menuClose) menuClose.addEventListener("click", closeMenu);
  $$("[data-mobile-menu] a").forEach((a) => a.addEventListener("click", closeMenu));

  /* -------------------------------------------------------
     Search overlay
     ------------------------------------------------------- */
  const searchOverlay = $("[data-search-overlay]");
  const searchInput = searchOverlay ? $("input[name='q']", searchOverlay) : null;

  function openSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.add("is-open");
    lockScroll(true);
    setTimeout(() => searchInput && searchInput.focus(), 220);
  }

  function closeSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.remove("is-open");
    lockScroll(false);
  }

  const searchOpen = $("[data-search-open]");
  if (searchOpen) searchOpen.addEventListener("click", openSearch);
  const searchClose = $("[data-search-close]");
  if (searchClose) searchClose.addEventListener("click", closeSearch);
  if (searchOverlay) {
    searchOverlay.addEventListener("click", (e) => {
      if (e.target === searchOverlay) closeSearch();
    });
  }

  const searchForm = $("[data-search-form]");
  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = searchForm.querySelector("input[name='q']").value.trim();
      window.location.href = "collection.jsp" + (q ? "?q=" + encodeURIComponent(q) : "");
    });
  }

  $$("[data-search-term]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!searchInput) return;
      searchInput.value = btn.dataset.searchTerm;
      searchForm.requestSubmit();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMenu();
      closeSearch();
      closeFilters();
    }
  });

  /* -------------------------------------------------------
     Newsletter (prototype)
     ------------------------------------------------------- */
  const newsForm = $("[data-newsletter]");
  if (newsForm) {
    newsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      toast("You're on the studio list — this is a front-end prototype.");
      newsForm.reset();
    });
  }

  /* -------------------------------------------------------
     Smooth delayed page-open entrance & scroll reveals
     ------------------------------------------------------- */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function staggerCards(elements, baseDelay = 40, stepDelay = 55) {
    const list = Array.from(elements || []).filter(
      (el) => el && !el.hidden && !el.closest("[hidden]")
    );
    if (!list.length) return;
    if (reduceMotion) {
      list.forEach((el) => el.classList.remove("sk-card-in"));
      return;
    }
    list.forEach((el, idx) => {
      const delay = Math.min(380, baseDelay + idx * stepDelay);
      el.classList.remove("sk-card-in");
      el.style.setProperty("--card-delay", delay + "ms");
      void el.offsetWidth;
      el.classList.add("sk-card-in");
    });
  }

  function runPageEntrance() {
    if (reduceMotion) return;
    const selectors = [
      ".hero-copy > *",
      ".hero-stage",
      ".page-hero .crumbs",
      ".page-hero .eyebrow",
      ".page-hero h1",
      ".page-hero .page-hero-lead",
      ".page-hero .hero-actions",
      ".page-hero .shop-deck-wrap",
      ".page-hero .wish-hero-grid",
      ".st-hero .crumbs",
      ".st-hero .st-hero-title",
      ".st-hero .st-hero-actions",
      ".st-hero .st-accordion",
      ".ab-hero .crumbs",
      ".ab-hero .ab-hero-copy > *",
      ".ab-hero .ab-bento",
      ".auth-visual-content > *",
      ".auth-card",
      ".cart-masthead > *",
      ".cart-ledger",
      ".cart-summary",
      ".ck-head > *",
      ".ck-form-col",
      ".ck-summary",
      ".pf-banner",
      ".pf-passport",
      ".pf-stage",
      ".jn-mast-title",
      ".jn-hero > .jn-tile",
      ".jn-hero-lead",
      ".jn-dispatch-slip",
    ];
    const seen = new Set();
    const targets = [];
    selectors.forEach((sel) => {
      $$(sel).forEach((el) => {
        if (seen.has(el) || el.hidden || el.closest("[hidden]") || el.classList.contains("reveal")) return;
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0 && rect.top < window.innerHeight * 1.15) {
          seen.add(el);
          targets.push(el);
        }
      });
    });

    targets.forEach((el, idx) => {
      const delay = Math.min(360, 55 + idx * 75);
      el.style.setProperty("--enter-delay", delay + "ms");
      el.classList.add("sk-enter");
    });

    if (page === "wishlist") {
      staggerCards($$("[data-wishlist-grid] > .product-card"), 90, 65);
    }
  }

  const REVEAL_SELECTORS = [
    ".section-head",
    ".st-sec-head",
    ".ab-sec-head",
    ".why-grid > *",
    ".split-banner",
    ".journal-stats > *",
    ".j-card",
    ".practice-card",
    ".ab-note-card",
    ".ab-tile",
    ".ab-feat",
    ".ab-level-card",
    ".ab-quote-box",
    ".st-budget-card",
    ".st-matrix-wrap",
    ".st-kits-grid > .product-card",
    ".product-grid:not(.shop-grid) > .product-card",
    ".site-footer .footer-top",
  ];

  let revealObserver = null;

  function settleReveal(el, delayMs) {
    if (!el || el.classList.contains("is-settled")) return;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      el.classList.add("is-settled");
    };
    el.addEventListener("transitionend", (e) => {
      if (e.target === el && e.propertyName === "opacity") finish();
    }, { once: true });
    window.setTimeout(finish, delayMs + 960);
  }

  function observeReveals(root) {
    const scope = root || document;
    REVEAL_SELECTORS.forEach((sel) => {
      $$(sel, scope).forEach((el) => {
        if (
          el.classList.contains("reveal") ||
          el.classList.contains("sk-enter") ||
          el.hidden ||
          el.closest("[hidden]") ||
          el.closest(".shop-grid")
        ) {
          return;
        }
        if (getComputedStyle(el).position === "sticky") return;
        el.classList.add("reveal");
      });
    });

    const items = $$(".reveal:not(.is-visible)", scope);
    if (!items.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => {
        el.classList.add("is-visible", "is-settled");
      });
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          const incoming = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => {
              const dy = a.boundingClientRect.top - b.boundingClientRect.top;
              return Math.abs(dy) > 20 ? dy : a.boundingClientRect.left - b.boundingClientRect.left;
            });

          incoming.forEach((entry, idx) => {
            const el = entry.target;
            const delay = Math.min(385, 65 + idx * 80);
            el.style.setProperty("--reveal-delay", delay + "ms");
            el.classList.add("is-visible");
            settleReveal(el, delay);
            revealObserver.unobserve(el);
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
      );
    }

    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) {
        revealObserver.observe(el);
      } else {
        revealObserver.observe(el);
      }
    });
  }

  runPageEntrance();
  observeReveals(document);

  window.SketchifyMotion = {
    stagger: staggerCards,
    observe: observeReveals,
  };

  /* Smooth anchor scrolling with sticky header clearance */
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute("href");
    if (!id || id === "#") return;
    const target = $(id);
    if (!target) return;
    e.preventDefault();
    if (id === "#main") {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      return;
    }
    const offset = siteHeader ? siteHeader.getBoundingClientRect().height + 16 : 88;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
    window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* -------------------------------------------------------
     Shop hero stacked photo deck (Instagram-style cycle)
     ------------------------------------------------------- */
  const deckEl = $("[data-deck]");
  if (deckEl) {
    const wrapEl = $("[data-deck-wrap]");
    const deckCards = $$(".deck-card", deckEl);
    const statusEl = $("[data-deck-status]");
    const prevDeck = $("[data-deck-prev]");
    const nextDeck = $("[data-deck-next]");
    const total = deckCards.length;
    let activeIdx = 0;
    let locked = false;
    let timer = null;

    function syncDeck() {
      deckCards.forEach((card, i) => {
        const offset = (i - activeIdx + total) % total;
        card.dataset.pos = offset <= 3 ? String(offset) : "rest";
      });
      if (statusEl) {
        statusEl.textContent =
          String(activeIdx + 1).padStart(2, "0") +
          " / " +
          String(total).padStart(2, "0");
      }
    }

    function advanceDeck(dir = 1) {
      if (locked || total < 2) return;
      locked = true;
      const topCard = deckCards[activeIdx];
      topCard.classList.add("is-leaving");
      activeIdx = (activeIdx + dir + total) % total;
      syncDeck();
      window.setTimeout(() => {
        topCard.classList.remove("is-leaving");
        locked = false;
      }, 440);
    }

    function startAuto() {
      stopAuto();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      timer = window.setInterval(() => advanceDeck(1), 4000);
    }

    function stopAuto() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    let startX = null;
    deckEl.addEventListener("pointerdown", (e) => {
      startX = e.clientX;
    });
    deckEl.addEventListener("pointerup", (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 28) {
        advanceDeck(dx < 0 ? 1 : -1);
      } else {
        advanceDeck(1);
      }
      startAuto();
    });

    deckEl.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        advanceDeck(1);
        startAuto();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        advanceDeck(-1);
        startAuto();
      }
    });

    if (prevDeck) {
      prevDeck.addEventListener("click", () => {
        advanceDeck(-1);
        startAuto();
      });
    }
    if (nextDeck) {
      nextDeck.addEventListener("click", () => {
        advanceDeck(1);
        startAuto();
      });
    }

    if (wrapEl) {
      wrapEl.addEventListener("mouseenter", stopAuto);
      wrapEl.addEventListener("mouseleave", startAuto);
    }

    syncDeck();
    startAuto();
  }

  /* -------------------------------------------------------
     Shop: filters, sort, pagination
     ------------------------------------------------------- */
  const grid = $("[data-grid]");

  function closeFilters() {
    const sidebar = $("[data-filters]");
    const overlay = $("[data-filters-overlay]");
    if (!sidebar || !sidebar.classList.contains("is-open")) return;
    sidebar.classList.remove("is-open");
    if (overlay) overlay.classList.remove("is-open");
    lockScroll(false);
  }

  if (grid) {
    const cards = $$(".product-card", grid);
    const perPage = 12;
    const countEl = $("[data-count]");
    const emptyEl = $("[data-empty]");
    const pagination = $("[data-pagination]");
    const sortBox = $("[data-sort-box]");
    const sortBtn = $("[data-sort-btn]");
    const sortValEl = $("[data-sort-val]");
    const sortMenu = $("[data-sort-menu]");
    const sortOpts = $$("[data-sort-opt]");
    const sidebar = $("[data-filters]");
    const overlay = $("[data-filters-overlay]");

    const params = new URLSearchParams(window.location.search);
    const state = {
      cats: new Set(),
      level: "all",
      price: "all",
      stock: false,
      q: (params.get("q") || "").trim().toLowerCase(),
      sort: "featured",
      page: 1,
    };

    const catInputs = $$('input[name="cat"]');
    const levelInputs = $$('input[name="level"]');
    const priceInputs = $$('input[name="price"]');
    const stockInput = $('[data-filter="stock"]');

    const lifestyleCats = new Set(["cameras", "bags", "cups-decor", "plush-gifts", "others"]);

    function match(card) {
      const price = Number(card.dataset.price);
      if (state.cats.size && !state.cats.has(card.dataset.category)) return false;
      if (state.level !== "all" && !lifestyleCats.has(card.dataset.category) && card.dataset.level !== state.level) return false;
      if (state.price === "under" && price >= 500) return false;
      if (state.price === "mid" && (price < 500 || price > 1000)) return false;
      if (state.price === "high" && (price <= 1000 || price > 2000)) return false;
      if (state.price === "over" && price <= 2000) return false;
      if (state.stock && card.dataset.stock !== "true") return false;
      if (state.q && !card.dataset.name.includes(state.q)) return false;
      return true;
    }

    /* Alphabetical tie-breaker so equal prices or ratings stay predictable. */
    const nameOf = (card) => {
      const title = card.querySelector("h3");
      return (title ? title.textContent : "").replace(/\s+/g, " ").trim().toLowerCase();
    };
    const byName = (a, b) => nameOf(a).localeCompare(nameOf(b));

    function render() {
      let list = cards.filter(match);

      switch (state.sort) {
        case "price-asc":
          list.sort((a, b) => a.dataset.price - b.dataset.price || byName(a, b));
          break;
        case "price-desc":
          list.sort((a, b) => b.dataset.price - a.dataset.price || byName(a, b));
          break;
        case "rating":
          list.sort((a, b) => b.dataset.rating - a.dataset.rating || byName(a, b));
          break;
        case "newest":
          list.sort((a, b) => b.dataset.index - a.dataset.index || byName(a, b));
          break;
        default:
          list.sort((a, b) => a.dataset.index - b.dataset.index || byName(a, b));
      }

      /* Reorder the grid so sorted results render in order. */
      list.forEach((card) => grid.appendChild(card));

      const pages = Math.max(1, Math.ceil(list.length / perPage));
      state.page = Math.min(state.page, pages);
      const start = (state.page - 1) * perPage;
      const visibleList = list.slice(start, start + perPage);
      const visible = new Set(visibleList);

      cards.forEach((card) => {
        card.hidden = !visible.has(card);
      });

      if (countEl) countEl.textContent = String(list.length);
      if (emptyEl) emptyEl.hidden = list.length !== 0;
      if (grid) grid.hidden = list.length === 0;
      if (pagination) pagination.hidden = list.length <= perPage;

      renderPagination(pages);
      staggerCards(visibleList, 35, 50);
    }

    function renderPagination(pages) {
      if (!pagination) return;
      const cur = state.page;
      const buttons = [];
      const addBtn = (p) => {
        buttons.push(
          '<button type="button" data-page-go="' +
            p +
            '"' +
            (p === cur ? ' aria-current="page"' : "") +
            ">" +
            p +
            "</button>"
        );
      };
      const addDots = () => {
        buttons.push('<span class="page-ellipsis" aria-hidden="true">&hellip;</span>');
      };

      buttons.push(
        '<button type="button" data-page-go="prev" aria-label="Previous page"' +
          (cur === 1 ? " disabled" : "") +
          '><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron-left"></use></svg></button>'
      );

      if (pages <= 7) {
        for (let i = 1; i <= pages; i += 1) addBtn(i);
      } else {
        addBtn(1);
        addBtn(2);

        if (cur <= 4) {
          for (let i = 3; i <= Math.max(4, cur + 1); i += 1) addBtn(i);
          addDots();
        } else if (cur >= pages - 3) {
          addDots();
          for (let i = Math.min(pages - 3, cur - 1); i <= pages - 2; i += 1) addBtn(i);
        } else {
          if (cur > 5) addDots();
          else addBtn(3);
          for (let i = Math.max(3, cur - 1); i <= Math.min(pages - 2, cur + 1); i += 1) addBtn(i);
          if (cur < pages - 4) addDots();
          else addBtn(pages - 2);
        }

        addBtn(pages - 1);
        addBtn(pages);
      }

      buttons.push(
        '<button type="button" data-page-go="next" aria-label="Next page"' +
          (cur === pages ? " disabled" : "") +
          '><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron-right"></use></svg></button>'
      );
      pagination.innerHTML = buttons.join("");
    }

    if (pagination) {
      pagination.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-page-go]");
        if (!btn || btn.disabled) return;
        const go = btn.dataset.pageGo;
        if (go === "prev") state.page -= 1;
        else if (go === "next") state.page += 1;
        else state.page = Number(go);
        render();
        const top = $(".shop-toolbar");
        if (top) top.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    const catParam = (params.get("cat") || "").trim();
    if (catParam) {
      catInputs.forEach((input) => {
        if (input.value === catParam) {
          input.checked = true;
          state.cats.add(catParam);
        }
      });
    }

    const levelParam = (params.get("level") || "").trim();
    if (levelParam) {
      levelInputs.forEach((input) => {
        if (input.value === levelParam) {
          input.checked = true;
          state.level = levelParam;
        }
      });
    }

    const priceParam = (params.get("price") || "").trim();
    if (priceParam) {
      priceInputs.forEach((input) => {
        if (input.value === priceParam) {
          input.checked = true;
          state.price = priceParam;
        }
      });
    }

    catInputs.forEach((input) => {
      input.addEventListener("change", () => {
        if (input.checked) state.cats.add(input.value);
        else state.cats.delete(input.value);
        state.page = 1;
        render();
      });
    });

    levelInputs.forEach((input) => {
      input.addEventListener("change", () => {
        state.level = input.value;
        state.page = 1;
        render();
      });
    });

    priceInputs.forEach((input) => {
      input.addEventListener("change", () => {
        state.price = input.value;
        state.page = 1;
        render();
      });
    });

    if (stockInput) {
      stockInput.addEventListener("change", () => {
        state.stock = stockInput.checked;
        state.page = 1;
        render();
      });
    }

    function setSortUI(val) {
      state.sort = val;
      sortOpts.forEach((opt) => {
        const active = opt.dataset.sortOpt === val;
        opt.classList.toggle("is-selected", active);
        opt.setAttribute("aria-selected", active ? "true" : "false");
        if (active && sortValEl) sortValEl.textContent = opt.textContent.trim();
      });
    }

    function toggleSortMenu(open) {
      if (!sortMenu || !sortBtn) return;
      sortMenu.hidden = !open;
      sortBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }

    if (sortBtn && sortMenu) {
      sortBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleSortMenu(sortMenu.hidden);
      });

      sortOpts.forEach((opt) => {
        opt.addEventListener("click", () => {
          setSortUI(opt.dataset.sortOpt);
          state.page = 1;
          toggleSortMenu(false);
          render();
        });
      });

      document.addEventListener("click", (e) => {
        if (sortBox && !sortBox.contains(e.target)) toggleSortMenu(false);
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") toggleSortMenu(false);
      });
    }

    function clearFilters() {
      state.cats.clear();
      state.level = "all";
      state.price = "all";
      state.stock = false;
      state.q = "";
      state.page = 1;
      catInputs.forEach((i) => (i.checked = false));
      levelInputs.forEach((i) => (i.checked = i.value === "all"));
      priceInputs.forEach((i) => (i.checked = i.value === "all"));
      if (stockInput) stockInput.checked = false;
      setSortUI("featured");
      toggleSortMenu(false);
      if (window.history.replaceState) {
        window.history.replaceState(null, "", window.location.pathname);
      }
      render();
    }

    $$("[data-clear], [data-empty-clear]").forEach((btn) =>
      btn.addEventListener("click", clearFilters)
    );

    const filtersOpen = $("[data-filters-open]");
    if (filtersOpen) {
      filtersOpen.addEventListener("click", () => {
        sidebar.classList.add("is-open");
        if (overlay) overlay.classList.add("is-open");
        lockScroll(true);
      });
    }

    const filtersClose = $("[data-filters-close]");
    if (filtersClose) filtersClose.addEventListener("click", closeFilters);
    if (overlay) overlay.addEventListener("click", closeFilters);

    const focus = params.get("focus");
    if (focus === "starter") {
      const kit = cards.find((c) => c.dataset.starter === "true") || cards.find((c) => c.dataset.category === "kits");
      if (kit) {
        cards.forEach((c) => (c.hidden = c !== kit));
        if (countEl) countEl.textContent = "1";
        if (pagination) pagination.hidden = true;
        if (emptyEl) emptyEl.hidden = true;
        const kitTitle = kit.querySelector("h3") ? kit.querySelector("h3").textContent.trim() : "starter kit";
        toast("Showing the " + kitTitle + ".");
      }
    } else {
      render();
    }
  }

  /* -------------------------------------------------------
     Auth tabs, password toggles, prototype submits
     ------------------------------------------------------- */
  const tabs = $$("[data-tab]");
  if (tabs.length) {
    const activate = (mode) => {
      tabs.forEach((tab) => {
        const active = tab.dataset.tab === mode;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      $$("[data-pane]").forEach((pane) => {
        pane.hidden = pane.dataset.pane !== mode;
      });
      const url = mode === "register" ? "login.jsp?mode=register" : "login.jsp";
      if (window.history.replaceState) window.history.replaceState(null, "", url);
      const panel = $(".auth-panel");
      if (panel && window.scrollY > 120) panel.scrollIntoView({ behavior: "smooth" });
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => activate(tab.dataset.tab));
    });

    $$("[data-to-register]").forEach((btn) =>
      btn.addEventListener("click", () => activate("register"))
    );
    $$("[data-to-login]").forEach((btn) =>
      btn.addEventListener("click", () => activate("login"))
    );

    if (new URLSearchParams(window.location.search).get("mode") === "register") {
      activate("register");
    }

    $$("[data-password-toggle]").forEach((btn) => {
      const input = document.getElementById(btn.dataset.passwordToggle);
      if (!input) return;
      btn.addEventListener("click", () => {
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
        const use = btn.querySelector("use");
        if (use) use.setAttribute("href", show ? "#i-eye-off" : "#i-eye");
      });
    });

    $$("[data-auth-form]").forEach((form) => {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!form.reportValidity()) return;

        const pane = form.closest("[data-pane]");
        const isRegister = Boolean(pane && pane.dataset.pane === "register");
        const submitBtn = form.querySelector('button[type="submit"]');
        const origHtml = submitBtn ? submitBtn.innerHTML : "";
        const apiBase = window.location.port === "4100" ? "" : "http://127.0.0.1:4100";

        const email = (form.elements.email?.value || "").trim();
        const password = form.elements.password?.value || "";

        if (isRegister) {
          const confirmPw = form.elements.confirm?.value || "";
          if (password.length < 6) {
            toast("Password must be at least 6 characters.");
            return;
          }
          if (password !== confirmPw) {
            toast("Passwords do not match.");
            return;
          }
        }

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = isRegister ? "Creating account…" : "Signing in…";
        }

        try {
          const endpoint = isRegister ? "/api/customer/register" : "/api/customer/login";
          const payload = isRegister
            ? {
                full_name: (form.elements.name?.value || "").trim(),
                email,
                password,
                skill_level: form.elements.level?.value || "beginner",
                budget_range: form.elements.budget?.value || "mid",
                interests: Array.from(form.querySelectorAll('input[name="interests"]:checked')).map((c) => c.value),
              }
            : { email, password };

          const resp = await fetch(apiBase + endpoint, {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          const data = await resp.json().catch(() => null);
          if (!resp.ok || !data || !data.ok || !data.user) {
            toast((data && data.message) || "Could not complete request. Please try again.");
            return;
          }

          try {
            const prev = JSON.parse(localStorage.getItem("sketchify.profile") || "{}") || {};
            const u = data.user;
            const handleSlug = String(u.email || "studio").split("@")[0].replace(/[^a-z0-9._]/gi, "");
            localStorage.setItem(
              "sketchify.profile",
              JSON.stringify({
                ...prev,
                name: u.fullName || prev.name || "",
                email: u.email || prev.email || "",
                phone: u.phone || prev.phone || "",
                handle: "@" + (handleSlug || "studio"),
                prefs: {
                  ...(prev.prefs || {}),
                  level: u.skillLevel || prev.prefs?.level || "beginner",
                  budget: u.budgetRange || prev.prefs?.budget || "mid",
                  mediums: u.interests
                    ? String(u.interests).split(",").map((s) => s.trim()).filter(Boolean)
                    : prev.prefs?.mediums || ["sketching"],
                },
              })
            );
          } catch (_) {
            /* ignore local storage errors */
          }

          toast(isRegister ? "Welcome to Sketchify! Redirecting…" : "Signed in. Welcome back!");
          setTimeout(() => {
            window.location.href = "profile.jsp";
          }, 450);
        } catch (_) {
          toast("Account service is unavailable right now.");
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = origHtml;
          }
        }
      });
    });
  }

  /* -------------------------------------------------------
     Home product shelf horizontal scroller
     ------------------------------------------------------- */
  const shelf = $("[data-shelf]");
  if (shelf) {
    const prevBtn = $("[data-shelf-prev]");
    const nextBtn = $("[data-shelf-next]");
    const track = $("[data-shelf-track]");
    const thumb = $("[data-shelf-thumb]");

    const syncShelf = () => {
      const maxScroll = Math.max(0, shelf.scrollWidth - shelf.clientWidth);
      if (prevBtn) prevBtn.disabled = shelf.scrollLeft <= 2;
      if (nextBtn) nextBtn.disabled = shelf.scrollLeft >= maxScroll - 2;
      if (thumb && shelf.scrollWidth > 0) {
        const ratio = Math.min(1, shelf.clientWidth / shelf.scrollWidth);
        const maxLeft = 1 - ratio;
        const progress = maxScroll > 0 ? Math.min(1, Math.max(0, shelf.scrollLeft / maxScroll)) : 0;
        thumb.style.width = (ratio * 100) + "%";
        thumb.style.left = (progress * maxLeft * 100) + "%";
      }
    };

    const step = () => {
      const card = $(".product-card", shelf);
      const gap = parseFloat(getComputedStyle(shelf).columnGap || getComputedStyle(shelf).gap) || 24;
      return (card ? card.getBoundingClientRect().width : 360) + gap;
    };

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        shelf.scrollBy({ left: -step(), behavior: "smooth" });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        shelf.scrollBy({ left: step(), behavior: "smooth" });
      });
    }

    if (track && thumb) {
      let dragging = false;
      let startX = 0;
      let startScroll = 0;

      thumb.addEventListener("pointerdown", (e) => {
        const maxScroll = shelf.scrollWidth - shelf.clientWidth;
        if (maxScroll <= 0) return;
        e.preventDefault();
        e.stopPropagation();
        dragging = true;
        startX = e.clientX;
        startScroll = shelf.scrollLeft;
        thumb.classList.add("is-dragging");
        thumb.setPointerCapture(e.pointerId);
      });

      thumb.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const trackRect = track.getBoundingClientRect();
        const thumbRect = thumb.getBoundingClientRect();
        const usable = Math.max(1, trackRect.width - thumbRect.width);
        const maxScroll = Math.max(0, shelf.scrollWidth - shelf.clientWidth);
        const deltaRatio = (e.clientX - startX) / usable;
        shelf.scrollLeft = Math.max(0, Math.min(maxScroll, startScroll + deltaRatio * maxScroll));
      });

      const endDrag = (e) => {
        if (!dragging) return;
        dragging = false;
        thumb.classList.remove("is-dragging");
        if (e && e.pointerId !== undefined && thumb.hasPointerCapture(e.pointerId)) {
          thumb.releasePointerCapture(e.pointerId);
        }
      };

      thumb.addEventListener("pointerup", endDrag);
      thumb.addEventListener("pointercancel", endDrag);

      track.addEventListener("click", (e) => {
        if (e.target === thumb) return;
        const rect = track.getBoundingClientRect();
        const thumbW = thumb.getBoundingClientRect().width;
        const usable = Math.max(1, rect.width - thumbW);
        const pos = e.clientX - rect.left - thumbW / 2;
        const clickRatio = Math.max(0, Math.min(1, pos / usable));
        const maxScroll = Math.max(0, shelf.scrollWidth - shelf.clientWidth);
        shelf.scrollTo({ left: clickRatio * maxScroll, behavior: "smooth" });
      });
    }

    shelf.addEventListener("scroll", syncShelf, { passive: true });
    window.addEventListener("resize", syncShelf);
    syncShelf();
  }
})();
