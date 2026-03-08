/* =========================================================
   PERFORMANCE GUARD – INDUSTRIAL / DIGITAL TWIN
   Purpose: FPS protection, power saving, stability
   ========================================================= */

let lastTime = performance.now()
let frameCount = 0
let fps = 60

/**
 * FPS monitor (lightweight)
 */
export function monitorFPS({
  sampleSize = 30,
  onLowFPS = () => {},
  threshold = 30
} = {}) {
  function loop(now) {
    frameCount++

    if (now - lastTime >= 1000) {
      fps = Math.round((frameCount * 1000) / (now - lastTime))
      frameCount = 0
      lastTime = now

      if (fps < threshold) {
        onLowFPS(fps)
      }
    }

    requestAnimationFrame(loop)
  }

  requestAnimationFrame(loop)
}

/* =========================================================
   VISIBILITY / TAB PAUSE (VERY IMPORTANT)
   ========================================================= */

export function handleVisibilityChange({
  onHidden = () => {},
  onVisible = () => {}
} = {}) {
  function onChange() {
    if (document.hidden) {
      onHidden()
    } else {
      onVisible()
    }
  }

  document.addEventListener('visibilitychange', onChange)

  return () => {
    document.removeEventListener('visibilitychange', onChange)
  }
}

/* =========================================================
   ADAPTIVE RENDER QUALITY
   ========================================================= */

export function adaptRendererQuality(renderer, fps) {
  if (!renderer) return

  if (fps < 30) {
    renderer.setPixelRatio(1)
  } else {
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    )
  }
}

