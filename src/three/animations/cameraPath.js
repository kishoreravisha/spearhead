import * as THREE from 'three'

/**
 * Camera path animation
 * Smooth, deterministic, scroll-safe
 */
export function createCameraPath({
  camera,
  target = new THREE.Vector3(0, 0, 0),
  radius = 1.2,
  speed = 0.002
} = {}) {
  if (!camera) {
    throw new Error('createCameraPath: camera is required')
  }

  let t = 0

  function update() {
    t += speed

    camera.position.x = Math.sin(t) * radius
    camera.position.z = Math.cos(t) * radius + 8

    camera.lookAt(target)
  }

  return {
    update
  }
}

