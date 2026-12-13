export const centerElementInScrollContainer = (element: HTMLElement) => {
  const container = element.parentElement
  if (!container) return

  const elementBounds = element.getBoundingClientRect()
  const containerBounds = container.getBoundingClientRect()
  container.scrollBy({
    left:
      elementBounds.left -
      containerBounds.left +
      elementBounds.width / 2 -
      containerBounds.width / 2,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'instant'
      : 'smooth',
  })
}
