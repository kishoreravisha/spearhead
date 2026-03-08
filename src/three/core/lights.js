import * as THREE from 'three'

/**
 * Add standard industrial lighting to a scene
 * Balanced for machinery, conveyors, robot arms
 */
export function addIndustrialLights(scene) {
  if (!scene) {
    console.warn('Scene not provided to addIndustrialLights')
    return
  }

  /* ---------- Ambient Light ----------
     Soft base illumination to avoid harsh shadows
  */
  const ambientLight = new THREE.AmbientLight(
    0xffffff,
    0.35
  )
  scene.add(ambientLight)

  /* ---------- Key Light ----------
     Main directional light (factory ceiling)
  */
  const keyLight = new THREE.DirectionalLight(
    0x4fc3f7,
    1.3
  )
  keyLight.position.set(6, 10, 6)
  keyLight.castShadow = true
  keyLight.shadow.mapSize.set(1024, 1024)
  keyLight.shadow.camera.near = 1
  keyLight.shadow.camera.far = 50
  scene.add(keyLight)

  /* ---------- Fill Light ----------
     Reduces contrast on dark sides
  */
  const fillLight = new THREE.DirectionalLight(
    0xffffff,
    0.5
  )
  fillLight.position.set(-6, 4, -6)
  scene.add(fillLight)

  /* ---------- Rim / Back Light ----------
     Highlights silhouettes of machines
  */
  const rimLight = new THREE.DirectionalLight(
    0xffffff,
    0.4
  )
  rimLight.position.set(0, 6, -10)
  scene.add(rimLight)

  return {
    ambientLight,
    keyLight,
    fillLight,
    rimLight
  }
}

