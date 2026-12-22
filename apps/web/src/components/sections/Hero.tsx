export default function Hero() {
  return (
    <>
<section id="inicio" className="relative bg-hero-ocean pt-28 pb-32 md:pt-36 md:pb-44 overflow-hidden">
    
    <div className="sun-ray left-[8%] opacity-60"></div>
    <div className="sun-ray left-[28%] opacity-40" style={{ width: '190px' }}></div>
    <div className="sun-ray right-[18%] opacity-50" style={{ width: '120px' }}></div>

    
    <div id="hero-bubbles" className="absolute inset-0 overflow-hidden pointer-events-none"></div>

    
    <svg className="absolute bottom-8 left-0 w-36 md:w-56 opacity-70 pointer-events-none animate-sway" viewBox="0 0 160 220" fill="none">
      <path d="M40 220C20 170 65 130 35 80C15 45 50 15 45 0" stroke="#2E9E45" strokeWidth="14" strokeLinecap="round"/>
      <path d="M75 220C95 165 55 120 85 75C105 45 80 20 85 5" stroke="#3BB54A" strokeWidth="12" strokeLinecap="round"/>
      <path d="M115 220C105 180 135 150 120 110" stroke="#1B7F37" strokeWidth="10" strokeLinecap="round"/>
    </svg>

    <svg className="absolute bottom-8 right-0 w-36 md:w-52 opacity-65 pointer-events-none animate-sway" style={{ animationDelay: '-1.5s' }} viewBox="0 0 160 200" fill="none">
      <path d="M120 200C140 150 95 115 125 65C145 35 110 15 115 0" stroke="#2E9E45" strokeWidth="14" strokeLinecap="round"/>
      <path d="M85 200C65 155 105 120 75 75" stroke="#FF8C1A" strokeWidth="10" strokeLinecap="round" opacity="0.8"/>
      <path d="M55 200C45 165 65 140 50 115" stroke="#3BB54A" strokeWidth="9" strokeLinecap="round"/>
    </svg>

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        
        
        <div className="lg:col-span-7 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-xs sm:text-sm font-bold tracking-wide text-white mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-orangeLight animate-pulse"></span>
            Paulista - PE • Natação Infantil e Hidroginástica
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.12] tracking-tight text-white drop-shadow-md">
            Saúde, confiança e <span className="text-brand-orangeLight">diversão</span> em cada braçada!
          </h1>

          <p className="mt-6 text-base sm:text-lg lg:text-xl text-ocean-foam/95 font-semibold max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            No <strong className="text-white">Espaço Corpo Ativo</strong>, crianças aprendem a nadar com segurança e alegria em um ambiente temático de fundo do mar, enquanto adultos conquistam qualidade de vida na hidroginástica.
          </p>

          
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a
              href="#natacao-infantil"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-orange to-brand-orangeLight hover:from-brand-orangeLight hover:to-brand-orange text-white font-display font-semibold text-base px-7 py-3.5 rounded-full shadow-orange-glow hover:-translate-y-1 transition-all duration-300"
            >
              Conhecer Natação Infantil
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <button
              type="button"
              data-booking-modal="Hidroginástica"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-md border-2 border-white/60 text-white font-display font-semibold text-base px-7 py-3.5 rounded-full hover:-translate-y-1 transition-all duration-300"
            >
              Agendar Aula Experimental
            </button>
          </div>

          
          <div className="mt-10 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 pt-6 border-t border-white/20">
            <div>
              <p className="font-display font-bold text-2xl sm:text-3xl text-brand-orangeLight">+ Diversão</p>
              <p className="text-xs sm:text-sm text-white/80 font-semibold">Aulas lúdicas</p>
            </div>
            <div>
              <p className="font-display font-bold text-2xl sm:text-3xl text-brand-greenLight">+ Saúde</p>
              <p className="text-xs sm:text-sm text-white/80 font-semibold">Todas as idades</p>
            </div>
            <div>
              <p className="font-display font-bold text-2xl sm:text-3xl text-white">100%</p>
              <p className="text-xs sm:text-sm text-white/80 font-semibold">Acolhedor</p>
            </div>
          </div>
        </div>

        
        <div className="lg:col-span-5 flex justify-center relative">
          <div className="relative w-72 sm:w-88 md:w-96 aspect-square flex items-center justify-center">
            
            <div className="absolute inset-4 rounded-full bg-ocean-light/30 blur-2xl"></div>
            <div className="absolute inset-0 rounded-full border-4 border-dashed border-white/20 animate-[spin_28s_linear_infinite]"></div>

            
            <svg className="relative z-10 w-full h-full animate-float drop-shadow-2xl" viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg">
              
              <circle cx="72" cy="110" r="10" fill="#E6F6FE" fillOpacity="0.7" stroke="#FFFFFF" strokeWidth="2"/>
              <circle cx="52" cy="138" r="6" fill="#E6F6FE" fillOpacity="0.6"/>
              <circle cx="292" cy="86" r="14" fill="#E6F6FE" fillOpacity="0.6" stroke="#FFFFFF" strokeWidth="2"/>
              <circle cx="315" cy="122" r="7" fill="#E6F6FE" fillOpacity="0.7"/>

              
              <g transform="translate(275, 225) rotate(18)">
                <path d="M22 0L28 15L44 16L32 27L35 43L22 34L9 43L12 27L0 16L16 15L22 0Z" fill="#FF8C1A" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round"/>
                <circle cx="17" cy="21" r="2" fill="#062A4A"/>
                <circle cx="27" cy="21" r="2" fill="#062A4A"/>
                <path d="M18 27C20 29 24 29 26 27" stroke="#062A4A" strokeWidth="2" strokeLinecap="round"/>
              </g>

              
              <path d="M250 185C280 150 315 152 318 188C321 224 282 230 250 202Z" fill="#FF8C1A" stroke="#062A4A" strokeWidth="5" strokeLinejoin="round"/>
              <path d="M276 168C290 176 296 196 278 214" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round"/>

              
              <path d="M138 118C155 78 220 82 232 128" fill="#F57C00" stroke="#062A4A" strokeWidth="5" strokeLinecap="round"/>

              
              <ellipse cx="172" cy="186" rx="92" ry="74" fill="url(#fishGrad)" stroke="#062A4A" strokeWidth="5"/>

              
              <path d="M148 116C136 156 136 216 148 256C160 258 172 256 180 252C168 214 168 156 180 118C170 114 158 114 148 116Z" fill="#FFFFFF" stroke="#062A4A" strokeWidth="4"/>
              <path d="M214 128C204 162 204 208 214 244C224 240 232 234 238 226C228 198 228 172 238 144C231 137 223 131 214 128Z" fill="#FFFFFF" stroke="#062A4A" strokeWidth="4"/>

              
              <path d="M168 216C140 232 128 256 148 268C168 280 190 258 186 226" fill="#FF8C1A" stroke="#062A4A" strokeWidth="4.5" strokeLinejoin="round"/>

              
              <circle cx="116" cy="166" r="17" fill="#FFFFFF" stroke="#062A4A" strokeWidth="4"/>
              <circle cx="112" cy="166" r="8.5" fill="#062A4A"/>
              <circle cx="109" cy="162" r="3" fill="#FFFFFF"/>

              
              <ellipse cx="122" cy="196" rx="10" ry="6" fill="#FF6B6B" fillOpacity="0.45"/>

              
              <path d="M90 194C97 208 115 212 126 202" stroke="#062A4A" strokeWidth="4.5" strokeLinecap="round"/>

              
              <path d="M108 134C135 120 186 120 220 140" stroke="#0088CC" strokeWidth="10" strokeLinecap="round"/>
              <rect x="92" y="114" width="38" height="28" rx="13" fill="#1CA3EC" stroke="#062A4A" strokeWidth="4"/>
              <rect x="134" y="112" width="38" height="28" rx="13" fill="#1CA3EC" stroke="#062A4A" strokeWidth="4"/>
              
              <path d="M102 122L116 122" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.8"/>
              <path d="M144 120L158 120" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.8"/>

              <defs>
                <linearGradient id="fishGrad" x1="90" y1="120" x2="250" y2="250" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFA73B"/>
                  <stop offset="1" stopColor="#F57C00"/>
                </linearGradient>
              </defs>
            </svg>

            
            <div className="absolute bottom-2 left-2 sm:left-6 glass-ocean px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2.5 animate-float-reverse">
              <div className="w-9 h-9 rounded-xl bg-brand-orange flex items-center justify-center text-white font-bold">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="leading-tight">
                <p className="font-display font-bold text-sm text-white">Ambiente Lúdico</p>
                <p className="text-[11px] text-ocean-foam/80 font-semibold">Aprender brincando</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>

    
    <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none">
      <svg className="w-full h-16 sm:h-24 md:h-28" viewBox="0 0 1440 120" preserveAspectRatio="none" fill="none">
        <path d="M0 40C240 100 480 0 720 45C960 90 1200 15 1440 50V120H0V40Z" fill="#0088CC" fillOpacity="0.35"/>
        <path d="M0 60C300 10 600 110 900 55C1140 12 1320 65 1440 75V120H0V60Z" fill="#0A3D6B" fillOpacity="0.55"/>
        <path d="M0 78C360 120 720 35 1080 82C1260 105 1380 85 1440 78V120H0V78Z" fill="#062A4A"/>
      </svg>
    </div>
  </section>
    </>
  );
}
