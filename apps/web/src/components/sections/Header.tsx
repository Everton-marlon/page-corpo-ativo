export default function Header() {
  return (
    <>
<header id="navbar" className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-ocean-deep/80 backdrop-blur-md border-b border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-20">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            data-login-modal
            className="hidden lg:inline-flex items-center gap-2 -translate-x-[13px] xl:translate-x-[calc(-13.25px_-_(100vw_-_1281px)_*_0.2323)] bg-gradient-to-r from-brand-orange to-brand-orangeLight hover:from-brand-orangeLight hover:to-brand-orange text-white font-display font-semibold text-sm px-5 py-2.5 rounded-full shadow-orange-glow hover:-translate-y-0.5 transition-all duration-300"
          >
            Gestão
          </button>

          <a href="#inicio" className="flex items-center gap-3 group focus:outline-none" aria-label="Espaço Corpo Ativo - Início">
            <div className="bg-white rounded-2xl px-3 py-1.5 shadow-md group-hover:scale-105 transition-transform duration-300 flex items-center gap-2.5">
            
            <svg className="w-10 h-10 shrink-0" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              
              <path d="M14 48C18 32 32 22 48 24C58 25 65 31 68 39" stroke="#2E9E45" strokeWidth="5" strokeLinecap="round" opacity="0.25"/>
              <path d="M16 56C26 50 42 52 64 46" stroke="#2E9E45" strokeWidth="6" strokeLinecap="round"/>
              
              <path d="M10 42L66 28" stroke="#F57C00" strokeWidth="5" strokeLinecap="round"/>
              <path d="M18 34L54 22" stroke="#FF8C1A" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
              
              <circle cx="44" cy="18" r="6.5" fill="#0A3D6B"/>
              <path d="M28 31C33 25 40 24 46 28L55 37L64 33" stroke="#0A3D6B" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M40 29L35 44L23 55" stroke="#0A3D6B" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M36 43L48 49L44 62" stroke="#0088CC" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            
            <div className="leading-none flex flex-col">
              <span className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">espaço</span>
              <span className="font-display font-bold text-lg text-ocean-dark tracking-tight leading-tight">CORPO</span>
              <span className="font-display font-bold text-lg text-brand-green tracking-tight leading-tight -mt-1">ATIVO</span>
            </div>
            </div>
          </a>
        </div>

        
        <nav className="hidden md:flex items-center gap-7 text-sm font-bold text-white/90">
          <a href="#inicio" className="hover:text-brand-orangeLight transition-colors">Início</a>
          <a href="#natacao-infantil" className="hover:text-brand-orangeLight transition-colors">Natação Infantil</a>
          <a href="#hidroginastica" className="hover:text-brand-greenLight transition-colors">Hidroginástica</a>
          <a href="#estrutura" className="hover:text-ocean-light transition-colors">Estrutura</a>
          <a href="#contato" className="hover:text-brand-orangeLight transition-colors">Contato</a>
          <button
            type="button"
            data-enrollment-modal
            className="hidden xl:inline-flex items-center gap-2 bg-gradient-to-r from-brand-orange to-brand-orangeLight hover:from-brand-orangeLight hover:to-brand-orange text-white font-display font-semibold text-sm px-5 py-2.5 rounded-full shadow-orange-glow hover:-translate-y-0.5 transition-all duration-300"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Matrícula
          </button>
        </nav>

        
        <div className="flex items-center gap-3">
          <button
            type="button"
            data-login-modal
            className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-brand-orange to-brand-orangeLight hover:from-brand-orangeLight hover:to-brand-orange text-white font-display font-semibold text-sm px-5 py-2.5 rounded-full shadow-orange-glow hover:-translate-y-0.5 transition-all duration-300"
          >
            Portal do Aluno
          </button>

          
          <button
            id="mobile-menu-btn"
            type="button"
            aria-label="Abrir menu"
            aria-controls="mobile-menu"
            aria-expanded="false"
            className="md:hidden p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <svg id="icon-open" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg id="icon-close" className="w-6 h-6 hidden" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    
    <div id="mobile-menu" className="hidden md:hidden bg-ocean-deep/95 backdrop-blur-lg border-t border-white/10 px-4 pt-3 pb-5 space-y-2">
      <a href="#inicio" className="mobile-link block px-4 py-2.5 rounded-xl font-bold text-white hover:bg-white/10">Início</a>
      <a href="#natacao-infantil" className="mobile-link block px-4 py-2.5 rounded-xl font-bold text-white hover:bg-white/10">Natação Infantil</a>
      <a href="#hidroginastica" className="mobile-link block px-4 py-2.5 rounded-xl font-bold text-white hover:bg-white/10">Hidroginástica</a>
      <a href="#estrutura" className="mobile-link block px-4 py-2.5 rounded-xl font-bold text-white hover:bg-white/10">Estrutura</a>
      <a href="#contato" className="mobile-link block px-4 py-2.5 rounded-xl font-bold text-white hover:bg-white/10">Contato</a>
      <button
        type="button"
        data-booking-modal="Natação Infantil" data-close-mobile-menu="true"
        className="w-full mt-2 bg-gradient-to-r from-brand-orange to-brand-orangeLight text-white font-display font-semibold py-3 rounded-full shadow-orange-glow"
      >
        Agende uma Aula Experimental
      </button>
    </div>
  </header>
    </>
  );
}
