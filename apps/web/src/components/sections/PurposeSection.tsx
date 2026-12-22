export default function PurposeSection() {
  return (
    <section
      id="nosso-proposito"
      className="relative bg-deep-ocean py-20 md:py-28 overflow-hidden"
    >
      <div className="absolute top-12 right-8 w-44 h-44 rounded-full bg-ocean-light/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 left-8 w-52 h-52 rounded-full bg-brand-orange/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto reveal">
          <span className="inline-block px-4 py-1 rounded-full bg-ocean-light/20 border border-ocean-light/40 text-ocean-light font-display font-semibold text-sm mb-4">
            Institucional
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
            Nosso Propósito
          </h2>
          <p className="mt-4 text-base sm:text-lg text-ocean-foam/90 font-semibold">
            Segurança aquática, desenvolvimento infantil e saúde em cada
            atividade na água.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 reveal">
          <article className="bg-white rounded-[2rem] p-7 shadow-card-glow border border-sky-100 hover:-translate-y-1.5 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-orange-100 text-brand-orange flex items-center justify-center mb-5">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4"
                />
              </svg>
            </div>
            <h3 className="font-display font-bold text-2xl text-ocean-dark">
              Missão
            </h3>
            <p className="mt-3 text-slate-600 font-semibold leading-relaxed">
              Promover saúde, qualidade de vida e segurança aquática por meio
              da natação infantil e da hidroginástica, contribuindo para o
              desenvolvimento das crianças e a prevenção de afogamentos.
            </p>
          </article>

          <article className="bg-white rounded-[2rem] p-7 shadow-card-glow border border-sky-100 hover:-translate-y-1.5 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-sky-100 text-ocean-water flex items-center justify-center mb-5">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"
                />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </div>
            <h3 className="font-display font-bold text-2xl text-ocean-dark">
              Visão
            </h3>
            <p className="mt-3 text-slate-600 font-semibold leading-relaxed">
              Ser referência no ensino da natação, na prevenção de acidentes
              aquáticos e na promoção do bem-estar, transformando vidas por
              meio das atividades na água.
            </p>
          </article>

          <article className="bg-white rounded-[2rem] p-7 shadow-card-glow border border-emerald-100 hover:-translate-y-1.5 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-brand-green flex items-center justify-center mb-5">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z"
                />
              </svg>
            </div>
            <h3 className="font-display font-bold text-2xl text-ocean-dark">
              Valores
            </h3>
            <ul className="mt-3 space-y-2.5 text-slate-600 font-semibold">
              {[
                'Segurança e preservação da vida.',
                'Respeito e acolhimento.',
                'Excelência no ensino.',
                'Compromisso com o desenvolvimento infantil.',
                'Saúde e qualidade de vida.',
                'Ética e responsabilidade.'
              ].map((value) => (
                <li key={value} className="flex items-start gap-2.5">
                  <svg
                    className="w-5 h-5 shrink-0 text-brand-green mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <p className="mt-12 text-center font-display font-bold text-xl sm:text-2xl text-brand-orangeLight reveal">
          Ensinando a nadar, protegendo vidas e promovendo saúde.
        </p>
      </div>
    </section>
  );
}
