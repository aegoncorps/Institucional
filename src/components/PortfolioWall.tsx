import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router'
import { gsap } from '../lib/motion'
import { featuredCases } from '../data/cases'

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]!)

function casePreview(title: string, headline: string, cover: string) {
  return `<!doctype html><html lang="pt-BR"><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;background:#f4f2ed;color:#0a1830;font:16px Arial,sans-serif}.head{display:flex;justify-content:space-between;align-items:center;padding:24px 5%;font-weight:800}.logo{font-size:24px;letter-spacing:-2px}.body{display:grid;grid-template-columns:1fr 1fr;min-height:410px}.copy{padding:8% 9%;display:flex;flex-direction:column;justify-content:center}.tag{font-size:11px;letter-spacing:.15em;color:#0045ba;font-weight:700}h1{font-size:clamp(30px,5vw,65px);letter-spacing:-.06em;line-height:1;margin:20px 0}p{line-height:1.5;color:#41516c}.image{width:100%;height:100%;min-height:410px;object-fit:cover}</style></head><body><div class="head"><span class="logo">aegon.</span><span>ESTRATÉGIA · CRIAÇÃO · TECNOLOGIA</span></div><div class="body"><div class="copy"><span class="tag">CASE DEMONSTRATIVO</span><h1>${escapeHtml(title)}</h1><p>${escapeHtml(headline)}</p></div><img class="image" src="${escapeHtml(cover)}" alt=""></div></body></html>`
}

/** Vitrine com páginas de projetos sobre uma parede tipográfica. */
export function PortfolioWall() {
  const root = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo('.portfolio-wall__track', { yPercent: 18 }, {
          yPercent: -48, ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 1 },
        })
        gsap.fromTo('.portfolio-wall__type', { xPercent: 0 }, {
          xPercent: -12, ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <div className="portfolio-wall" ref={root} aria-label="Projetos em destaque">
      <div className="portfolio-wall__stage">
        <div className="portfolio-wall__type" aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => <span key={i}>EAGLE · EAGLE · EAGLE ·</span>)}
        </div>
        <div className="portfolio-wall__caption"><span>AEGON / PROJETOS</span><span>Role para explorar</span></div>
        <div className="portfolio-wall__track">
          {featuredCases.map((item, index) => (
            <article className="portfolio-wall__project" key={item.slug}>
              <Link className="portfolio-wall__link" to={`/portfolio/${item.slug}`} aria-label={`Ver estudo de caso: ${item.title}`}>
                <div className="portfolio-wall__window">
                  <div className="portfolio-wall__browser" aria-hidden="true"><span /><span /><span /><small>aegon / {item.slug}</small></div>
                  <div className="portfolio-wall__screen"><iframe title={`Prévia ilustrativa: ${item.title}`} srcDoc={casePreview(item.title, item.headline, item.cover)} loading="lazy" sandbox="" scrolling="no" tabIndex={-1} aria-hidden="true" /></div>
                </div>
                <div className="portfolio-wall__label"><span>0{index + 1} / {item.client.sector}</span><strong>{item.title}</strong><span>Ver projeto ↗</span></div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
