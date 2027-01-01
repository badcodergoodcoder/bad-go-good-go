// Start when the scene enters the lesson viewport. Hold the result before the next take.
function film(seconds, paint) {
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  let elapsed = 0, last = 0, frame, onscreen = false
  function draw() {
    paint(still.matches ? 1 : Math.min(1, elapsed / seconds))
  }
  function tick(now) {
    if (last) elapsed += Math.min(100, now - last) / 1000
    last = now
    if (elapsed > seconds + 3) elapsed = 0
    draw()
    frame = requestAnimationFrame(tick)
  }
  function sync() {
    cancelAnimationFrame(frame)
    last = 0
    draw()
    if (onscreen && !document.hidden && !still.matches) frame = requestAnimationFrame(tick)
  }
  new IntersectionObserver(([entry]) => {
    onscreen = entry.isIntersecting
    sync()
  }).observe(document.querySelector('main'))
  addEventListener('resize', draw)
  document.addEventListener('visibilitychange', sync)
  still.addEventListener('change', sync)
  draw()
}
