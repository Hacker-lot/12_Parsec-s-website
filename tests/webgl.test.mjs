import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { test } from 'node:test'

const source = readFileSync(new URL('../src/lib/createWebGLRenderer.js', import.meta.url), 'utf8')
test('WebGL initialization failure keeps optional effects from crashing the site', async () => {
  for (const unavailable of [false, true]) {
    const stub = `class WebGLRenderer { constructor(options) { ${unavailable ? 'throw new Error("No GPU")' : 'this.options = options'} } }`
    const { createWebGLRenderer } = await import('data:text/javascript,' + encodeURIComponent(
      source.replace("import { WebGLRenderer } from 'three'", stub),
    ))
    const renderer = createWebGLRenderer({ alpha: true })
    if (unavailable) assert.equal(renderer, null)
    else assert.equal(renderer.options.alpha, true)
  }
})
