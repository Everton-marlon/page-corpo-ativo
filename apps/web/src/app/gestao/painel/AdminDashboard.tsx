'use client';

import type {
  AdminClass,
  AdminEnrollment,
  AdminLesson,
  AdminOverview,
  EnrollmentStatus
} from '@espaco/contracts';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { requestJson } from '@/lib/api';
import EnrollmentModal from '@/components/sections/EnrollmentModal';

type Section =
  | 'overview'
  | 'enrollments'
  | 'classes'
  | 'calendar'
  | 'unavailable';

type CalendarMode = 'day' | 'week' | 'month' | 'agenda';

const menuItems: Array<{ id: Section; label: string; unavailable?: boolean }> = [
  { id: 'overview', label: 'Visão Geral' },
  { id: 'enrollments', label: 'Alunos & Matrículas' },
  { id: 'classes', label: 'Turmas' },
  { id: 'calendar', label: 'Calendário' },
  { id: 'unavailable', label: 'Professores', unavailable: true },
  { id: 'unavailable', label: 'Financeiro', unavailable: true },
  { id: 'unavailable', label: 'Relatórios', unavailable: true },
  { id: 'unavailable', label: 'Configurações', unavailable: true }
];

const emptyClassForm = {
  name: '',
  modality: 'Natação',
  ageRange: '',
  teacher: '',
  weekdays: '',
  startTime: '08:00',
  endTime: '09:00',
  capacity: 12,
  active: true
};

const weekdays = [
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
  'Domingo'
];

const emptyLessonForm = {
  title: '',
  modality: 'Natação',
  classId: '',
  teacher: '',
  date: '',
  startTime: '08:00',
  endTime: '09:00',
  capacity: 12,
  observations: '',
  recurringWeeks: 1
};

function toIso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function startOfWeek(date: Date): Date {
  const result = new Date(date);
  const day = result.getDay();
  result.setDate(result.getDate() - (day === 0 ? 6 : day - 1));
  return result;
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat('pt-BR').format(new Date(`${value}T12:00:00`));
}

function formatMonth(value: string): string {
  const [year, month] = value.split('-').map(Number);
  return new Intl.DateTimeFormat('pt-BR', {
    month: 'short',
    year: 'numeric'
  }).format(new Date(year, month - 1, 1));
}

