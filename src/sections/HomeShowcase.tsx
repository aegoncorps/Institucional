import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { stats, clients, testimonials } from '../data/site'
import { ArrowRight } from '../components/Icons'
import { PortfolioWall } from '../components/PortfolioWall'

/**
 * Ato 5 da Home (SPA) — Galeria Editorial de Cases & Autoridade.
 *
 * Desenhada com a mesma linguagem arquitetônica das 2 primeiras telas:
 * - Zero "sopa de caixinhas": uso de linhas divisórias finas (hairlines),
 *   numeração monumental, tipografia contrastante (Display + Instrument Serif)
 *   e imagens amplas reveladas por máscara (clip-path).
 * - Coreografia completa de Entrada + Platô + Saída (scrub) em cada estudo de caso,
 *   faixa de indicadores, marcas parceiras e citações.
 */
export function HomeShowcase() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      // 1. Cabeçalho da seção (Entrada + Saída)
      const head = root.current?.querySelector('.home-showcase__head')
      if (head) {
        const headParts = gsap.utils.toArray<HTMLElement>(
          '.eyebrow, h2, .home-showcase__sub, .home-showcase__head-actions',
          head
        )
        gsap.set(headParts, { y: 42, opacity: 0 })

        const headTl = gsap.timeline({
          scrollTrigger: {
            trigger: head,
            start: 'top 92%',
            end: 'bottom 6%',
            scrub: 0.65,
          },
        })

        headTl
          .to(headParts, {
            y: 0,
            opacity: 1,
            stagger: 0.06,
            duration: 0.34,
            ease: 'power3.out',
          })
          .to(headParts, {
            y: 0,
            opacity: 1,
            duration: 0.4,
            ease: 'none',
          })
          .to(headParts, { y: 0, opacity: 1, duration: 0.26 })
      }

    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section
      className="home-showcase"
      id="portfolio"
      ref={root}
      aria-label="Cases em destaque e resultados"
    >
      <div className="container">
        {/* Cabeçalho Editorial */}
        <div className="home-showcase__head">
          <div>
            <p className="eyebrow">04 / Portfólio demonstrativo</p>
            <h2>
              Trabalhos que <em className="editorial-serif">ligaram</em> marcas, produtos e
              operações.
            </h2>
            <p className="home-showcase__sub">
              Esta seleção usa histórias e indicadores ilustrativos para apresentar como pensamos,
              criamos e construímos. Explore os estudos de caso ou navegue pelo acervo.
            </p>
          </div>
          <div className="home-showcase__head-actions">
            <Link to="/portfolio" className="btn btn--on interactive">
              Acervo completo (9 cases) <ArrowRight size={17} />
            </Link>
            <Link to="/portfolio?view=3d" className="btn btn--ghost interactive">
              Explorar Constelação 3D
            </Link>
          </div>
        </div>

        <PortfolioWall />
        {/* Faixa Arquitetônica de Indicadores (Sem caixinhas genéricas) */}
        <div className="editorial-ledger-wrap">
          <p className="eyebrow">Indicadores ilustrativos / composição visual</p>
          <div className="editorial-rule" data-scroll-line />
          <div className="editorial-ledger" data-scroll-stagger aria-label="Indicadores da Aegon">
            {stats.map((s, i) => (
              <div className="editorial-ledger__item" key={s.label}>
                <span className="editorial-ledger__index">0{i + 1}</span>
                <strong>{s.value}</strong>
                <span className="editorial-ledger__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Índice Editorial de Marcas & Parceiros */}
        <div className="editorial-clients">
          <div className="editorial-rule" data-scroll-line />
          <div className="editorial-clients__header" data-scroll-reveal>
            <span className="eyebrow">Ecossistema Aegon</span>
            <p>Nomes demonstrativos usados para visualizar o futuro acervo de marcas e parceiros</p>
          </div>
          <div className="editorial-clients__list" data-scroll-stagger>
            {clients.map((cl, i) => (
              <div className="editorial-client-row" key={cl}>
                <span className="editorial-client-row__num">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <strong>{cl}</strong>
                <span className="editorial-client-row__tag">Exemplo</span>
              </div>
            ))}
          </div>
        </div>

        {/* Citações Editoriais de Clientes */}
        <div className="editorial-quotes-wrap">
          <p className="eyebrow">Depoimentos ilustrativos</p>
          <div className="editorial-rule" data-scroll-line />
          <div className="editorial-quotes" data-scroll-stagger>
            {testimonials.map((t, i) => (
              <blockquote className="editorial-quote" key={t.author}>
                <span className="editorial-quote__mark" aria-hidden="true">
                  “
                </span>
                <p>{t.quote}</p>
                <footer>
                  <div>
                    <strong>{t.author}</strong>
                    <span>{t.role}</span>
                  </div>
                  <span className="editorial-quote__num">0{i + 1}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
