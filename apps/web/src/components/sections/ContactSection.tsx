export default function ContactSection() {
  return (
    <>
<section id="contato" className="relative bg-deep-ocean text-white py-20 md:py-28 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        
        <div className="lg:col-span-6 reveal">
          <span className="inline-block px-4 py-1 rounded-full bg-ocean-light/20 border border-ocean-light/40 text-ocean-light font-display font-semibold text-sm mb-4">
            Localização & Contato
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight">
            Venha mergulhar com o <span className="text-brand-orangeLight">Espaço Corpo Ativo</span>!
          </h2>
          <p className="mt-3 text-ocean-foam/85 font-semibold">
            Estamos prontos para receber você e sua família em Paulista - PE.
          </p>

          <div className="mt-8 space-y-5">
            
            <div className="flex items-start gap-4 glass-ocean p-4 rounded-2xl">
              <div className="w-11 h-11 rounded-xl bg-brand-orange/20 text-brand-orangeLight flex items-center justify-center shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="font-display font-bold text-white">Endereço</p>
                <p className="text-sm text-ocean-foam/90 leading-relaxed">
                  Av. Dr. Cláudio José Gueiros Leite, 7508<br />
                  Nossa Sra. do Ó, Paulista - PE, 53429-000
                </p>
              </div>
            </div>

            
            <div className="flex items-start gap-4 glass-ocean p-4 rounded-2xl">
              <div className="w-11 h-11 rounded-xl bg-brand-green/20 text-brand-greenLight flex items-center justify-center shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="font-display font-bold text-white">Telefone / WhatsApp</p>
                <a href="https://wa.me/5581985911990" target="_blank" rel="noopener noreferrer" className="text-sm text-brand-greenLight hover:underline font-bold">
                  (81) 98591-1990
                </a>
              </div>
            </div>

            
            <div className="flex items-start gap-4 glass-ocean p-4 rounded-2xl">
              <div className="w-11 h-11 rounded-xl bg-ocean-light/20 text-ocean-light flex items-center justify-center shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </div>
              <div>
                <p className="font-display font-bold text-white">Instagram</p>
                <a href="https://instagram.com/espaco_corpo_ativo" target="_blank" rel="noopener noreferrer" className="text-sm text-ocean-light hover:underline font-bold">
                  @espaco_corpo_ativo
                </a>
              </div>
            </div>
          </div>
        </div>

        
        <div className="lg:col-span-6 reveal">
          <div className="bg-white text-ocean-dark rounded-[2rem] p-7 sm:p-9 shadow-2xl">
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ocean-dark">
              Agende sua Aula Experimental
            </h3>
            <p className="mt-2 text-sm sm:text-base text-slate-600 font-semibold">
              Preencha seus dados ou clique no botão abaixo para falar conosco diretamente.
            </p>

            <form id="quick-contact-form" className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Seu nome</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Ex: Maria Silva"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Telefone / WhatsApp</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="(81) 90000-0000"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Modalidade</label>
                  <select name="modality" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold bg-white">
                    <option value="Natação Infantil">Natação Infantil</option>
                    <option value="Hidroginástica">Hidroginástica</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-brand-orange to-brand-orangeLight hover:from-brand-orangeLight hover:to-brand-orange text-white font-display font-bold text-base py-3.5 rounded-full shadow-orange-glow hover:-translate-y-0.5 transition-all"
              >
                Enviar Solicitação
              </button>
            </form>
            <p id="quick-form-feedback" role="alert" aria-live="polite" className="hidden mt-4 text-center text-sm font-bold text-brand-green bg-emerald-50 py-2.5 px-4 rounded-xl">
              Obrigado! Recebemos seu contato e em breve retornaremos.
            </p>
          </div>
        </div>

      </div>
    </div>
  </section>
    </>
  );
}
