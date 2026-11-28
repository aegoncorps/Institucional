import { Link } from 'react-router'
import { useEffect, useState } from 'react'
import { testimonials, company } from '../data/site'
import { ParticleLogo } from './ParticleLogo'

const columns = [
  { title: 'Explorar', links: [{ label: 'Soluções', to: '/solucoes' }, { label: 'Produtos', to: '/produtos' }, { label: 'Portfólio', to: '/portfolio' }, { label: 'Ferramentas ON', to: '/#ferramentas' }] },
  { title: 'Aegon', links: [{ label: 'Quem somos', to: '/sobre' }, { label: 'Insights', to: '/insights' }, { label: 'Carreiras', to: '/carreiras' }, { label: 'Contato', to: '/contato' }] },
  { title: 'Informações', links: [{ label: 'Privacidade', to: '/privacidade' }, { label: 'Termos de uso', to: '/termos' }, { label: 'Fale com a gente', to: '/contato' }] },
]

export function Footer() {
  const [viewport, setViewport] = useState('')
  useEffect(() => {
    const update = () => setViewport(`${window.innerWidth} × ${window.innerHeight}`)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  return (
    <footer className="footer-v6" id="rodape" aria-label="Rodapé institucional Aegon">
      <section className="footer-v6__voices" aria-labelledby="footer-voices-title">
        <div className="footer-v6__wrap"><p className="footer-v6__eyebrow">DEPOIMENTOS ILUSTRATIVOS</p><h2 id="footer-voices-title">Boas histórias.<br /><span>Construídas em conjunto.</span></h2></div>
        <div className="footer-v6__quotes">{testimonials.map((item) => <blockquote key={item.author}><div className="footer-v6__person"><span>{item.author.split(' ').map(part => part[0]).slice(0, 2).join('')}</span><div><strong>{item.author}</strong><small>{item.role}</small></div></div><p>“{item.quote}”</p></blockquote>)}</div>
      </section>

      <section className="footer-v6__offer" aria-labelledby="footer-offer-title">
        <p className="footer-v6__eyebrow">UMA IDEIA PARA O FUTURO</p><h2 id="footer-offer-title"><span>Uma parceria.</span><br />Muitas possibilidades.</h2>
        <div className="footer-v6__offer-card"><div className="footer-v6__offer-head"><div><strong>Aegon ON</strong><small>Plano mensal demonstrativo</small></div><div><strong>R$ 99</strong><small>/ mês · valor ilustrativo</small></div></div><ul><li>Estratégia para os próximos passos</li><li>Criação e tecnologia em movimento</li><li>Acesso às ferramentas ON em evolução</li><li>Acompanhamento para seu projeto</li></ul><Link to="/contato" className="footer-v6__offer-button">Conversar sobre meu projeto</Link><small>Conceito de plano e preço sujeito a definição.</small></div>
      </section>

      <div className="footer-v6__wrap footer-v6__navigation">
        <div className="footer-v6__contact"><span className="footer-v6__eyebrow">VAMOS CONVERSAR</span><h2>Uma boa ideia começa com um oi.</h2><a href={`mailto:${company.email}`}>{company.email} <span aria-hidden="true">↗</span></a><p>Conte o que você quer colocar em movimento.</p></div>
        {columns.map((column) => <nav key={column.title} aria-label={column.title}><h3>{column.title}</h3>{column.links.map((item) => <Link key={item.label} to={item.to}>{item.label}</Link>)}</nav>)}
      </div>

      <div className="footer-v6__mark"><ParticleLogo /></div>
      <div className="footer-v6__wrap footer-v6__bottom"><div><strong>© {new Date().getFullYear()} Aegon</strong><span>Feito no Brasil</span></div><div><strong>Instagram</strong><span>Perfil em definição</span></div><div><strong>Sua tela</strong><span>{viewport || 'Experiência responsiva'}</span></div><div><strong>Tipografia</strong><span>Mulish</span></div><div><strong>Pagamento</strong><span>Formas em definição</span></div></div>
    </footer>
  )
}
