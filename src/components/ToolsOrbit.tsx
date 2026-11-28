import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { createPortal } from 'react-dom'
import { gsap, lockScroll } from '../lib/motion'

const tools = [
  { name: 'Assina ON', category: 'Assinatura de e-mail', description: 'Crie uma assinatura profissional com sua identidade.', icon: '✳', sample: 'Sua assinatura', detail: 'Nome · Cargo · Contato' },
  { name: 'Calcula ON', category: 'Preços e margens', description: 'Simule preços e margens de maneira simples.', icon: '÷', sample: 'Preço sugerido', detail: 'R$ 149,00' },
  { name: 'Brief ON', category: 'Briefing de projetos', description: 'Organize as informações essenciais de um projeto.', icon: '≡', sample: 'Novo projeto', detail: 'Objetivo · Prazo · Ideia' },
  { name: 'Persona ON', category: 'Público e personas', description: 'Explore um perfil para conhecer melhor seu público.', icon: '◎', sample: 'Conheça seu público', detail: 'Perfil · Objetivos · Desafios' },
  { name: 'Check ON', category: 'Presença digital', description: 'Encontre oportunidades para sua presença digital.', icon: '✓', sample: 'Sua marca está ON?', detail: 'Diagnóstico de presença' },
  { name: 'Cartão ON', category: 'Cartão digital', description: 'Compartilhe seus contatos em um cartão digital.', icon: '↗', sample: 'Muito prazer.', detail: 'Vamos conectar?' },
]

export function ToolsOrbit() {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tiles = gsap.utils.toArray<HTMLElement>('.tools-orbit__tile')
        tiles.forEach((tile, index) => {
          gsap.fromTo(tile, { y: index % 2 ? 120 : 180, autoAlpha: .25, scale: .88 }, {
            y: index % 2 ? -130 : -190, autoAlpha: 1, scale: 1, ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
          })
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => { lockScroll(false); window.removeEventListener('keydown', onKey) }
  }, [open])

  return (
    <section className="tools-orbit" ref={root} id="ferramentas" aria-labelledby="tools-title">
      <div className="tools-orbit__field" aria-hidden="true">
        {[...tools, ...tools].map((tool, index) => (
          <div className={`tools-orbit__tile tools-orbit__tile--${index + 1}`} key={`${tool.name}-${index}`}>
            <div className="tools-orbit__mini"><div className="tools-orbit__mini-top"><span>{tool.name}</span><b>{tool.icon}</b></div><div className="tools-orbit__mini-body"><small>AEGON / FERRAMENTAS ON</small><strong>{tool.sample}</strong><span>{tool.detail}</span><div className="tools-orbit__mini-lines"><i /><i /><i /></div><em>Continuar</em></div></div>
          </div>
        ))}
      </div>
      <div className="tools-orbit__intro">
        <p className="eyebrow">Aegon / Família ON</p>
        <h2 id="tools-title">Ferramentas ON<span> para o seu dia a dia.</span></h2>
        <p>Ideias simples para colocar sua produtividade em movimento.</p>
        <span className="tools-orbit__status">Conceitos gratuitos em desenvolvimento</span>
        <div className="tools-orbit__actions"><button type="button" className="btn btn--on" onClick={() => setOpen(true)}>Explorar ferramentas</button><Link className="btn btn--ghost" to="/contato">Falar com a Aegon</Link></div>
      </div>
      {open && createPortal(<div className="tools-dialog" role="presentation" onClick={() => setOpen(false)}><div className="tools-dialog__panel" role="dialog" aria-modal="true" aria-labelledby="tools-dialog-title" onClick={(event) => event.stopPropagation()}><button ref={closeRef} className="tools-dialog__close" type="button" onClick={() => setOpen(false)} aria-label="Fechar ferramentas">×</button><p className="eyebrow">Família ON / conceitos em desenvolvimento</p><h3 id="tools-dialog-title">Ferramentas para colocar ideias em movimento.</h3><div className="tools-dialog__list">{tools.map((tool) => <article key={tool.name}><span>{tool.category}</span><h4>{tool.name}</h4><p>{tool.description}</p></article>)}</div><Link to="/contato?origem=Ferramentas%20ON" className="btn btn--on" onClick={() => setOpen(false)}>Conversar sobre as ferramentas</Link></div></div>, document.body)}
    </section>
  )
}
