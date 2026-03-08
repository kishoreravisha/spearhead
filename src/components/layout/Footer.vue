<template>
  <footer class="footer">
    <div class="footer-inner container-wide">

      <!-- COMPANY INFO -->
      <div class="footer-col">
        <div class="footer-brand">
          <span class="brand-name">SPEARHEAD</span>
          <span class="brand-tag">Engineering Solutions</span>
        </div>

        <p class="footer-desc">
          Delivering intelligent automation solutions aligned with
          global engineering standards for modern manufacturing.
        </p>
      </div>

      <!-- QUICK LINKS -->
      <div class="footer-col">
        <h4 class="footer-title">Company</h4>
        <ul class="footer-links">
          <li><RouterLink to="/">Home</RouterLink></li>
          <li><RouterLink to="/about">About Us</RouterLink></li>
          <li><RouterLink to="/services">Services</RouterLink></li>
          <li><RouterLink to="/contact">Contact</RouterLink></li>
        </ul>
      </div>

      <!-- CONTACT INFO -->
      <div class="footer-col">
        <h4 class="footer-title">Contact</h4>
        <ul class="footer-contact">
          <li>📍 Chennai, Tamil Nadu, India</li>
          <li>📞 +91 63851 79123</li>
          <li>✉️ sales1spearhead@gmail.com</li>
          <li>GST: 33AFUFS2969H1ZB</li>
        </ul>
      </div>

    </div>

    <!-- BOTTOM BAR -->
    <div class="footer-bottom">
      <p>© {{ year }} Spearhead Engineering Solution. All rights reserved.</p>
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router'

const year = new Date().getFullYear()
</script>

<style scoped>
/* =========================================================
   FOOTER – INDUSTRIAL / ENTERPRISE STYLE
   ========================================================= */

.footer {
  background: var(--color-bg-alt);
  border-top: 1px solid var(--color-border);
  margin-top: var(--space-xxl);
}

.footer-inner {
  display: grid;
  grid-template-columns: 2fr 1fr 1.5fr;
  gap: var(--space-xl);
  padding-block: var(--space-xxl);
}

/* -------- BRAND -------- */
.footer-brand {
  display: flex;
  flex-direction: column;
  margin-bottom: var(--space-md);
}

.footer-brand .brand-name {
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 0.12em;
}

.footer-brand .brand-tag {
  font-size: 0.65rem;
  color: var(--color-text-muted);
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.footer-desc {
  max-width: 42ch;
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

/* -------- COLUMNS -------- */
.footer-title {
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: var(--space-md);
  color: var(--color-text);
}

.footer-links,
.footer-contact {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.footer-links a {
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.footer-links a:hover {
  color: var(--color-primary);
}

.footer-contact li {
  font-size: 0.9rem;
  color: var(--color-text-muted);
}

/* -------- BOTTOM BAR -------- */
.footer-bottom {
  border-top: 1px solid var(--color-border);
  padding-block: var(--space-md);
  text-align: center;
}

.footer-bottom p {
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

/* -------- RESPONSIVE -------- */
@media (max-width: 900px) {
  .footer-inner {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 600px) {
  .footer-inner {
    grid-template-columns: 1fr;
  }
}
</style>

