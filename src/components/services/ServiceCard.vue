<template>
  <div class="service-card surface hover-lift scale-in">

    <!-- IMAGE -->
    <div v-if="image" class="service-image">
      <img :src="image" :alt="title" />
    </div>

    <!-- ICON / INDEX -->
    <div class="service-head">
      <span class="service-index">{{ index }}</span>
    </div>

    <!-- TITLE -->
    <h3 class="service-title">
      {{ title }}
    </h3>

    <!-- DESCRIPTION -->
    <p class="service-description">
      {{ description }}
    </p>

    <!-- FOOTER -->
    <div class="service-footer">
      <RouterLink
        v-if="link"
        :to="link"
        class="service-link link"
      >
        Learn more →
      </RouterLink>
    </div>

  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  index: {
    type: String,
    default: ''
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  link: {
    type: String,
    default: ''
  },
  image: {
    type: String,
    default: ''
  }
})
</script>

<style scoped>
/* =========================================================
   SERVICE CARD – INDUSTRIAL / ENTERPRISE
   ========================================================= */

.service-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
}

/* -------- IMAGE -------- */
.service-image {
  height: 140px;
  margin-bottom: var(--space-md);
  border-radius: 10px;
  overflow: hidden;
}

.service-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .6s ease;
}

.service-card:hover .service-image img {
  transform: scale(1.08);
}

/* -------- HEADER -------- */
.service-head {
  margin-bottom: var(--space-sm);
}

.service-index {
  font-size: 0.7rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--color-primary);
}

/* -------- TITLE -------- */
.service-title {
  font-size: 1.15rem;
  font-weight: 500;
  margin-bottom: var(--space-sm);
  line-height: 1.3;
}

/* -------- DESCRIPTION -------- */
.service-description {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  flex: 1;
}

/* -------- FOOTER -------- */
.service-footer {
  margin-top: var(--space-md);
}

.service-link {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--color-primary);
}
</style>
