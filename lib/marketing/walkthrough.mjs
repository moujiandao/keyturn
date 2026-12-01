export function setupWalkthrough(video, board, browser) {
  const mobile = browser.matchMedia('(max-width: 640px)')

  video.defaultPlaybackRate = 1.25
  video.playbackRate = video.defaultPlaybackRate

  function selectVideo() {
    const asset = (board ? 'board-' : '') + (mobile.matches ? 'mobile' : 'desktop')
    video.poster = `/walkthrough/${asset}.webp`
    video.src = `/walkthrough/${asset}.mp4`
    video.play().catch(() => {}) // Keep the poster if the browser blocks muted autoplay.
  }

  selectVideo()
  mobile.addEventListener('change', selectVideo)
  return () => {
    mobile.removeEventListener('change', selectVideo)
  }
}
