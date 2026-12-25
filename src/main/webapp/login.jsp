<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sign in — Sketchify</title>
  <meta name="description" content="Sign in to Sketchify or create an account to save wishlists, track orders and receive guidance matched to your medium, level and budget.">
  <link rel="icon" type="image/png" href="assets/img/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;0,700;1,400;1,600&amp;family=Source+Sans+3:ital,wght@0,300..700;1,300..600&amp;family=Style+Script&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/main.css">
  <script src="assets/js/site.js" defer></script>
</head>
<body data-page="auth" data-announce="off">
  <main id="main" class="auth-main">
    <div class="auth-grid">
      <aside class="auth-visual">
        <img src="assets/img/auth-desk.webp" width="848" height="1264" alt="Pencils, a fineliner, an open ink bottle and a dried rose arranged on deep plum linen in soft window light.">
        <div class="auth-visual-content">
          <span class="auth-mark">Sketchify · Account</span>
          <blockquote>“A studio is just a table that keeps its promises.”</blockquote>
          <p class="auth-note">Save the pieces you keep returning to, follow your practice, and pick up your bag on any device.</p>
        </div>
      </aside>

      <section class="auth-panel" aria-label="Account access">
        <div class="auth-card">
          <a class="auth-back" href="index.jsp">
            <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron-left"></use></svg>
            Back to Sketchify
          </a>

          <div class="auth-tabs" role="tablist" aria-label="Account">
            <button type="button" role="tab" id="tab-login" data-tab="login" aria-selected="true" aria-controls="pane-login">Sign in</button>
            <button type="button" role="tab" id="tab-register" data-tab="register" aria-selected="false" aria-controls="pane-register" tabindex="-1">Create account</button>
          </div>

          <div class="auth-pane" id="pane-login" data-pane="login" role="tabpanel" aria-labelledby="tab-login">
            <div class="auth-intro">
              <h1>Welcome back.</h1>
              <p>Sign in to pick up your wishlist, orders and creative profile.</p>
            </div>

            <form data-auth-form novalidate>
              <div class="field">
                <label for="login-email">Email address</label>
                <input type="email" id="login-email" name="email" autocomplete="email" placeholder="you@example.com" required>
              </div>

              <div class="field">
                <label for="login-password">Password</label>
                <div class="password-wrap">
                  <input type="password" id="login-password" name="password" autocomplete="current-password" placeholder="Your password" required minlength="8">
                  <button class="password-toggle" type="button" data-password-toggle="login-password" aria-label="Show password">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-eye"></use></svg>
                  </button>
                </div>
              </div>

              <div class="auth-row">
                <label class="check"><input type="checkbox" name="remember">Remember me</label>
                <a class="auth-link" href="login.jsp">Forgot password?</a>
              </div>

              <div class="auth-actions">
                <button class="btn btn-primary auth-submit" type="submit">
                  Sign in
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-arrow"></use></svg>
                </button>
                <a class="guest-btn" href="collection.jsp">Continue as guest
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-arrow"></use></svg>
                </a>
              </div>
            </form>

            <p class="auth-switch">New to Sketchify? <button type="button" data-to-register>Create an account</button></p>
          </div>

          <div class="auth-pane" id="pane-register" data-pane="register" role="tabpanel" aria-labelledby="tab-register" hidden>
            <div class="auth-intro">
              <h1>Make yourself at home.</h1>
              <p>Save your kits, follow your progress and get guidance for your level.</p>
            </div>

            <form data-auth-form novalidate>
              <div class="field">
                <label for="reg-name">Full name</label>
                <input type="text" id="reg-name" name="name" autocomplete="name" placeholder="Anika Rahman" required>
              </div>

              <div class="field">
                <label for="reg-email">Email address</label>
                <input type="email" id="reg-email" name="email" autocomplete="email" placeholder="you@example.com" required>
              </div>

              <div class="field-row">
                <div class="field">
                  <label for="reg-password">Password</label>
                  <div class="password-wrap">
                    <input type="password" id="reg-password" name="password" autocomplete="new-password" placeholder="At least 8 characters" required minlength="8">
                    <button class="password-toggle" type="button" data-password-toggle="reg-password" aria-label="Show password">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-eye"></use></svg>
                    </button>
                  </div>
                  <p class="field-hint">At least 8 characters.</p>
                </div>
                <div class="field">
                  <label for="reg-confirm">Confirm password</label>
                  <div class="password-wrap">
                    <input type="password" id="reg-confirm" name="confirm" autocomplete="new-password" placeholder="Repeat password" required minlength="8">
                    <button class="password-toggle" type="button" data-password-toggle="reg-confirm" aria-label="Show password">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-eye"></use></svg>
                    </button>
                  </div>
                </div>
              </div>

              <fieldset class="chips-field">
                <legend>What do you like to make?</legend>
                <div class="chips">
                  <label class="chip"><input type="checkbox" name="interests" value="sketching"><span>Sketching</span></label>
                  <label class="chip"><input type="checkbox" name="interests" value="watercolour"><span>Watercolour</span></label>
                  <label class="chip"><input type="checkbox" name="interests" value="journaling"><span>Journaling</span></label>
                  <label class="chip"><input type="checkbox" name="interests" value="lettering"><span>Lettering</span></label>
                </div>
              </fieldset>

              <div class="field-row">
                <div class="field">
                  <label for="reg-level">Skill level</label>
                  <select id="reg-level" name="level">
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
                <div class="field">
                  <label for="reg-budget">Budget range</label>
                  <select id="reg-budget" name="budget">
                    <option value="under">Under Tk. 1,000</option>
                    <option value="mid" selected>Tk. 1,000 – 2,500</option>
                    <option value="high">Tk. 2,500 – 5,000</option>
                    <option value="over">Over Tk. 5,000</option>
                  </select>
                </div>
              </div>

              <button class="btn btn-primary btn-block auth-submit" type="submit">
                Create account
                <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-arrow"></use></svg>
              </button>
            </form>

            <p class="auth-switch">Already have an account? <button type="button" data-to-login>Sign in</button></p>
          </div>
        </div>
      </section>
    </div>
  </main>
</body>
</html>
