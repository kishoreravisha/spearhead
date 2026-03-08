<template>
  <div id="app" class="app-root">
    <!-- Global Navigation -->
    <Navbar />

    <!-- Page Content -->
    <main class="app-main">
      <RouterView />
    </main>

    <!-- Global Footer -->
    <Footer />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'

// Layout components
import Navbar from '@/components/layout/Navbar.vue'
import Footer from '@/components/layout/Footer.vue'
</script>

<style>
/* Root-level app styling (keep minimal) */
.app-root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--color-bg);
}

.app-main {
  flex: 1;
  position: relative;
  overflow-x: hidden;
}
</style>

