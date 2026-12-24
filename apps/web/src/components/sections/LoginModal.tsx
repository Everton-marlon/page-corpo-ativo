export default function LoginModal() {
  return (
    <div
      id="login-modal"
      aria-hidden="true"
      className="fixed inset-0 z-[100] hidden items-center justify-center p-4 bg-ocean-deep/75 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-md bg-white text-ocean-dark rounded-[2rem] p-6 sm:p-8 shadow-2xl transform transition-all">
        <button
          type="button"
          data-close-login-modal
          aria-label="Fechar modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <span className="inline-block px-3 py-1 rounded-full bg-brand-orange/15 text-brand-orange font-display font-semibold text-xs mb-2">
          Acesso
        </span>
        <h3 className="font-display font-bold text-2xl text-ocean-dark">
          Entrar
        </h3>
        <p className="text-sm text-slate-600 font-semibold mt-1">
          Informe seus dados para acessar.
        </p>

        <form id="login-form" className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="login-user"
              className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1"
            >
              Usuário
            </label>
            <input
              id="login-user"
              name="user"
              type="text"
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1"
            >
              Senha
            </label>
            <input
              id="login-password"
              name="password"
              type="password"
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-gradient-to-r from-brand-orange to-brand-orangeLight hover:from-brand-orangeLight hover:to-brand-orange text-white font-display font-bold py-3.5 rounded-full shadow-orange-glow transition-all"
          >
            Entrar
          </button>

          <p
            id="login-error"
            role="alert"
            className="hidden text-sm font-bold text-red-600"
          />
        </form>

        <p className="mt-4 rounded-xl bg-slate-100 px-4 py-3 text-xs font-semibold text-slate-600">
          Teste: usuário <strong>aluno</strong> e senha <strong>123456</strong>
        </p>

        <a
          href="#criar-conta"
          data-create-account
          className="block mt-5 text-center text-sm font-bold text-ocean-water hover:underline"
        >
          Criar sua conta
        </a>
      </div>
    </div>
  );
}
