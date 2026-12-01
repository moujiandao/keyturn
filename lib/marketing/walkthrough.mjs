export function setupWalkthrough(video, board, browser) {
  const mobile = browser.matchMedia('(max-width: 640px)')
  const reducedMotion = browser.matchMedia('(prefers-reduced-motion: reduce)')

  video.defaultPlaybackRate = 1.25
  video.playbackRate = video.defaultPlaybackRate
  let visible = false

  function updatePlayback() {
    if (reducedMotion.matches || !visible) video.pause()
    else video.play().catch(() => {}) // Native controls remain available if autoplay is blocked.
  }

  function selectVideo() {
    const asset = (board ? 'board-' : '') + (mobile.matches ? 'mobile' : 'desktop')
    video.poster = `/walkthrough/${asset}.webp`
    video.src = `/walkthrough/${asset}.mp4`
    updatePlayback()
  }

  const observer = new browser.IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      visible = true
      if (!reducedMotion.matches) updatePlayback()
      observer.disconnect()
    }
  })
  selectVideo()
  observer.observe(video)
  mobile.addEventListener('change', selectVideo)
  reducedMotion.addEventListener('change', updatePlayback)
  return () => {
    observer.disconnect()
    mobile.removeEventListener('change', selectVideo)
    reducedMotion.removeEventListener('change', updatePlayback)
  }
}
