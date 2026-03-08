/**
 * Belt / Conveyor motion controller
 * Designed for industrial material-flow visualization
 */

export function createBeltMotion({
  segments = [],
  speed = 0.035,
  limit = 12
} = {}) {
  if (!segments.length) {
    console.warn('createBeltMotion: no segments provided')
  }

  function update() {
    segments.forEach(seg => {
      seg.position.x += speed

      if (seg.position.x > limit) {
        seg.position.x = -limit
      }
    })
  }

  return {
    update
  }
}

