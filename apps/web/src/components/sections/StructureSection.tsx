export default function StructureSection() {
  return (
    <>
<section id="estrutura" className="relative bg-gradient-to-b from-[#EAF9F0] to-ocean-foam py-20 md:py-24 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto reveal">
        <span className="inline-block px-4 py-1 rounded-full bg-ocean-water/15 text-ocean-water font-display font-semibold text-sm mb-3">
          Nosso Espaço
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-ocean-dark">
          Um ambiente <span className="text-ocean-water">temático</span> feito para encantar
        </h2>
        <p className="mt-3 text-slate-600 font-semibold text-base sm:text-lg">
          Nossa piscina azul ao ar livre é cercada por natureza e conta com um muro todo pintado com animais marinhos — criando um clima acolhedor, seguro e divertido para crianças e adultos.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 reveal">
        
        <div className="bg-white rounded-3xl p-7 shadow-card-glow border border-sky-100 hover:-translate-y-1.5 transition-all">
          <div className="w-14 h-14 rounded-2xl bg-sky-100 text-ocean-water flex items-center justify-center mb-5">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
            </svg>
          </div>
          <h3 className="font-display font-bold text-xl text-ocean-dark">Piscina ao ar livre</h3>
          <p className="mt-2 text-slate-600 font-semibold text-sm leading-relaxed">
            Água cristalina e espaço cercado por verde, trazendo frescor e contato com a natureza durante todas as aulas.
          </p>
        </div>

        
        <div className="bg-white rounded-3xl p-7 shadow-card-glow border border-orange-100 hover:-translate-y-1.5 transition-all">
          <div className="w-14 h-14 rounded-2xl bg-orange-100 text-brand-orange flex items-center justify-center mb-5">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="font-display font-bold text-xl text-ocean-dark">Mural Fundo do Mar</h3>
          <p className="mt-2 text-slate-600 font-semibold text-sm leading-relaxed">
            Peixe-palhaço, polvo, cavalo-marinho e corais pintados nas paredes deixam as crianças ainda mais à vontade para aprender.
          </p>
        </div>

        
        <div className="bg-white rounded-3xl p-7 shadow-card-glow border border-emerald-100 hover:-translate-y-1.5 transition-all">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-brand-green flex items-center justify-center mb-5">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h3 className="font-display font-bold text-xl text-ocean-dark">Segurança e Acolhimento</h3>
          <p className="mt-2 text-slate-600 font-semibold text-sm leading-relaxed">
            Instrutores dedicados, materiais de apoio modernos e atendimento próximo para toda a família.
          </p>
        </div>
      </div>
    </div>

    
    <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none">
      <svg className="w-full h-14 sm:h-20" viewBox="0 0 1440 100" preserveAspectRatio="none" fill="none">
        <path d="M0 50C320 0 640 100 960 45C1200 5 1360 55 1440 65V100H0V50Z" fill="#062A4A"/>
      </svg>
    </div>
  </section>
    </>
  );
}
