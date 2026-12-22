export default function BookingModal() {
  return (
    <>
<div id="booking-modal" aria-hidden="true" className="fixed inset-0 z-[100] hidden items-center justify-center p-4 bg-ocean-deep/75 backdrop-blur-sm">
    <div className="relative w-full max-w-md bg-white text-ocean-dark rounded-[2rem] p-6 sm:p-8 shadow-2xl transform transition-all">
      
      
      <button
        type="button"
        data-close-booking-modal="true"
        aria-label="Fechar modal"
        className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      
      <div id="modal-form-container">
        <span className="inline-block px-3 py-1 rounded-full bg-brand-orange/15 text-brand-orange font-display font-semibold text-xs mb-2">
          Aula Experimental
        </span>
        <h3 className="font-display font-bold text-2xl text-ocean-dark">Agende sua visita</h3>
        <p className="text-sm text-slate-600 font-semibold mt-1">Escolha a modalidade e o melhor período para você.</p>

        <form id="modal-booking-form" className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Modalidade</label>
            <select id="modal-modality" name="modality" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-bold bg-white">
              <option value="Natação Infantil">Natação Infantil</option>
              <option value="Hidroginástica">Hidroginástica</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Nome completo</label>
            <input
              id="modal-name"
              type="text"
              name="name"
              required
              placeholder="Seu nome ou do responsável"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">WhatsApp / Telefone</label>
            <input
              id="modal-phone"
              type="tel"
              name="phone"
              required
              placeholder="(81) 98591-1990"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Melhor período</label>
            <div className="grid grid-cols-2 gap-3">
              <label className="cursor-pointer">
                <input type="radio" name="periodo" value="Manhã" defaultChecked className="peer sr-only" />
                <div className="text-center py-2.5 rounded-xl border-2 border-slate-200 font-bold text-sm peer-checked:border-brand-orange peer-checked:bg-brand-orange/10 peer-checked:text-brand-orange transition-all">
                  Manhã
                </div>
              </label>
              <label className="cursor-pointer">
                <input type="radio" name="periodo" value="Tarde" className="peer sr-only" />
                <div className="text-center py-2.5 rounded-xl border-2 border-slate-200 font-bold text-sm peer-checked:border-brand-orange peer-checked:bg-brand-orange/10 peer-checked:text-brand-orange transition-all">
                  Tarde
                </div>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-gradient-to-r from-brand-orange to-brand-orangeLight hover:from-brand-orangeLight hover:to-brand-orange text-white font-display font-bold py-3.5 rounded-full shadow-orange-glow transition-all"
          >
            Confirmar Agendamento
          </button>
        </form>
      </div>

      
      <div id="modal-success-container" className="hidden text-center py-4">
        <div className="w-16 h-16 mx-auto rounded-full bg-brand-green/15 text-brand-green flex items-center justify-center mb-4">
          <svg className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-display font-bold text-2xl text-ocean-dark">Agendamento enviado!</h3>
        <p id="modal-success-text" className="mt-2 text-sm text-slate-600 font-semibold leading-relaxed"></p>
        <button
          type="button"
          data-close-booking-modal="true"
          className="mt-6 w-full bg-ocean-dark hover:bg-ocean-mid text-white font-display font-semibold py-3 rounded-full transition-colors"
        >
          Voltar para a página
        </button>
      </div>

    </div>
  </div>
    </>
  );
}
