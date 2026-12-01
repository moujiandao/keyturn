export function setupWalkthrough(video, board, browser) {
  const mobile = browser.matchMedia('(max-width: 640px)')
  const reducedMotion = browser.matchMedia('(prefers-reduced-motion: reduce)')

  video.defaultPlaybackRate = 1.25
  video.playbackRate = video.defaultPlaybackRate

  function updatePlayback() {
    if (reducedMotion.matches) video.pause()
    else video.play().catch(() => {}) // Keep the poster if the browser blocks muted autoplay.
  }

  function selectVideo() {
    const asset = (board ? 'board-' : '') + (mobile.matches ? 'mobile' : 'desktop')
    video.poster = `/walkthrough/${asset}.webp`
    video.src = `/walkthrough/${asset}.mp4`
    updatePlayback()
  }

  selectVideo()
  mobile.addEventListener('change', selectVideo)
  reducedMotion.addEventListener('change', updatePlayback)
  return () => {
    mobile.removeEventListener('change', selectVideo)
    reducedMotion.removeEventListener('change', updatePlayback)
  }
}
