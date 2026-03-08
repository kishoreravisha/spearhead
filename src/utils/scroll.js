/* =========================================================
   SCROLL UTILITIES – HIGH QUALITY / SMOOTH
   Purpose: Scroll reveal, section detection, sync hooks
   ========================================================= */

let observer = null

/**
 * Initialize scroll reveal animations
 * Uses IntersectionObserver (GPU + browser optimized)
 */
export function initScrollReveal({
  selector = '.reveal',
  threshold = 0.15,
  rootMargin = '0px 0px -10% 0px',
  once = true
} = {}) {
  const elements = document.querySelectorAll(selector)
  if (!elements.length) return

  observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          if (once) observer.unobserve(entry.target)
        }
      })
    },
    {
      threshold,
      rootMargin
    }
  )

  elements.forEach(el => observer.observe(el))
}

/**
 * Clean up observer (SPA safe)
 */
export function destroyScrollReveal() {
  if (observer) {
    observer.disconnect()
    observer = null
  }
}

/* =========================================================
   SMOOTH SCROLL TO ELEMENT (EASING)
   ========================================================= */

export function smoothScrollTo(target, offset = 80) {
  const el =
    typeof target === 'string'
      ? document.querySelector(target)
      : target

  if (!el) return

  const y =
    el.getBoundingClientRect().top +
    window.pageYOffset -
    offset

  window.scrollTo({
    top: y,
    behavior: 'smooth'
  })
}

