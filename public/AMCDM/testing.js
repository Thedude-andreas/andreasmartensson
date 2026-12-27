// Google does not report membership or installation to this page.
// Keep a suggested next step in this history entry, never a completion status.
const steps = [...document.querySelectorAll('#testing .steps a')]

function highlight(step) {
  for (const link of steps) link.removeAttribute('aria-current')
  step.setAttribute('aria-current', 'step')
}

function restoreStep() {
  const id = location.hash.slice(1)
  const step = steps.find(link => link.id === id) ??
    steps.find(link => link.id === history.state?.amcStep) ?? steps[0]
  highlight(step)
}

steps.forEach((link, index) => {
  link.addEventListener('click', () => {
    const next = steps[index + 1] ?? link
    highlight(next)
    next.scrollIntoView({ block: 'nearest' })
    // Keep a direct link to an earlier step from overriding progress on reload.
    const url = location.hash ? '#testing' : location.href
    history.replaceState({ ...history.state, amcStep: next.id }, '', url)
  })
})

restoreStep()
window.addEventListener('hashchange', restoreStep)
