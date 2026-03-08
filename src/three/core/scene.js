import * as THREE from 'three'

/**
 * Create and configure the main Three.js scene
 * Industrial-grade defaults (dark factory environment)
 */
export function createScene() {
  const scene = new THREE.Scene()

  // Background (deep industrial blue)
  scene.background = new THREE.Color(0x020617)

  // Atmospheric depth (factory-scale perception)
  scene.fog = new THREE.Fog(
    0x020617, // color
    8,        // near
    30        // far
  )

  return scene
}

