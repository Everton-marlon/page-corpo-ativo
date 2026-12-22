export default function Footer() {
  return (
    <>
<footer className="bg-[#031628] text-white/80 py-10 border-t border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        
        
        <div className="flex items-center gap-3">
          <div className="bg-white rounded-xl px-3 py-1.5 flex items-center gap-2">
            <svg className="w-8 h-8" viewBox="0 0 80 80" fill="none">
              <path d="M16 56C26 50 42 52 64 46" stroke="#2E9E45" strokeWidth="6" strokeLinecap="round"/>
              <path d="M10 42L66 28" stroke="#F57C00" strokeWidth="5" strokeLinecap="round"/>
              <circle cx="44" cy="18" r="6.5" fill="#0A3D6B"/>
              <path d="M28 31C33 25 40 24 46 28L55 37L64 33" stroke="#0A3D6B" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M40 29L35 44L23 55" stroke="#0A3D6B" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className="leading-none flex flex-col">
              <span className="text-[9px] font-semibold tracking-wider text-slate-500 uppercase">espaço</span>
              <span className="font-display font-bold text-sm text-ocean-dark">CORPO <span className="text-brand-green">ATIVO</span></span>
            </div>
          </div>
        </div>

        
        <div className="flex flex-wrap justify-center gap-6 text-sm font-bold">
          <a href="#inicio" className="hover:text-brand-orangeLight transition-colors">Início</a>
          <a href="#natacao-infantil" className="hover:text-brand-orangeLight transition-colors">Natação Infantil</a>
          <a href="#hidroginastica" className="hover:text-brand-greenLight transition-colors">Hidroginástica</a>
          <a href="#estrutura" className="hover:text-ocean-light transition-colors">Estrutura</a>
          <a href="#contato" className="hover:text-brand-orangeLight transition-colors">Contato</a>
        </div>

        
        <p className="text-xs text-white/60 text-center md:text-right">
          © 2026 Espaço Corpo Ativo.<br className="hidden sm:inline" /> Todos os direitos reservados.
        </p>
      </div>
    </div>
  </footer>
    </>
  );
}
