import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router'
import { gsap } from '../lib/motion'

const tools = [
  { name: 'Assina ON', category: 'ASSINATURA DE E-MAIL', description: 'Crie uma assinatura profissional com sua identidade.', icon: '✳', sample: 'Seu nome\nSeu melhor contato.' },
  { name: 'Calcula ON', category: 'PREÇOS E MARGENS', description: 'Simule preços e margens de maneira simples.', icon: '÷', sample: 'R$ 149,00\nSua próxima ideia.' },
  { name: 'Brief ON', category: 'BRIEFING DE PROJETOS', description: 'Organize as informações essenciais de um projeto.', icon: '≡', sample: 'Boas ideias\ncomeçam aqui.' },
  { name: 'Persona ON', category: 'PÚBLICO E PERSONAS', description: 'Explore um perfil para conhecer melhor seu público.', icon: '◎', sample: 'Quem está\ndo outro lado?' },
  { name: 'Check ON', category: 'PRESENÇA DIGITAL', description: 'Encontre oportunidades para sua presença digital.', icon: '✓', sample: 'Sua marca\nestá ON?' },
  { name: 'Cartão ON', category: 'CARTÃO DIGITAL', description: 'Compartilhe seus contatos em um cartão digital.', icon: '↗', sample: 'Muito prazer.\nVamos conectar?' },
]

export function ToolsOrbit() {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.tools-orbit__tile').forEach((tile, index) => {
          gsap.fromTo(tile, { y: index % 2 ? 110 : 180 }, {
            y: index % 2 ? -130 : -180, ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
          })
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="tools-orbit" ref={root} id="ferramentas" aria-labelledby="tools-title">
      <div className="tools-orbit__field" aria-hidden="true">
        {tools.map((tool, index) => <div className={`tools-orbit__tile tools-orbit__tile--${index + 1}`} key={tool.name}><div className="tools-orbit__mini"><span>{tool.name}</span><b>{tool.icon}</b><strong>{tool.sample}</strong><i>ON</i></div></div>)}
      </div>
      <div className="tools-orbit__intro">
        <p className="eyebrow">Aegon / Família ON</p>
        <h2 id="tools-title">Ferramentas ON<span> para o seu dia a dia.</span></h2>
        <p>Ideias simples para colocar sua produtividade em movimento.</p>
        <span className="tools-orbit__status">Conceitos gratuitos em desenvolvimento</span>
        <div className="tools-orbit__actions"><a className="btn btn--on" href="#lista-ferramentas">Explorar ferramentas</a><Link className="btn btn--ghost" to="/contato">Falar com a Aegon</Link></div>
      </div>
      <div className="tools-orbit__list container" id="lista-ferramentas">
        {tools.map((tool) => <article key={tool.name}><span>{tool.category}</span><h3>{tool.name}</h3><p>{tool.description}</p></article>)}
      </div>
    </section>
  )
}
