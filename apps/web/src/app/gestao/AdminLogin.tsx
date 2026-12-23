'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { requestJson } from '@/lib/api';

type LoginResponse = {
  success: true;
  user: { email: string; name: string };
};

export function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    void requestJson<{ email: string }>('admin/me')
      .then(() => router.replace('/gestao/painel'))
      .catch(() => undefined);
  }, [router]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await requestJson<LoginResponse>('admin/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      router.replace('/gestao/painel');
    } catch (loginError) {
      setError(
        loginError instanceof Error
          ? loginError.message
          : 'Não foi possível realizar o login.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-ocean-deep via-ocean-dark to-ocean-deep text-ocean-dark flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-5xl bg-white rounded-[2rem] shadow-2xl overflow-hidden grid lg:grid-cols-[1fr_1.05fr]">
        <section className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-ocean-water to-ocean-dark p-10 text-white flex-col justify-between">
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/10" />
          <div className="absolute bottom-12 -left-16 w-56 h-56 rounded-full bg-brand-green/20" />
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-ocean-water font-display font-bold text-2xl">
              CA
            </div>
            <h1 className="font-display text-4xl font-bold mt-8 leading-tight">
              Gestão conectada aos resultados.
            </h1>
            <p className="mt-4 text-white/80 font-semibold leading-relaxed">
              Visualize matrículas, turmas e aulas em um ambiente administrativo
              protegido.
            </p>
          </div>
          <p className="relative text-sm text-white/65">
            Espaço Corpo Ativo · Administração
          </p>
        </section>

        <section className="p-6 sm:p-10 lg:p-12">
          <Link href="/" className="text-sm font-bold text-ocean-water hover:underline">
            ← Voltar à página inicial
          </Link>
          <div className="mt-10">
            <span className="inline-flex px-3 py-1 rounded-full bg-ocean-water/10 text-ocean-water text-xs font-bold uppercase tracking-wider">
              Painel de Gestão
            </span>
            <h2 className="font-display text-3xl font-bold text-ocean-dark mt-3">
              Acessar o sistema
            </h2>
            <p className="text-slate-500 mt-2">
              Entre com suas credenciais administrativas.
            </p>
          </div>

          <form onSubmit={submit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="admin-email" className="block text-sm font-bold text-slate-600">
                E-mail
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="block text-sm font-bold text-slate-600">
                Senha
              </label>
              <div className="relative mt-2">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-24 outline-none focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  className="absolute inset-y-0 right-3 text-xs font-bold text-ocean-water"
                >
                  {showPassword ? 'Ocultar' : 'Mostrar'}
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                setError(
                  'Recuperação de senha indisponível. Entre em contato com o administrador do sistema.'
                )
              }
              className="text-sm font-bold text-ocean-water hover:underline"
            >
              Esqueci minha senha
            </button>
            {error && (
              <div role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
                {error}
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-gradient-to-r from-brand-orange to-brand-orangeLight py-3.5 text-white font-display font-bold shadow-orange-glow disabled:opacity-60"
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
