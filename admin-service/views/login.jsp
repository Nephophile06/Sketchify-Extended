<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Admin Sign In — Sketchify</title>
  <link rel="icon" type="image/png" href="/assets/img/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;1,400&amp;family=Source+Sans+3:wght@400;500;600&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/css/admin.css">
  <script src="/assets/js/admin-login.js" defer></script>
</head>
<body class="admin-body" data-view="login">
  <main class="gate-shell">
    <section class="gate-card" aria-labelledby="gate-heading">
      <div class="gate-top">
        <img
          class="brand-logo"
          src="/assets/img/logo.png"
          alt="Sketchify"
          width="220"
          height="92"
        >
        <span class="desk-tag">Admin Desk</span>
      </div>

      <header class="gate-header">
        <p class="eyebrow">Private Studio Access</p>
        <h1 id="gate-heading">Sign in to the desk.</h1>
        <p class="gate-lead">Manage the catalogue, incoming orders, and studio notes.</p>
      </header>

      <div class="notice-banner" data-notice role="status" aria-live="polite" hidden></div>

      <form class="gate-form" data-login-form novalidate>
        <div class="field">
          <label for="admin-email">Admin email</label>
          <input
            type="email"
            id="admin-email"
            name="email"
            autocomplete="username"
            placeholder="admin@sketchify.local"
            required
            autofocus
          >
        </div>

        <div class="field">
          <div class="field-label-row">
            <label for="admin-password">Password</label>
            <span class="caps-hint" data-caps-hint hidden>Caps Lock is on</span>
          </div>
          <div class="password-box">
            <input
              type="password"
              id="admin-password"
              name="password"
              autocomplete="current-password"
              placeholder="Enter studio password"
              required
            >
            <button
              type="button"
              class="eye-btn"
              data-toggle-password
              aria-label="Show password"
              aria-pressed="false"
            >
              <svg class="icon-eye-open" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
                <circle cx="12" cy="12" r="2.8" fill="none" stroke="currentColor" stroke-width="1.6" />
              </svg>
              <svg class="icon-eye-off" viewBox="0 0 24 24" aria-hidden="true" hidden>
                <path d="M3 3l18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
                <path d="M10.6 5.7A10.6 10.6 0 0 1 12 5.5c6.2 0 10 6.5 10 6.5a18.7 18.7 0 0 1-3.3 4.1M6.6 6.7C3.8 8.6 2 12 2 12s3.8 6.5 10 6.5c1.5 0 2.9-.3 4.2-.9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <div class="form-row">
          <label class="remember-check">
            <input type="checkbox" name="remember" id="admin-remember">
            <span>Keep session open</span>
          </label>
        </div>

        <p class="form-error" data-form-error role="alert" hidden></p>

        <button class="submit-btn" type="submit" data-submit-btn>
          <span data-submit-label>Enter studio</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14m-5.5-5.5L19 12l-5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </form>
    </section>

    <footer class="gate-footnote">
      <p>Every considered piece begins with a well-kept desk.</p>
    </footer>
  </main>
</body>
</html>
