import * as THREE from 'three'

/**
 * Create and configure a WebGL renderer
 * optimized for industrial / enterprise scenes
 */
export function createRenderer({
  canvas = null,
  alpha = true
} = {}) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha,
    powerPreference: 'high-performance'
  })

  // Resolution & DPI control
  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
  )
  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  )

  // Correct color handling (important for metal / PBR)
  renderer.outputColorSpace = THREE.SRGBColorSpace

  // Physically correct lighting
  renderer.physicallyCorrectLights = true

  // Shadows (kept conservative for FPS)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap

  return renderer
}

/**
 * Resize renderer on viewport change
 */
export function updateRendererOnResize(renderer) {
  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  )
  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
  )
}

/**
 * Clean up GPU resources
 */
export function disposeRenderer(renderer) {
  renderer.dispose()
}

