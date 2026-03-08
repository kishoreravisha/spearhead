import * as THREE from 'three'

/**
 * Create a perspective camera suitable for
 * industrial visualization and digital-twin scenes
 */
export function createCamera({
  fov = 50,
  near = 0.1,
  far = 200,
  position = { x: 0, y: 2.4, z: 8 }
} = {}) {
  const camera = new THREE.PerspectiveCamera(
    fov,
    window.innerWidth / window.innerHeight,
    near,
    far
  )

  camera.position.set(
    position.x,
    position.y,
    position.z
  )

  return camera
}

/**
 * Handle camera resize (call on window resize)
 */
export function updateCameraOnResize(camera) {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
}

