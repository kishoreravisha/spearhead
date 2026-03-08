<template>
  <section class="video-section">

    <!-- ================= BACKGROUND VIDEO ================= -->
    <video
      class="video-bg"
      autoplay
      muted
      loop
      playsinline
      preload="auto"
      aria-hidden="true"
    >
      <source :src="src" type="video/mp4" />
    </video>

    <!-- ================= DARK OVERLAY ================= -->
    <div class="video-overlay"></div>

    <!-- ================= CONTENT ================= -->
    <div class="video-content">
      <slot />
    </div>

  </section>
</template>

<script setup>
defineProps({
  src: {
    type: String,
    required: true
  }
})
</script>

<style scoped>
/* =========================================================
   VIDEO SECTION – ENTERPRISE / INDUSTRIAL
   ========================================================= */

.video-section {
  position: relative;
  min-height: 85vh;
  overflow: hidden;
  display: flex;
  align-items: center;
}

/* -------- VIDEO -------- */
.video-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 1;
}

/* -------- OVERLAY (READABILITY) -------- */
.video-overlay {
  position: absolute;
  inset: 0;
  z-index: 2;
  background:
    linear-gradient(
      90deg,
      rgba(2,6,23,0.95) 0%,
      rgba(2,6,23,0.9) 40%,
      rgba(2,6,23,0.65) 65%,
      rgba(2,6,23,0.35) 100%
    );
}

/* -------- CONTENT -------- */
.video-content {
  position: relative;
  z-index: 3;
  width: 100%;
  padding-block: clamp(96px, 12vw, 140px);
}

/* -------- MOBILE SAFETY -------- */
@media (max-width: 768px) {
  .video-bg {
    display: none;
  }

  .video-section {
    background:
      linear-gradient(
        180deg,
        rgba(2,6,23,0.95),
        rgba(2,6,23,1)
      );
  }
}
</style>

