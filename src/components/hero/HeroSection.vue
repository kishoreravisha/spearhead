<template>
  <section class="hero">

    <!-- ================= VIDEO BACKGROUND ================= -->
    <video
      class="hero-video"
      autoplay
      muted
      loop
      playsinline
      preload="auto"
      poster="/assets/images/hero-fallback.jpg"
      aria-hidden="true"
    >
      <source
        src="/assets/videos/hero-industrial.mp4"
        type="video/mp4"
      />
    </video>

    <!-- ================= OVERLAY ================= -->
    <div class="hero-overlay"></div>

    <!-- ================= CONTENT WRAPPER ================= -->
    <div class="hero-accent">
      <div class="hero-content container">

        <span class="hero-eyebrow">
          Industrial Automation & Smart Manufacturing
        </span>

        <h1 class="hero-title">
          Transforming Industries<br />
          Through Intelligent Automation
        </h1>

        <p class="hero-description">
          We deliver comprehensive industrial automation services —
          from installation and commissioning to intelligent automation,
          maintenance, and digital optimization of manufacturing processes.
        </p>

        <div class="hero-actions">
          <RouterLink to="/contact" class="btn btn-primary">
            Get a Quote
          </RouterLink>

          <RouterLink to="/services" class="btn btn-outline">
            Our Services
          </RouterLink>
        </div>

      </div>
    </div>

  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>

/* =========================================================
   HERO – ENTERPRISE / MNC GRADE
   ========================================================= */

.hero {
  position: relative;
  min-height: 92vh;
  overflow: hidden;
}


/* ---------- VIDEO ---------- */

.hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 1;
}


/* ---------- DEPTH OVERLAY ---------- */

.hero-overlay {
  position: absolute;
  inset: 0;
  z-index: 2;

  background:
    linear-gradient(
      90deg,
      rgba(2,6,23,0.96) 0%,
      rgba(2,6,23,0.88) 45%,
      rgba(2,6,23,0.55) 70%,
      rgba(2,6,23,0.25) 100%
    ),
    radial-gradient(
      80% 80% at 15% 50%,
      rgba(79,195,247,0.15),
      transparent 70%
    );
}


/* ---------- ACCENT STRUCTURE ---------- */

.hero-accent {
  position: relative;
  z-index: 3;
}

.hero-accent::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 240px;

  background: linear-gradient(
    180deg,
    #38bdf8,
    rgba(56,189,248,0.2)
  );
}


/* ---------- CONTENT ---------- */

.hero-content {
  min-height: 92vh;

  display: flex;
  flex-direction: column;
  justify-content: center;

  max-width: 920px;

  padding-top: 80px;

  color: #f1f5f9;
}


/* ---------- EYEBROW ---------- */

.hero-eyebrow {
  font-size: 0.72rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  margin-bottom: 18px;
  color: #38bdf8;
}


/* =========================================================
   HERO TITLE
   ========================================================= */

.hero-title {

  position: relative;

  font-size: clamp(3.2rem, 5vw, 4.4rem);

  font-weight: 600;

  line-height: 1.08;

  margin-bottom: 24px;

  color: #e6edf5;

  text-shadow:
    0 6px 30px rgba(0,0,0,0.55),
    0 2px 8px rgba(0,0,0,0.35);

  overflow: hidden;
}


/* ---------- PREMIUM LIGHT SWEEP ---------- */

.hero-title::after {

  content: '';

  position: absolute;

  top: 0;
  left: -150%;

  width: 120%;
  height: 100%;

  background: linear-gradient(
    110deg,
    transparent 30%,
    rgba(255,255,255,0.28),
    transparent 70%
  );

  transform: skewX(-20deg);

  animation: heroSweep 8s ease-in-out infinite;

  pointer-events: none;
}


@keyframes heroSweep {

  0% {
    left: -150%;
  }

  55% {
    left: 150%;
  }

  100% {
    left: 150%;
  }

}


/* ---------- DESCRIPTION ---------- */

.hero-description {

  font-size: 1.05rem;

  max-width: 60ch;

  line-height: 1.65;

  margin-bottom: 36px;

  color: #cbd5e1;
}


/* ---------- ACTIONS ---------- */

.hero-actions {
  display: flex;
  gap: 18px;
}


/* ---------- MOBILE ---------- */

@media (max-width: 768px) {

  .hero-video {
    display: none;
  }

  .hero {
    background: url('/assets/images/hero-fallback.jpg') center / cover no-repeat;
  }

  .hero-content {
    padding-top: 60px;
  }

  .hero-title {
    font-size: 2.4rem;
  }

  .hero-actions {
    flex-direction: column;
    align-items: flex-start;
  }

  .hero-accent::before {
    display: none;
  }

}

</style>