function MetricCard({
  label,
  value,
  detail,
  tone = 'blue'
}: {
  label: string;
  value: string | number;
  detail?: string;
  tone?: 'blue' | 'green' | 'orange' | 'red';
}) {
  const tones = {
    blue: 'bg-sky-50 text-sky-700',
    green: 'bg-emerald-50 text-emerald-700',
    orange: 'bg-orange-50 text-orange-700',
    red: 'bg-red-50 text-red-700'
  };
  return (
    <article className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${tones[tone]}`}>
        <span className="font-display font-bold">{label.slice(0, 1)}</span>
      </div>
      <p className="mt-4 text-sm font-bold text-slate-500">{label}</p>
      <p className="mt-1 font-display text-3xl font-bold text-ocean-dark">{value}</p>
      {detail && <p className="mt-2 text-xs font-semibold text-slate-400">{detail}</p>}
    </article>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
      <p className="font-bold text-slate-500">{message}</p>
    </div>
  );
}

export function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [section, setSection] = useState<Section>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [unavailableName, setUnavailableName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [enrollments, setEnrollments] = useState<AdminEnrollment[]>([]);
  const [classes, setClasses] = useState<AdminClass[]>([]);
  const [lessons, setLessons] = useState<AdminLesson[]>([]);
  const [period, setPeriod] = useState('month');
  const [periodStart, setPeriodStart] = useState('');
  const [periodEnd, setPeriodEnd] = useState('');
  const [calendarMode, setCalendarMode] = useState<CalendarMode>('month');
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [lessonFormOpen, setLessonFormOpen] = useState(false);
  const [lessonForm, setLessonForm] = useState(emptyLessonForm);
  const [editingLessonId, setEditingLessonId] = useState<number | null>(null);
  const [classFormOpen, setClassFormOpen] = useState(false);
  const [classForm, setClassForm] = useState(emptyClassForm);
  const [editingClassId, setEditingClassId] = useState<number | null>(null);
  const [weekdaysConfirmed, setWeekdaysConfirmed] = useState(false);
  const [includeStudentClassId, setIncludeStudentClassId] = useState<number | null>(
    null
  );
  const [includeStudentKey, setIncludeStudentKey] = useState('');
  const [studentAction, setStudentAction] = useState<'include' | 'remove'>(
    'include'
  );
  const [filters, setFilters] = useState({ modality: '', classId: '', teacher: '' });

  async function loadBase() {
    const [overviewData, enrollmentData, classData] = await Promise.all([
      requestJson<AdminOverview>('admin/overview'),
      requestJson<AdminEnrollment[]>('admin/enrollments'),
      requestJson<AdminClass[]>('admin/classes')
    ]);
    setOverview(overviewData);
    setEnrollments(enrollmentData);
    setClasses(classData);
  }

  useEffect(() => {
    void (async () => {
      try {
        const current = await requestJson<{ name: string; email: string }>('admin/me');
        setUser(current);
        await loadBase();
      } catch {
        router.replace('/gestao');
      } finally {
        setLoading(false);
      }
    })();
  }, [router]);

  const calendarRange = useMemo(() => {
    if (calendarMode === 'day') {
      const date = toIso(calendarDate);
      return { from: date, to: date };
    }
    if (calendarMode === 'week') {
      const start = startOfWeek(calendarDate);
      return { from: toIso(start), to: toIso(addDays(start, 6)) };
    }
    const start = new Date(calendarDate.getFullYear(), calendarDate.getMonth(), 1);
    const end = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 0);
    return { from: toIso(start), to: toIso(end) };
  }, [calendarDate, calendarMode]);

  useEffect(() => {
    if (section !== 'calendar') return;
    void requestJson<AdminLesson[]>(
      `admin/lessons?from=${calendarRange.from}&to=${calendarRange.to}`
    )
      .then(setLessons)
      .catch((loadError: unknown) => {
        setError(loadError instanceof Error ? loadError.message : 'Erro ao carregar aulas.');
      });
  }, [calendarRange.from, calendarRange.to, section]);

  const filteredLessons = useMemo(
    () =>
      lessons.filter(
        (lesson) =>
          (!filters.modality || lesson.modality === filters.modality) &&
          (!filters.classId || lesson.classId === Number(filters.classId)) &&
          (!filters.teacher ||
            lesson.teacher.toLowerCase().includes(filters.teacher.toLowerCase()))
      ),
    [filters, lessons]
  );

  const filteredMonthly = useMemo(() => {
    if (!overview) return [];
    const current = new Date();
    let from = '';
    let to = '';
    if (period === 'month') {
      from = current.toISOString().slice(0, 7);
      to = from;
    } else if (period === 'year') {
      from = String(current.getFullYear());
      to = from;
    } else if (period === 'custom') {
      from = periodStart.slice(0, 7);
      to = periodEnd.slice(0, 7);
    } else if (period === 'today') {
      from = current.toISOString().slice(0, 7);
      to = from;
    } else if (period === '7' || period === '30') {
      from = current.toISOString().slice(0, 7);
      to = from;
    }
    return overview.charts.monthlyEnrollments.filter(
      (item) =>
        (!from || item.month >= from) &&
        (!to || item.month <= to)
    );
  }, [overview, period, periodEnd, periodStart]);

  async function logout() {
    await requestJson('admin/logout', { method: 'POST' });
    router.replace('/gestao');
  }

  async function updateEnrollment(
    key: string,
    status: EnrollmentStatus,
    classId: number | null
  ) {
    setError('');
    try {
      await requestJson(`admin/enrollments/${key}/status`, {
        method: 'PATCH',
        body: JSON.stringify({
          status,
          ...(classId ? { classId } : {})
        })
      });
      await loadBase();
    } catch (updateError) {
      setError(
        updateError instanceof Error
          ? updateError.message
          : 'Não foi possível atualizar a matrícula.'
      );
    }
  }

  async function submitClass(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    try {
      const path = editingClassId
        ? `admin/classes/${editingClassId}`
        : 'admin/classes';
      await requestJson(path, {
        method: editingClassId ? 'PUT' : 'POST',
        body: JSON.stringify(classForm)
      });
      setClassFormOpen(false);
      setEditingClassId(null);
      setClassForm(emptyClassForm);
      setWeekdaysConfirmed(false);
      await loadBase();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Não foi possível salvar a turma.'
      );
    }
  }

  function editClass(item: AdminClass) {
    setEditingClassId(item.id);
    setClassForm({
      name: item.name,
      modality: item.modality,
      ageRange: item.ageRange,
      teacher: item.teacher,
      weekdays: item.weekdays,
      startTime: item.startTime,
      endTime: item.endTime,
      capacity: item.capacity,
      active: item.active
    });
    setWeekdaysConfirmed(false);
    setClassFormOpen(true);
  }

  async function submitLesson(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    try {
      const path = editingLessonId
        ? `admin/lessons/${editingLessonId}`
        : 'admin/lessons';
      await requestJson(path, {
        method: editingLessonId ? 'PUT' : 'POST',
        body: JSON.stringify({
          title: lessonForm.title,
          modality: lessonForm.modality,
          classId: lessonForm.classId ? Number(lessonForm.classId) : undefined,
          teacher: lessonForm.teacher,
          date: lessonForm.date,
          startTime: lessonForm.startTime,
          endTime: lessonForm.endTime,
          capacity: lessonForm.capacity,
          observations: lessonForm.observations,
          recurringWeeks: editingLessonId ? undefined : lessonForm.recurringWeeks
        })
      });
      setLessonFormOpen(false);
      setEditingLessonId(null);
      setLessonForm(emptyLessonForm);
      const response = await requestJson<AdminLesson[]>(
        `admin/lessons?from=${calendarRange.from}&to=${calendarRange.to}`
      );
      setLessons(response);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Não foi possível salvar a aula.'
      );
    }
  }

  function editLesson(lesson: AdminLesson) {
    setEditingLessonId(lesson.id);
    setLessonForm({
      title: lesson.title,
      modality: lesson.modality,
      classId: lesson.classId ? String(lesson.classId) : '',
      teacher: lesson.teacher,
      date: lesson.date,
      startTime: lesson.startTime,
      endTime: lesson.endTime,
      capacity: lesson.capacity,
      observations: lesson.observations,
      recurringWeeks: 1
    });
    setLessonFormOpen(true);
  }

  async function cancelLesson(id: number) {
    if (!window.confirm('Deseja cancelar esta aula?')) return;
    try {
      await requestJson(`admin/lessons/${id}/cancel`, { method: 'PATCH' });
      setLessons((current) =>
        current.map((lesson) =>
          lesson.id === id ? { ...lesson, status: 'Cancelada' } : lesson
        )
      );
    } catch (cancelError) {
      setError(
        cancelError instanceof Error
          ? cancelError.message
          : 'Não foi possível cancelar a aula.'
      );
    }
  }

  function openNewLesson(date: string) {
    setEditingLessonId(null);
    setLessonForm({ ...emptyLessonForm, date });
    setLessonFormOpen(true);
  }

  function navigateCalendar(direction: number) {
    setCalendarDate((current) => {
      if (calendarMode === 'day') return addDays(current, direction);
      if (calendarMode === 'week') return addDays(current, direction * 7);
      return new Date(current.getFullYear(), current.getMonth() + direction, 1);
    });
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-100 flex items-center justify-center">
        <p className="font-display font-bold text-ocean-dark">Carregando painel...</p>
      </main>
    );
  }

  const dateLabel = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date());

  return (
    <main className="min-h-screen bg-slate-100 text-ocean-dark">
      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-ocean-deep text-white transition-all lg:translate-x-0 ${sidebarCollapsed ? 'lg:w-20' : 'w-72'} ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="h-full flex flex-col p-5">
          <div className="flex items-center gap-3 px-2">
            <div className="h-11 w-11 rounded-xl bg-white text-ocean-water flex items-center justify-center font-display font-bold">
              CA
            </div>
            <div className={sidebarCollapsed ? 'lg:hidden' : ''}>
              <p className="font-display font-bold">Espaço Corpo Ativo</p>
              <p className="text-xs text-white/60">Painel de Gestão</p>
            </div>
          </div>
          <nav className="mt-8 flex-1 space-y-1 overflow-y-auto">
            {menuItems.map((item, index) => (
              <button
                key={`${item.label}-${index}`}
                type="button"
                onClick={() => {
                  setSection(item.id);
                  setUnavailableName(item.unavailable ? item.label : '');
                  setSidebarOpen(false);
                  setError('');
                }}
                className={`w-full rounded-xl px-4 py-3 text-left text-sm font-bold transition-colors ${
                  section === item.id && item.label === 'Visão Geral'
                    ? 'bg-white/15'
                    : 'hover:bg-white/10'
                }`}
              >
                <span className={sidebarCollapsed ? 'lg:hidden' : ''}>{item.label}</span>
                {item.unavailable && (
                  <span className="ml-2 text-[10px] text-white/45">indisponível</span>
                )}
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setSidebarCollapsed((current) => !current)}
            className="hidden rounded-xl border border-white/15 px-4 py-2 text-xs font-bold hover:bg-white/10 lg:block"
          >
            {sidebarCollapsed ? 'Expandir' : 'Recolher'}
          </button>
          <button
            type="button"
            onClick={() => void logout()}
            className="rounded-xl border border-white/15 px-4 py-3 text-sm font-bold hover:bg-white/10"
          >
            <span className={sidebarCollapsed ? 'lg:hidden' : ''}>Sair</span>
          </button>
        </div>
      </aside>

      <div className={sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-72'}>
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur lg:px-8">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="rounded-xl border border-slate-200 px-3 py-2 font-bold lg:hidden"
          >
            Menu
          </button>
          <div className="hidden sm:block">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {dateLabel}
            </p>
            <p className="text-sm font-bold text-ocean-dark">
              {user?.name ?? 'Administrador'}
            </p>
          </div>
          <div className="rounded-xl bg-ocean-water/10 px-4 py-2 text-sm font-bold text-ocean-water">
            Espaço Corpo Ativo
          </div>
        </header>

        <div className="p-4 sm:p-6 lg:p-8">
          {error && (
            <div role="alert" className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
              {error}
            </div>
          )}

          {section === 'overview' && overview && (
            <div className="space-y-8">
              <div>
                <h1 className="font-display text-3xl font-bold">Visão Geral</h1>
                <p className="mt-1 text-slate-500">Acompanhe os resultados do negócio.</p>
              </div>

              <section>
                <h2 className="font-display text-xl font-bold">Alunos</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  <MetricCard label="Total de alunos" value={overview.students.total} />
                  <MetricCard label="Novas matrículas" value={overview.students.newMonth} detail="Mês atual" tone="green" />
                  <MetricCard label="Natação infantil" value={overview.students.swimming} tone="orange" />
                  <MetricCard label="Hidroginástica" value={overview.students.hydro} tone="green" />
                  <MetricCard label="Alunos ativos" value="Indisponível" detail="Sem situação ativa cadastrada" tone="red" />
                  <MetricCard label="Alunos inativos" value="Indisponível" detail="Sem situação inativa cadastrada" tone="red" />
                </div>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold">Desempenho financeiro</h2>
                <div className="mt-4">
                  <EmptyState message="Dados financeiros indisponíveis. Nenhuma informação financeira foi cadastrada." />
                </div>
              </section>

              <section>
                <h2 className="font-display text-xl font-bold">Operação</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <MetricCard label="Turmas ativas" value={overview.operations.activeClasses} />
                  <MetricCard label="Aulas hoje" value={overview.operations.lessonsToday} tone="green" />
                  <MetricCard label="Vagas disponíveis" value={overview.operations.availableSeats} tone="orange" />
                  <MetricCard label="Ocupação" value={overview.operations.occupancyRate === null ? 'Indisponível' : `${overview.operations.occupancyRate}%`} tone="blue" />
                </div>
              </section>

              <section className="rounded-2xl bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl font-bold">Evolução das matrículas</h2>
                    <p className="text-sm text-slate-500">Dados reais registrados no sistema.</p>
                  </div>
                  <select
                    value={period}
                    onChange={(event) => setPeriod(event.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold"
                  >
                    <option value="today">Hoje</option>
                    <option value="7">Últimos 7 dias</option>
                    <option value="30">Últimos 30 dias</option>
                    <option value="month">Mês atual</option>
                    <option value="year">Ano atual</option>
                    <option value="custom">Período personalizado</option>
                  </select>
                </div>
                {period === 'custom' && (
                  <div className="mt-3 flex gap-3">
                    <input type="date" value={periodStart} onChange={(event) => setPeriodStart(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-2" />
                    <input type="date" value={periodEnd} onChange={(event) => setPeriodEnd(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-2" />
                  </div>
                )}
                {filteredMonthly.length > 0 ? (
                  <div className="mt-6 flex h-48 items-end gap-3">
                    {filteredMonthly.map((item) => (
                      <div key={item.month} className="flex flex-1 flex-col items-center">
                        <div
                          title={`${item.count} matrículas`}
                          className="w-full max-w-16 rounded-t-lg bg-ocean-water"
                          style={{ height: `${Math.max(8, item.count * 20)}px` }}
                        />
                        <span className="mt-2 text-xs font-bold text-slate-500">{formatMonth(item.month)}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-6"><EmptyState message="Nenhuma matrícula no período selecionado." /></div>
                )}
              </section>

              <section className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <h2 className="font-display text-xl font-bold">Alunos por modalidade</h2>
                  <div className="mt-5 space-y-3">
                    <div>
                      <div className="flex justify-between text-sm font-bold"><span>Natação infantil</span><span>{overview.charts.modalityDistribution.swimming}</span></div>
                      <div className="mt-2 h-3 rounded-full bg-slate-100"><div className="h-full rounded-full bg-ocean-water" style={{ width: `${overview.students.total ? (overview.charts.modalityDistribution.swimming / overview.students.total) * 100 : 0}%` }} /></div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm font-bold"><span>Hidroginástica</span><span>{overview.charts.modalityDistribution.hydro}</span></div>
                      <div className="mt-2 h-3 rounded-full bg-slate-100"><div className="h-full rounded-full bg-brand-green" style={{ width: `${overview.students.total ? (overview.charts.modalityDistribution.hydro / overview.students.total) * 100 : 0}%` }} /></div>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <h2 className="font-display text-xl font-bold">Ocupação das turmas</h2>
                  {overview.charts.classOccupancy.length ? (
                    <div className="mt-5 space-y-3">
                      {overview.charts.classOccupancy.map((item) => (
                        <div key={item.name}>
                          <div className="flex justify-between text-sm font-bold"><span>{item.name}</span><span>{item.enrolled}/{item.capacity}</span></div>
                          <div className="mt-2 h-3 rounded-full bg-slate-100"><div className="h-full rounded-full bg-brand-orange" style={{ width: `${(item.enrolled / item.capacity) * 100}%` }} /></div>
                        </div>
                      ))}
                    </div>
                  ) : <div className="mt-5"><EmptyState message="Nenhuma turma ativa." /></div>}
                </div>
              </section>
            </div>
          )}

          {section === 'enrollments' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-3xl font-bold">Alunos & Matrículas</h1>
                  <p className="mt-1 text-slate-500">Solicitações recebidas pelo formulário institucional.</p>
                </div>
                <button
                  type="button"
                  data-enrollment-modal
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-orange to-brand-orangeLight hover:from-brand-orangeLight hover:to-brand-orange text-white font-display font-semibold text-sm px-5 py-2.5 rounded-full shadow-orange-glow hover:-translate-y-0.5 transition-all duration-300"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  MATRÍCULA
                </button>
              </div>
              <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm">
                <table className="w-full min-w-[900px] text-left text-sm">
                  <thead className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
                    <tr><th className="p-4">Aluno</th><th>Idade</th><th>Modalidade</th><th>Responsável</th><th>Solicitação</th><th>Turma</th><th>Situação</th></tr>
                  </thead>
                  <tbody>
                    {enrollments.map((item) => (
                      <tr key={item.idempotencyKey} className="border-b border-slate-100">
                        <td className="p-4 font-bold">{item.studentName}</td>
                        <td>{item.age}</td>
                        <td>{item.modality}</td>
                        <td>{item.guardianName ?? '—'}</td>
                        <td>{formatDate(item.requestedAt.slice(0, 10))}</td>
                        <td>
                          <select
                            value={item.classId ?? ''}
                            onChange={(event) => updateEnrollment(item.idempotencyKey, item.status, event.target.value ? Number(event.target.value) : null)}
                            className="rounded-lg border border-slate-200 px-2 py-1"
                          >
                            <option value="">Sem turma</option>
                            {classes.map((itemClass) => <option key={itemClass.id} value={itemClass.id}>{itemClass.name}</option>)}
                          </select>
                        </td>
                        <td>
                          <select
                            value={item.status}
                            onChange={(event) => updateEnrollment(item.idempotencyKey, event.target.value as EnrollmentStatus, item.classId)}
                            className="rounded-lg border border-slate-200 px-2 py-1"
                          >
                            <option>Pendente</option><option>Em análise</option><option>Confirmada</option><option>Cancelada</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {!enrollments.length && <div className="p-5"><EmptyState message="Nenhuma matrícula recebida." /></div>}
              </div>
              <EnrollmentModal />
            </div>
          )}

          {section === 'classes' && (
            <div>
              <div className="flex items-center justify-between">
                <div><h1 className="font-display text-3xl font-bold">Turmas</h1><p className="mt-1 text-slate-500">Organização das turmas de natação e hidroginástica.</p></div>
                <button type="button" onClick={() => { setEditingClassId(null); setClassForm(emptyClassForm); setWeekdaysConfirmed(false); setClassFormOpen(true); }} className="rounded-full bg-brand-orange px-5 py-3 font-bold text-white">Nova turma</button>
              </div>
              {classFormOpen && (
                <form onSubmit={submitClass} className="mt-6 grid gap-4 rounded-2xl bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
                  <input required placeholder="Nome da turma" value={classForm.name} onChange={(event) => setClassForm({ ...classForm, name: event.target.value })} className="rounded-xl border border-slate-200 px-3 py-2" />
                  <select value={classForm.modality} onChange={(event) => setClassForm({ ...classForm, modality: event.target.value })} className="rounded-xl border border-slate-200 px-3 py-2"><option>Natação</option><option>Hidroginástica</option></select>
                  <input required placeholder="Faixa etária" value={classForm.ageRange} onChange={(event) => setClassForm({ ...classForm, ageRange: event.target.value })} className="rounded-xl border border-slate-200 px-3 py-2" />
                  <input required placeholder="Professor" value={classForm.teacher} onChange={(event) => setClassForm({ ...classForm, teacher: event.target.value })} className="rounded-xl border border-slate-200 px-3 py-2" />
                  <div className="grid gap-1">
                    <label htmlFor="class-weekdays" className="text-xs font-bold text-slate-500">
                      Dias da semana
                    </label>
                    <select
                      id="class-weekdays"
                      required
                      multiple
                      size={1}
                      value={classForm.weekdays ? classForm.weekdays.split(', ') : []}
                      onChange={(event) => {
                        const selected = Array.from(
                          event.currentTarget.selectedOptions,
                          (option) => option.value
                        );
                        setClassForm({
                          ...classForm,
                          weekdays: selected.slice(0, 2).join(', ')
                        });
                        setWeekdaysConfirmed(false);
                      }}
                      className="rounded-xl border border-slate-200 px-3 py-2"
                    >
                      {weekdays.map((weekday) => (
                        <option key={weekday} value={weekday}>{weekday}</option>
                      ))}
                    </select>
                  </div>
                  {classForm.weekdays && (
                    <button
                      type="button"
                      disabled={weekdaysConfirmed}
                      onClick={() => setWeekdaysConfirmed(true)}
                      className="rounded-xl border border-slate-200 px-3 py-2 font-bold"
                    >
                      {weekdaysConfirmed ? 'Confirmado' : 'Confirmar'}
                    </button>
                  )}
                  <input required type="time" value={classForm.startTime} onChange={(event) => setClassForm({ ...classForm, startTime: event.target.value })} className="rounded-xl border border-slate-200 px-3 py-2" />
                  <input required type="time" value={classForm.endTime} onChange={(event) => setClassForm({ ...classForm, endTime: event.target.value })} className="rounded-xl border border-slate-200 px-3 py-2" />
                  <input required type="number" min="1" value={classForm.capacity} onChange={(event) => setClassForm({ ...classForm, capacity: Number(event.target.value) })} className="rounded-xl border border-slate-200 px-3 py-2" />
                  <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={classForm.active} onChange={(event) => setClassForm({ ...classForm, active: event.target.checked })} /> Turma ativa</label>
                  <button type="submit" className="rounded-xl bg-ocean-water px-4 py-2 font-bold text-white">Salvar</button>
                  <button type="button" onClick={() => { setClassFormOpen(false); setWeekdaysConfirmed(false); }} className="rounded-xl border border-slate-200 px-4 py-2 font-bold">Cancelar</button>
                </form>
              )}
              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {classes.map((item) => (
                  <article key={item.id} className="rounded-2xl bg-white p-5 shadow-sm">
                    <div className="flex justify-between"><h2 className="font-display text-xl font-bold">{item.name}</h2><span className={`text-xs font-bold ${item.active ? 'text-emerald-600' : 'text-red-600'}`}>{item.active ? 'Ativa' : 'Inativa'}</span></div>
                    <p className="mt-2 text-sm text-slate-500">{item.modality} · {item.ageRange}</p>
                    <p className="mt-1 text-sm font-bold">{item.teacher}</p>
                    <p className="mt-1 text-sm text-slate-500">{item.weekdays} · {item.startTime}–{item.endTime}</p>
                    <p className="mt-4 text-sm font-bold">{item.enrolled}/{item.capacity} alunos · {item.capacity - item.enrolled} vagas</p>
                    <div className="mt-4 flex gap-2">
                      <button type="button" onClick={() => editClass(item)} className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold">Editar</button>
                      <button
                        type="button"
                        onClick={() => {
                          setIncludeStudentClassId(item.id);
                          setIncludeStudentKey('');
                          setStudentAction('include');
                        }}
                        className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold"
                      >
                        Incluir aluno
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIncludeStudentClassId(item.id);
                          setIncludeStudentKey('');
                          setStudentAction('remove');
                        }}
                        className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold"
                      >
                        Excluir aluno
                      </button>
                    </div>
                    {includeStudentClassId === item.id && (
                      <div className="mt-3 flex gap-2">
                        <select
                          value={includeStudentKey}
                          onChange={(event) => setIncludeStudentKey(event.target.value)}
                          className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm"
                        >
                          <option value="">Selecione um aluno</option>
                          {enrollments
                            .filter((enrollment) =>
                              studentAction === 'include'
                                ? enrollment.classId !== item.id
                                : enrollment.classId === item.id
                            )
                            .map((enrollment) => (
                              <option
                                key={enrollment.idempotencyKey}
                                value={enrollment.idempotencyKey}
                              >
                                {enrollment.studentName}
                              </option>
                            ))}
                        </select>
                        <button
                          type="button"
                          disabled={!includeStudentKey}
                          onClick={() => {
                            void updateEnrollment(
                              includeStudentKey,
                              studentAction === 'include'
                                ? 'Confirmada'
                                : 'Pendente',
                              studentAction === 'include' ? item.id : null
                            ).finally(() => {
                              setIncludeStudentClassId(null);
                              setIncludeStudentKey('');
                            });
                          }}
                          className="rounded-xl bg-ocean-water px-3 py-2 text-sm font-bold text-white disabled:opacity-50"
                        >
                          Confirmar
                        </button>
                      </div>
                    )}
                  </article>
                ))}
              </div>
              {!classes.length && <div className="mt-6"><EmptyState message="Nenhuma turma cadastrada." /></div>}
            </div>
          )}

          {section === 'calendar' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div><h1 className="font-display text-3xl font-bold">Calendário de aulas</h1><p className="mt-1 text-slate-500">Organize horários, professores e turmas.</p></div>
                <button type="button" onClick={() => openNewLesson(toIso(calendarDate))} className="rounded-full bg-brand-orange px-5 py-3 font-bold text-white">Nova aula</button>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {(['day', 'week', 'month', 'agenda'] as CalendarMode[]).map((mode) => (
                  <button key={mode} type="button" onClick={() => setCalendarMode(mode)} className={`rounded-xl px-4 py-2 text-sm font-bold ${calendarMode === mode ? 'bg-ocean-water text-white' : 'bg-white'}`}>
                    {mode === 'day' ? 'Diário' : mode === 'week' ? 'Semanal' : mode === 'month' ? 'Mensal' : 'Agenda'}
                  </button>
                ))}
                <button type="button" onClick={() => setCalendarDate(new Date())} className="rounded-xl bg-white px-4 py-2 text-sm font-bold">Hoje</button>
                <button type="button" onClick={() => navigateCalendar(-1)} className="rounded-xl bg-white px-4 py-2 font-bold">←</button>
                <button type="button" onClick={() => navigateCalendar(1)} className="rounded-xl bg-white px-4 py-2 font-bold">→</button>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <select value={filters.modality} onChange={(event) => setFilters({ ...filters, modality: event.target.value })} className="rounded-xl border border-slate-200 bg-white px-3 py-2"><option value="">Todas modalidades</option><option>Natação</option><option>Hidroginástica</option></select>
                <select value={filters.classId} onChange={(event) => setFilters({ ...filters, classId: event.target.value })} className="rounded-xl border border-slate-200 bg-white px-3 py-2"><option value="">Todas turmas</option>{classes.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
                <input placeholder="Filtrar professor" value={filters.teacher} onChange={(event) => setFilters({ ...filters, teacher: event.target.value })} className="rounded-xl border border-slate-200 bg-white px-3 py-2" />
              </div>

              {lessonFormOpen && (
                <form onSubmit={submitLesson} className="mt-6 grid gap-4 rounded-2xl bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
                  <input required placeholder="Título da aula" value={lessonForm.title} onChange={(event) => setLessonForm({ ...lessonForm, title: event.target.value })} className="rounded-xl border border-slate-200 px-3 py-2" />
                  <select value={lessonForm.modality} onChange={(event) => setLessonForm({ ...lessonForm, modality: event.target.value })} className="rounded-xl border border-slate-200 px-3 py-2"><option>Natação</option><option>Hidroginástica</option></select>
                  <select value={lessonForm.classId} onChange={(event) => setLessonForm({ ...lessonForm, classId: event.target.value })} className="rounded-xl border border-slate-200 px-3 py-2"><option value="">Sem turma</option>{classes.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
                  <input required placeholder="Professor" value={lessonForm.teacher} onChange={(event) => setLessonForm({ ...lessonForm, teacher: event.target.value })} className="rounded-xl border border-slate-200 px-3 py-2" />
                  <input required type="date" value={lessonForm.date} onChange={(event) => setLessonForm({ ...lessonForm, date: event.target.value })} className="rounded-xl border border-slate-200 px-3 py-2" />
                  <input required type="time" value={lessonForm.startTime} onChange={(event) => setLessonForm({ ...lessonForm, startTime: event.target.value })} className="rounded-xl border border-slate-200 px-3 py-2" />
                  <input required type="time" value={lessonForm.endTime} onChange={(event) => setLessonForm({ ...lessonForm, endTime: event.target.value })} className="rounded-xl border border-slate-200 px-3 py-2" />
                  <input required type="number" min="1" value={lessonForm.capacity} onChange={(event) => setLessonForm({ ...lessonForm, capacity: Number(event.target.value) })} className="rounded-xl border border-slate-200 px-3 py-2" />
                  <textarea placeholder="Observações" value={lessonForm.observations} onChange={(event) => setLessonForm({ ...lessonForm, observations: event.target.value })} className="rounded-xl border border-slate-200 px-3 py-2 sm:col-span-2" />
                  {!editingLessonId && <input type="number" min="1" max="52" value={lessonForm.recurringWeeks} onChange={(event) => setLessonForm({ ...lessonForm, recurringWeeks: Number(event.target.value) })} className="rounded-xl border border-slate-200 px-3 py-2" />}
                  <button type="submit" className="rounded-xl bg-ocean-water px-4 py-2 font-bold text-white">Salvar aula</button>
                  <button type="button" onClick={() => setLessonFormOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 font-bold">Cancelar</button>
                </form>
              )}

              <div className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
                <h2 className="font-display text-xl font-bold">{calendarMode === 'agenda' ? 'Agenda' : formatDate(toIso(calendarDate))}</h2>
                {calendarMode === 'month' ? (
                  <div className="mt-5 grid grid-cols-7 gap-2">
                    {Array.from({ length: 35 }, (_, index) => {
                      const date = new Date(calendarDate.getFullYear(), calendarDate.getMonth(), 1);
                      date.setDate(date.getDate() - ((date.getDay() + 6) % 7) + index);
                      const dateString = toIso(date);
                      const dayLessons = filteredLessons.filter((lesson) => lesson.date === dateString);
                      return (
                        <button key={dateString} type="button" onClick={() => openNewLesson(dateString)} className="min-h-24 rounded-xl border border-slate-100 p-2 text-left hover:border-ocean-water">
                          <span className="text-xs font-bold">{date.getDate()}</span>
                          {dayLessons.slice(0, 2).map((lesson) => <span key={lesson.id} className="mt-1 block rounded bg-ocean-water/10 px-1 py-0.5 text-[10px] font-bold">{lesson.startTime} {lesson.title}</span>)}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-5 space-y-3">
                    {filteredLessons.map((lesson) => (
                      <article key={lesson.id} className={`rounded-xl border p-4 ${lesson.status === 'Cancelada' ? 'border-red-100 bg-red-50' : 'border-slate-100'}`}>
                        <div className="flex flex-wrap justify-between gap-3">
                          <div><p className="font-display font-bold">{lesson.title}</p><p className="text-sm text-slate-500">{formatDate(lesson.date)} · {lesson.startTime}–{lesson.endTime} · {lesson.teacher}</p><p className="text-xs font-bold text-ocean-water">{lesson.modality} · {lesson.status}</p></div>
                          <div className="flex gap-2"><button type="button" onClick={() => editLesson(lesson)} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold">Editar</button>{lesson.status !== 'Cancelada' && <button type="button" onClick={() => void cancelLesson(lesson.id)} className="rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-700">Cancelar</button>}</div>
                        </div>
                      </article>
                    ))}
                    {!filteredLessons.length && <EmptyState message="Nenhuma aula no período selecionado." />}
                  </div>
                )}
              </div>
            </div>
          )}

          {section === 'unavailable' && (
            <div>
              <h1 className="font-display text-3xl font-bold">{unavailableName || 'Funcionalidade'} indisponível</h1>
              <div className="mt-6"><EmptyState message="Este módulo ainda não possui dados ou implementação disponível." /></div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
