const services = [
  { name: 'Corte', description: 'Um corte pensado para combinar com seu estilo.', price: 'Consultar' },
  { name: 'Barba', description: 'Acabamento e cuidado nos detalhes.', price: 'Consultar' },
  { name: 'Sobrancelha', description: 'Precisão para completar o visual.', price: 'Consultar' },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090909] text-[#f4f1ea]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="#" className="font-serif text-2xl tracking-wide">YOSH<span className="text-[#a7a7a7]">.</span></a>
        <a href="#servicos" className="text-xs uppercase tracking-[0.2em] text-neutral-300 hover:text-white">Serviços</a>
      </nav>
      <section className="hero relative flex min-h-[78vh] items-center px-6">
        <div className="mx-auto w-full max-w-7xl py-24">
          <p className="mb-5 text-xs uppercase tracking-[0.4em] text-neutral-400">Studio Yosh • Boituva, SP</p>
          <h1 className="max-w-4xl font-serif text-6xl leading-[0.98] md:text-8xl">Seu estilo.<br/><span className="italic text-neutral-400">Sua identidade.</span></h1>
          <p className="mt-8 max-w-md text-neutral-400">Corte, barba e sobrancelha. Um espaço feito para cuidar do visual e expressar quem você é.</p>
          <a href="#agendamento" className="mt-10 inline-block border border-[#f4f1ea] px-8 py-4 text-xs uppercase tracking-[0.2em] transition hover:bg-[#f4f1ea] hover:text-black">Agende seu horário ↗</a>
        </div>
        <div className="hero-mark pointer-events-none absolute bottom-8 right-8 hidden font-serif text-8xl text-white/5 md:block">Y.</div>
      </section>
      <section id="servicos" className="mx-auto max-w-7xl px-6 py-24">
        <p className="text-xs uppercase tracking-[0.35em] text-neutral-500">01 / Serviços</p>
        <h2 className="mt-4 font-serif text-4xl md:text-5xl">O essencial, bem feito.</h2>
        <div className="mt-12 grid gap-px border border-neutral-800 md:grid-cols-3">
          {services.map((service) => <article key={service.name} className="bg-[#101010] p-8 md:p-10">
            <h3 className="font-serif text-3xl">{service.name}</h3><p className="mt-4 min-h-14 text-sm leading-6 text-neutral-400">{service.description}</p>
            <p className="mt-8 text-xs uppercase tracking-[0.2em] text-neutral-500">{service.price}</p>
          </article>)}
        </div>
      </section>
      <section id="agendamento" className="border-y border-neutral-800 bg-[#111] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.35em] text-neutral-500">02 / Reservas</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">Seu próximo horário.</h2>
          <p className="mt-5 max-w-lg text-neutral-400">Estamos preparando nosso agendamento online. Enquanto isso, reserve pelo Instagram.</p>
          <a href="https://www.instagram.com/studioyosh_/" target="_blank" rel="noreferrer" className="mt-8 inline-block bg-[#f4f1ea] px-8 py-4 text-xs uppercase tracking-[0.2em] text-black hover:bg-white">Agendar pelo Instagram ↗</a>
        </div>
      </section>
      <footer className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 md:flex-row md:justify-between">
        <div><p className="font-serif text-3xl">YOSH STUDIO</p><p className="mt-2 text-xs uppercase tracking-[0.25em] text-neutral-500">Boituva • São Paulo</p></div>
        <div className="text-sm leading-7 text-neutral-400"><p>Rua Ângelo Ribeiro, 765 — Sala 02</p><p>Centro, Boituva — SP</p><a className="mt-3 inline-block underline underline-offset-4 hover:text-white" href="https://www.instagram.com/studioyosh_/" target="_blank" rel="noreferrer">@studioyosh_</a></div>
      </footer>
    </main>
  );
}
