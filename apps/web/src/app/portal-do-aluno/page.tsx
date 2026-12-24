'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';

const progressItems = [
  {
    label: 'Flutuação',
    value: 92,
    status: 'Consolidado'
  },
  {
    label: 'Respiração',
    value: 78,
    status: 'Em desenvolvimento'
  },
  {
    label: 'Nado crawl',
    value: 64,
    status: 'Em desenvolvimento'
  },
  {
    label: 'Autonomia na água',
    value: 86,
    status: 'Consolidado'
  }
];

const lessonHistory = [
  {
    date: '18/12/2026',
    focus: 'Flutuação e respiração',
    result: 'Ótimo desempenho'
  },
  {
    date: '16/12/2026',
    focus: 'Coordenação de braços',
    result: 'Boa evolução'
  },
  {
    date: '14/12/2026',
    focus: 'Entrada na água',
    result: 'Consolidado'
  }
];

export default function StudentPortal() {
  const [suggestion, setSuggestion] = useState('');
  const [sent, setSent] = useState(false);

  function submitSuggestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    setSuggestion('');
  }

  return (
    <main className="min-h-screen bg-slate-50 text-ocean-dark">
      <header className="bg-ocean-deep text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
          <Link href="/" className="font-display text-xl font-bold">
            Espaço Corpo Ativo
          </Link>
          <Link
            href="/"
            className="rounded-full border border-white/30 px-4 py-2 text-sm font-bold hover:bg-white/10"
          >
            Voltar ao site
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <section className="rounded-3xl bg-gradient-to-r from-ocean-water to-ocean-deep p-6 text-white shadow-lg sm:p-8">
          <p className="text-sm font-bold text-white/75">Portal do aluno</p>
          <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Visão geral
          </h1>
          <p className="mt-3 max-w-2xl text-white/80">
            Acompanhe sua matrícula, mensalidade, aulas e evolução no Espaço Corpo Ativo.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-bold">
              Aluno cadastrado
            </span>
            <span className="rounded-full bg-emerald-400/20 px-4 py-2 text-sm font-bold">
              Matrícula ativa
            </span>
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-slate-500">Próxima aula</p>
            <p className="mt-2 font-display text-xl font-bold">Segunda, 10h</p>
            <p className="mt-1 text-sm text-slate-500">Turma Kids 3</p>
          </article>
          <article className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-slate-500">Vencimento</p>
            <p className="mt-2 font-display text-xl font-bold">10/01/2027</p>
            <p className="mt-1 text-sm text-emerald-600 font-bold">Mensalidade em dia</p>
          </article>
          <article className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-slate-500">Meio de pagamento</p>
            <p className="mt-2 font-display text-xl font-bold">PIX</p>
            <p className="mt-1 text-sm text-slate-500">Pagamento automático</p>
          </article>
          <article className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-slate-500">Frequência</p>
            <p className="mt-2 font-display text-xl font-bold">92%</p>
            <p className="mt-1 text-sm text-slate-500">12 aulas realizadas</p>
          </article>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-brand-orange">Boletim de evolução</p>
                <h2 className="mt-1 font-display text-2xl font-bold">
                  Desenvolvimento nas aulas
                </h2>
              </div>
              <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-700">
                78% de progresso
              </span>
            </div>

            <div className="mt-6 space-y-5">
              {progressItems.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-bold">{item.label}</span>
                    <span className="text-slate-500">{item.status}</span>
                  </div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-ocean-water to-brand-green"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 border-t border-slate-100 pt-6">
              <h3 className="font-display text-lg font-bold">Últimas aulas</h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="pb-3 font-bold">Data</th>
                      <th className="pb-3 font-bold">Foco da aula</th>
                      <th className="pb-3 font-bold">Resultado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lessonHistory.map((lesson) => (
                      <tr key={lesson.date} className="border-b border-slate-100">
                        <td className="py-4 font-bold">{lesson.date}</td>
                        <td className="py-4 text-slate-600">{lesson.focus}</td>
                        <td className="py-4 font-bold text-emerald-700">
                          {lesson.result}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </article>

          <div className="space-y-6">
            <article className="rounded-3xl bg-white p-6 shadow-sm">
              <p className="text-sm font-bold text-brand-orange">Dados da matrícula</p>
              <h2 className="mt-1 font-display text-xl font-bold">Turma Kids 3</h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Professor(a)</dt>
                  <dd className="font-bold">Equipe Espaço Corpo Ativo</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Horário</dt>
                  <dd className="font-bold">Segunda, 10h</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Modalidade</dt>
                  <dd className="font-bold">Natação infantil</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Situação</dt>
                  <dd className="font-bold text-emerald-700">Ativa</dd>
                </div>
              </dl>
            </article>

            <article className="rounded-3xl bg-white p-6 shadow-sm">
              <p className="text-sm font-bold text-brand-orange">Caixa de sugestões</p>
              <h2 className="mt-1 font-display text-xl font-bold">
                Como podemos ajudar?
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Envie uma sugestão, elogio ou dúvida para a equipe.
              </p>
              <form onSubmit={submitSuggestion} className="mt-5">
                <label htmlFor="suggestion" className="sr-only">
                  Sua sugestão
                </label>
                <textarea
                  id="suggestion"
                  required
                  rows={4}
                  value={suggestion}
                  onChange={(event) => {
                    setSuggestion(event.target.value);
                    setSent(false);
                  }}
                  placeholder="Escreva sua mensagem..."
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-ocean-water"
                />
                <button
                  type="submit"
                  className="mt-3 w-full rounded-xl bg-ocean-water px-4 py-3 font-bold text-white"
                >
                  Enviar sugestão
                </button>
                {sent && (
                  <p className="mt-3 text-sm font-bold text-emerald-700">
                    Sugestão enviada com sucesso.
                  </p>
                )}
              </form>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
