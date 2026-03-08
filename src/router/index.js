import { createRouter, createWebHistory } from 'vue-router'

/* =========================================================
   ROUTE DEFINITIONS
   ========================================================= */

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: {
      title: 'Spearhead Engineering Solution',
      transition: 'page'
    }
  },

  {
    path: '/about',
    name: 'About',
    component: () => import('@/views/About.vue'),
    meta: {
      title: 'About Us – Spearhead Engineering'
    }
  },

  {
    path: '/services',
    name: 'Services',
    component: () => import('@/views/Services.vue'),
    meta: {
      title: 'Services – Spearhead Engineering'
    }
  },

  {
    path: '/contact',
    name: 'Contact',
    component: () => import('@/views/Contact.vue'),
    meta: {
      title: 'Contact – Spearhead Engineering'
    }
  },

  /* 404 FALLBACK */
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    redirect: '/'
  }
]

/* =========================================================
   ROUTER INSTANCE
   ========================================================= */

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,

  scrollBehavior(to, from, savedPosition) {

    if (savedPosition) {
      return savedPosition
    }

    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    }

    return {
      top: 0,
      behavior: 'smooth'
    }
  }
})

/* =========================================================
   GLOBAL NAVIGATION GUARD
   ========================================================= */

router.afterEach((to) => {

  document.title =
    to.meta?.title || 'Spearhead Engineering Solution'

})

export default router
