const services = [
  { name: 'Corte', description: 'Um corte pensado para combinar com seu estilo.' },
  { name: 'Barba', description: 'Acabamento, precisão e cuidado nos detalhes.' },
  { name: 'Sobrancelha', description: 'Precisão para completar o visual.' },
];

export default function Home() {
  return (
    <main>
      <nav className="nav"><a className="logo" href="#top">YOSH<span>.</span></a><a className="nav-link" href="#servicos">Serviços</a></nav>
      <section className="hero" id="top">
        <div className="hero-content">
          <p className="eyebrow">Studio Yosh · Boituva, SP</p>
          <h1>Seu estilo.<br/><em>Sua identidade.</em></h1>
          <p className="intro">Corte, barba e sobrancelha. Um espaço feito para cuidar do visual e expressar quem você é.</p>
          <a className="button button-light" href="#agendamento">Agende seu horário <span>↗</span></a>
        </div><span className="hero-mark">Y.</span>
      </section>
      <section className="section" id="servicos">
        <p className="eyebrow">01 / Serviços</p><h2>O essencial, bem feito.</h2>
        <div className="services">{services.map((service, i) => <article className="service" key={service.name}><span className="service-number">0{i+1}</span><h3>{service.name}</h3><p>{service.description}</p></article>)}</div>
      </section>
      <section className="booking" id="agendamento"><div className="booking-inner"><p className="eyebrow">02 / Reservas</p><h2>Seu próximo horário.</h2><p>Agende seu atendimento diretamente com a equipe do Yosh Studio.</p><a className="button button-dark" href="https://www.instagram.com/studioyosh_/" target="_blank" rel="noreferrer">Agendar pelo Instagram ↗</a></div></section>
      <footer className="footer"><div><p className="footer-logo">YOSH STUDIO</p><p className="eyebrow">Boituva · São Paulo</p></div><div className="footer-address"><p>Rua Ângelo Ribeiro, 765 — Sala 02</p><p>Centro, Boituva — SP</p><a href="https://www.instagram.com/studioyosh_/" target="_blank" rel="noreferrer">@studioyosh_ ↗</a></div></footer>
    </main>
  );
}