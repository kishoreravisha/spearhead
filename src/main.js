import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Global styles
import './styles/base.css'
import './styles/layout.css'
import './styles/animations.css'
import './styles/theme.css'

// AOS Animation Library
import AOS from 'aos'
import 'aos/dist/aos.css'

// Create Vue application
const app = createApp(App)

// Register router
app.use(router)

// Mount app
app.mount('#app')

// Initialize scroll animations
AOS.init({
  duration: 1000,     // animation duration
  easing: 'ease-out-cubic',
  once: true,         // animation happens once
  offset: 120         // trigger point
})
