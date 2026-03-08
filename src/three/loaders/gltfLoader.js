import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

/* =========================================================
   CENTRALIZED GLTF LOADER (INDUSTRIAL / DIGITAL TWIN)
   ========================================================= */

const loader = new GLTFLoader()

// Simple in-memory cache to avoid reloading assets
const gltfCache = new Map()

/**
 * Load a GLB / GLTF model with caching
 */
export function loadGLTF({
  url,
  position = { x: 0, y: 0, z: 0 },
  rotation = { x: 0, y: 0, z: 0 },
  scale = 1,
  onLoad = () => {},
  onError = () => {}
} = {}) {
  const group = new THREE.Group()

  group.position.set(position.x, position.y, position.z)
  group.rotation.set(rotation.x, rotation.y, rotation.z)
  group.scale.setScalar(scale)

  // If cached, clone instantly
  if (gltfCache.has(url)) {
    const cachedScene = gltfCache.get(url).clone(true)
    prepareMeshes(cachedScene)
    group.add(cachedScene)
    onLoad(cachedScene)
    return { group }
  }

  // Load fresh
  loader.load(
    url,
    (gltf) => {
      const scene = gltf.scene
      prepareMeshes(scene)

      gltfCache.set(url, scene)
      group.add(scene)
      onLoad(scene)
    },
    undefined,
    (error) => {
      console.error('GLTF load failed:', url, error)
      onError(error)
    }
  )

  return { group }
}

/* =========================================================
   INTERNAL HELPERS
   ========================================================= */

function prepareMeshes(scene) {
  scene.traverse(child => {
    if (child.isMesh) {
      child.castShadow = true
      child.receiveShadow = true

      // Ensure correct color space for PBR
      if (child.material) {
        child.material.side = THREE.FrontSide
      }
    }
  })
}

/**
 * Clear cached GLB models (optional)
 */
export function clearGLTFCache() {
  gltfCache.clear()
}

