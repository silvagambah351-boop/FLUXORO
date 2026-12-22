export default function Home() {
  return (
    <main className="min-h-screen bg-[#080D18] text-white">
      <header className="flex items-center justify-between px-6 py-6 md:px-16">
        <h1 className="text-3xl font-black tracking-tight">
          FLUXO<span className="text-[#25DDA0]">RO</span>
        </h1>

        <a
          href="/cadastro"
          className="rounded-full border border-[#25DDA0] px-5 py-2 text-sm text-[#25DDA0]"
        >
          Começar agora
        </a>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-24 text-center md:py-32">
        <span className="mb-6 inline-block rounded-full border border-[#25DDA0]/30 px-4 py-2 text-sm text-[#25DDA0]">
          AUTOMATIZAÇÃO INTELIGENTE
        </span>

        <h2 className="text-4xl font-black leading-tight md:text-6xl">
          Seu atendimento,
          <br />
          em outro <span className="text-[#25DDA0]">nível.</span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
          Automatize suas conversas no WhatsApp, organize seus
          atendimentos e tenha mais tempo para fazer sua empresa crescer.
        </p>

        <a
          href="#contato"
          className="mt-10 inline-block rounded-xl bg-[#25DDA0] px-8 py-4 font-bold text-[#080D18] transition hover:scale-105"
        >
          Conhecer a fluxoro →
        </a>
      </section>

      <section className="grid gap-6 px-6 pb-24 md:grid-cols-3 md:px-16">
        {[
          ["01", "Respostas automáticas", "Atenda seus clientes mesmo quando estiver ocupado."],
          ["02", "Atendimento organizado", "Centralize suas conversas em um só lugar."],
          ["03", "Mais produtividade", "Economize tempo e foque no crescimento."],
        ].map(([number, title, description]) => (
          <div
            key={number}
            className="rounded-2xl border border-white/10 bg-[#111B2B] p-8"
          >
            <span className="text-3xl font-black text-[#25DDA0]">
              {number}
            </span>
            <h3 className="mt-5 text-xl font-bold">{title}</h3>
            <p className="mt-3 text-gray-400">{description}</p>
          </div>
        ))}
      </section>

      <footer
        id="contato"
        className="border-t border-white/10 px-6 py-10 text-center"
      >
        <p className="font-bold">
          FLUXO<span className="text-[#25DDA0]">RO</span>
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Automação inteligente. Atendimento conectado.
        </p>
      </footer>
    </main>
  );
}