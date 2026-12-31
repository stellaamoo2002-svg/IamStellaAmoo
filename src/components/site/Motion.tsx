import { useEffect, useRef, useState } from 'react'

/**
 * Site-wide motion layer (no animation library needed):
 * - scroll progress bar + soft cursor glow (fine pointers only)
 * - reveal-on-scroll for `.reveal` elements, staggered within groups
 * - gentle parallax for `[data-parallax]` elements
 * - magnetic pull for `[data-magnetic]` buttons and 3D tilt for `[data-tilt]` cards
 * Everything is disabled for visitors who prefer reduced motion, and content
 * stays visible if JavaScript never runs (hidden states only apply under
 * `html.js-motion`, which this component adds).
 */
export function Motion() {
  const barRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (reduce) return

    document.documentElement.classList.add('js-motion')
    const loadTimer = setTimeout(() => setLoaded(true), 2100)


    /* Reveal on scroll, with a small stagger for siblings revealed together. */
    const io = new IntersectionObserver(
      (entries) => {
        let stagger = 0
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          el.style.transitionDelay = `${Math.min(stagger, 5) * 70}ms`
          stagger += 1
          el.classList.add('is-inview')
          io.unobserve(el)
          el.querySelectorAll<HTMLElement>('[data-count]').forEach((counter) => {
            const target = Number(counter.dataset.count || 0)
            const start = performance.now()
            const tick = (now: number) => {
              const p = Math.min((now - start) / 1400, 1)
              counter.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))))
              if (p < 1) requestAnimationFrame(tick)
            }
            requestAnimationFrame(tick)
          })
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    const watch = (root: ParentNode) => {
      root.querySelectorAll('.reveal:not(.is-inview)').forEach((el) => io.observe(el))
    }
    watch(document)
/* Split headings into words for staggered reveals. */
    const split = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>('[data-split]:not([data-split-done])').forEach((el) => {
        el.dataset.splitDone = '1'
        const walk = (node: Node) => {
          if (node.nodeType === Node.TEXT_NODE) {
            const frag = document.createDocumentFragment()
            ;(node.textContent || '').split(/(\s+)/).forEach((part) => {
              if (!part.trim()) { frag.append(part); return }
              const span = document.createElement('span')
              span.className = 'split-word'
              span.textContent = part
              frag.append(span)
            })
            node.replaceWith(frag)
          } else if (node instanceof HTMLElement && !node.classList.contains('split-word')) {
            ;[...node.childNodes].forEach(walk)
          }
        }
        ;[...el.childNodes].forEach(walk)
        el.querySelectorAll<HTMLElement>('.split-word').forEach((w, i) => {
          w.style.transitionDelay = `${i * 45}ms`
        })
        io.observe(el)
      })
    }
    split(document)
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            if (node.classList.contains('reveal')) io.observe(node)
            watch(node)
            split(node)
          }
        })
      }
    })
    mo.observe(document.body, { childList: true, subtree: true })

    /* Scroll progress + parallax, one rAF-throttled handler. */
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        const max = document.documentElement.scrollHeight - window.innerHeight
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
        }
        document.querySelectorAll<HTMLElement>('[data-fill]').forEach((el) => {
          const rect = el.getBoundingClientRect()
          const p = Math.min(Math.max((window.innerHeight * 0.85 - rect.top) / (rect.height + window.innerHeight * 0.35), 0), 1)
          el.style.setProperty('--fill', `${(p * 100).toFixed(1)}%`)
        })
        document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
          const speed = Number(el.dataset.parallax || 0.08)
          const rect = el.getBoundingClientRect()
          const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -speed
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`
        })
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    /* Cursor glow + magnetic buttons + tilt cards (desktop pointers only). */
    const cleanups: Array<() => void> = []
    if (finePointer) {
      let glowX = -400
      let glowY = -400
      let targetX = glowX
      let targetY = glowY
      let raf = 0
      const loop = () => {
        glowX += (targetX - glowX) * 0.08
        glowY += (targetY - glowY) * 0.08
        if (glowRef.current) {
          glowRef.current.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`
        }
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`
        }
        raf = requestAnimationFrame(loop)
      }
      const onMove = (e: PointerEvent) => {
        targetX = e.clientX
        targetY = e.clientY
        if (glowRef.current) glowRef.current.style.opacity = '1'
        if (ringRef.current) ringRef.current.style.opacity = '1'
      }
      window.addEventListener('pointermove', onMove, { passive: true })
      raf = requestAnimationFrame(loop)
      cleanups.push(() => {
        window.removeEventListener('pointermove', onMove)
        cancelAnimationFrame(raf)
      })

      const onOver = (e: PointerEvent) => {
        const interactive = (e.target as HTMLElement).closest('a, button, [role="button"]')
        ringRef.current?.classList.toggle('is-hover', Boolean(interactive))
        const magnetic = (e.target as HTMLElement).closest<HTMLElement>('[data-magnetic]')
        if (magnetic && !magnetic.dataset.magnetBound) {
          magnetic.dataset.magnetBound = '1'
          magnetic.addEventListener('pointermove', (ev) => {
            const r = magnetic.getBoundingClientRect()
            const x = (ev.clientX - r.left - r.width / 2) * 0.18
            const y = (ev.clientY - r.top - r.height / 2) * 0.28
            magnetic.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
          })
          magnetic.addEventListener('pointerleave', () => {
            magnetic.style.transform = ''
          })
        }
        const tilt = (e.target as HTMLElement).closest<HTMLElement>('[data-tilt]')
        if (tilt && !tilt.dataset.tiltBound) {
          tilt.dataset.tiltBound = '1'
          tilt.addEventListener('pointermove', (ev) => {
            const r = tilt.getBoundingClientRect()
            const px = (ev.clientX - r.left) / r.width - 0.5
            const py = (ev.clientY - r.top) / r.height - 0.5
            tilt.style.transform = `perspective(900px) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg) translateY(-6px) scale(1.015)`
          })
          tilt.addEventListener('pointerleave', () => {
            tilt.style.transform = ''
          })
        }
      }
      document.addEventListener('pointerover', onOver)
      cleanups.push(() => document.removeEventListener('pointerover', onOver))
    }

    return () => {
      io.disconnect()
      mo.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      clearTimeout(loadTimer)
      cleanups.forEach((fn) => fn())
      document.documentElement.classList.remove('js-motion')
    }
  }, [])

  return (
    <>
      <div ref={barRef} aria-hidden className="scroll-progress" />
      <div ref={glowRef} aria-hidden className="cursor-glow" />
      <div ref={ringRef} aria-hidden className="cursor-ring" />
      {!loaded && (
        <div aria-hidden className="preloader">
          <span>
            IamStella<em>Amoo</em>
          </span>
        </div>
      )}
    </>
  )
}
