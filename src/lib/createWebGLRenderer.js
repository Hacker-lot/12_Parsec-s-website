import { WebGLRenderer } from 'three'

// WebGL is optional: a GPU/context failure must not unmount the portfolio.
export function createWebGLRenderer(options) {
  try {
    return new WebGLRenderer(options)
  } catch (error) {
    console.warn('WebGL unavailable; continuing without the 3D effect.', error)
    return null
  }
}
