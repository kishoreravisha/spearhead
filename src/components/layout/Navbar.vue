<template>
  <header class="navbar">
    <div class="navbar-inner container-wide">

      <!-- BRAND -->
      <div class="navbar-brand">
        <span class="brand-name">SPEARHEAD</span>
        <span class="brand-tag">Engineering Solutions</span>
      </div>

      <!-- NAVIGATION -->
      <nav class="navbar-links">
        <RouterLink to="/" class="nav-link">Home</RouterLink>
        <RouterLink to="/about" class="nav-link">About</RouterLink>
        <RouterLink to="/services" class="nav-link">Services</RouterLink>
        <RouterLink to="/contact" class="nav-link nav-cta">
          Contact
        </RouterLink>
      </nav>

    </div>
  </header>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>

/* =========================================================
   NAVBAR – DARK HERO STYLE
   ========================================================= */

.navbar {
  position: fixed;
  top: 0;
  inset-inline: 0;
  height: 88px;
  z-index: 100;

  /* transparent over video hero */
  background: linear-gradient(
    180deg,
    rgba(2,6,23,0.9),
    rgba(2,6,23,0.6),
    rgba(2,6,23,0)
  );

  backdrop-filter: blur(6px);
  border-bottom: 1px solid rgba(255,255,255,0.08);
}

.navbar-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* BRAND */

.navbar-brand {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.brand-name {
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: #e5e7eb;
}

.brand-tag {
  font-size: 0.65rem;
  color: rgba(255,255,255,0.65);
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

/* LINKS */

.navbar-links {
  display: flex;
  align-items: center;
  gap: 28px;
}

.nav-link {
  position: relative;
  font-size: 0.95rem;
  color: rgba(255,255,255,0.75);
  transition: color .2s ease;
}

.nav-link:hover {
  color: white;
}

/* ACTIVE */

.nav-link.router-link-active {
  color: white;
}

.nav-link.router-link-active::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -8px;
  width: 100%;
  height: 2px;
  background: #38bdf8;
}

/* CTA */

.nav-cta {
  padding: 10px 22px;
  border-radius: 6px;
  background: linear-gradient(
    135deg,
    #38bdf8,
    #0284c7
  );
  color: white !important;
  font-weight: 500;
  box-shadow: 0 6px 16px rgba(14,165,233,0.35);
}

.nav-cta:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 22px rgba(14,165,233,0.45);
}

/* RESPONSIVE */

@media (max-width:768px){

  .navbar-links {
    gap: 18px;
  }

  .brand-tag {
    display:none;
  }

}

</style>
