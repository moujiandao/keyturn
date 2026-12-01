import { test } from 'node:test'
import assert from 'node:assert/strict'
import { setupWalkthrough } from './walkthrough.mjs'

for (const board of [false, true]) {
  test(`${board ? 'Maintenance' : 'Payments'} walkthrough autoplays on load and selects the responsive asset`, () => {
    const mobile = new EventTarget()
    const reducedMotion = new EventTarget()
    reducedMotion.matches = true
    const browser = {
      matchMedia: query => query.includes('width') ? mobile : reducedMotion,
    }
    const video = {
      paused: true,
      play() { this.paused = false; return Promise.resolve() },
      pause() { this.paused = true },
    }
    const prefix = '/walkthrough/' + (board ? 'board-' : '')
    const cleanup = setupWalkthrough(video, board, browser)
    assert.equal(video.src, prefix + 'desktop.mp4')
    assert.equal(video.paused, false)
    assert.equal(video.playbackRate, 1.25)
    mobile.matches = true
    mobile.dispatchEvent(new Event('change'))
    assert.equal(video.src, prefix + 'mobile.mp4')
    assert.equal(video.poster, prefix + 'mobile.webp')
    cleanup()
    mobile.matches = false
    mobile.dispatchEvent(new Event('change'))
    assert.equal(video.src, prefix + 'mobile.mp4')
  })
}
