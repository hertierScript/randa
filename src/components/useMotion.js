import { useEffect } from 'react'

const REVEAL =
  '.section h2, .section .kicker:not(.card .kicker), .split > p, .card:not(.auth-card), .faq dl > div, .closing img, .closing .btn, .closing .muted'

// Fades blocks in as they are scrolled to, and lets cards track the pointer.
export function useMotion(page) {
  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (still || !('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.dataset.reveal = 'in'
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12 },
    )
    document.querySelectorAll(REVEAL).forEach((element) => {
      const index = [...element.parentElement.children].indexOf(element)
      element.style.setProperty('--delay', `${Math.min(index, 4) * 110}ms`)
      element.dataset.reveal ||= 'wait'
      if (element.dataset.reveal === 'wait') observer.observe(element)
    })
    return () => observer.disconnect()
  }, [page])

  useEffect(() => {
    const track = (event) => {
      const card = event.target.closest?.('.card')
      if (!card) return
      const box = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${event.clientX - box.left}px`)
      card.style.setProperty('--my', `${event.clientY - box.top}px`)
    }
    document.addEventListener('pointermove', track)
    return () => document.removeEventListener('pointermove', track)
  }, [])
}
