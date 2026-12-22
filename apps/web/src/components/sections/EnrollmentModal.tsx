'use client';

import type {
  EnrollmentModality,
  EnrollmentRequest,
  EnrollmentShift,
  ExperienceLevel,
  GuardianRelationship
} from '@espaco/contracts';
import { useEffect, useMemo, useState } from 'react';
import { postJson } from '@/lib/api';

type EnrollmentFormData = {
  studentName: string;
  birthDate: string;
  modality: EnrollmentModality | '';
  experienceLevel: ExperienceLevel | '';
  shift: EnrollmentShift | '';
  guardianName: string;
  guardianCpf: string;
  guardianPhone: string;
  guardianEmail: string;
  relationship: GuardianRelationship | '';
  otherRelationship: string;
  guardianAuthorization: boolean;
  adultCpf: string;
  adultPhone: string;
  adultEmail: string;
  adultAddress: string;
  emergencyContact: string;
  aquaticExperience: boolean | null;
  healthCondition: boolean | null;
  healthConditionDetails: string;
  physicalRestriction: boolean | null;
  physicalRestrictionDetails: string;
  additionalInformation: string;
  termsAccepted: boolean;
  privacyAccepted: boolean;
  sensitiveDataConsent: boolean;
};

const initialForm: EnrollmentFormData = {
  studentName: '',
  birthDate: '',
  modality: '',
  experienceLevel: '',
  shift: '',
  guardianName: '',
  guardianCpf: '',
  guardianPhone: '',
  guardianEmail: '',
  relationship: '',
  otherRelationship: '',
  guardianAuthorization: false,
  adultCpf: '',
  adultPhone: '',
  adultEmail: '',
  adultAddress: '',
  emergencyContact: '',
  aquaticExperience: null,
  healthCondition: null,
  healthConditionDetails: '',
  physicalRestriction: null,
  physicalRestrictionDetails: '',
  additionalInformation: '',
  termsAccepted: false,
  privacyAccepted: false,
  sensitiveDataConsent: false
};

const stepLabels = ['Aluno', 'Dados', 'Saúde', 'Revisão'];

function parseDate(value: string): Date | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!match) return null;
  const [, day, month, year] = match;
  const date = new Date(
    Date.UTC(Number(year), Number(month) - 1, Number(day))
  );
  if (
    date.getUTCDate() !== Number(day) ||
    date.getUTCMonth() !== Number(month) - 1 ||
    date.getUTCFullYear() !== Number(year)
  ) {
    return null;
  }
  return date;
}

function calculateAge(value: string): number | null {
  const birthDate = parseDate(value);
  if (!birthDate) return null;
  const today = new Date();
  let age = today.getUTCFullYear() - birthDate.getUTCFullYear();
  const monthDifference = today.getUTCMonth() - birthDate.getUTCMonth();
  if (
    monthDifference < 0 ||
    (monthDifference === 0 && today.getUTCDate() < birthDate.getUTCDate())
  ) {
    age -= 1;
  }
  return age >= 0 ? age : null;
}

function toIsoDate(value: string): string {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!match) return '';
  return `${match[3]}-${match[2]}-${match[1]}`;
}

function formatDate(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function formatCpf(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) {
    return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  }
  if (digits.length <= 9) {
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  }
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  }
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function isValidCpf(value: string): boolean {
  const cpf = value.replace(/\D/g, '');
  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
  let sum = 0;
  for (let index = 0; index < 9; index += 1) {
    sum += Number(cpf[index]) * (10 - index);
  }
  let check = (sum * 10) % 11;
  if (check === 10) check = 0;
  if (check !== Number(cpf[9])) return false;
  sum = 0;
  for (let index = 0; index < 10; index += 1) {
    sum += Number(cpf[index]) * (11 - index);
  }
  check = (sum * 10) % 11;
  if (check === 10) check = 0;
  return check === Number(cpf[10]);
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 11;
}

function cleanDigits(value: string): string {
  return value.replace(/\D/g, '');
}

function FieldError({ message }: { message: string }) {
  return (
    <p role="alert" className="mt-2 text-sm font-bold text-red-600">
      {message}
    </p>
  );
}

function RadioOption({
  name,
  value,
  label,
  checked,
  onChange
}: {
  name: string;
  value: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="cursor-pointer">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span className="block text-center px-4 py-2.5 rounded-xl border-2 border-slate-200 font-bold text-sm peer-checked:border-brand-orange peer-checked:bg-brand-orange/10 peer-checked:text-brand-orange transition-all">
        {label}
      </span>
    </label>
  );
}

export default function EnrollmentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<EnrollmentFormData>(initialForm);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [idempotencyKey, setIdempotencyKey] = useState('');

  const age = useMemo(() => calculateAge(form.birthDate), [form.birthDate]);
  const isMinor = age !== null && age < 18;
  const hasSensitiveData =
    form.healthCondition === true || form.physicalRestriction === true;

  useEffect(() => {
    const openButtons = document.querySelectorAll('[data-enrollment-modal]');
    const openModal = () => {
      setForm(initialForm);
      setStep(1);
      setError('');
      setSuccess('');
      setIsSubmitting(false);
      setIdempotencyKey(crypto.randomUUID());
      setIsOpen(true);
    };
    openButtons.forEach((button) => {
      button.addEventListener('click', openModal);
    });
    return () => {
      openButtons.forEach((button) => {
        button.removeEventListener('click', openModal);
      });
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const setField = <K extends keyof EnrollmentFormData>(
    field: K,
    value: EnrollmentFormData[K]
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
    setError('');
  };

  const validateStep = (): boolean => {
    if (step === 1) {
      if (!form.studentName.trim()) {
        setError('Informe o nome completo do aluno.');
        return false;
      }
      if (age === null) {
        setError('Informe uma data de nascimento válida.');
        return false;
      }
      if (!form.modality || !form.experienceLevel || !form.shift) {
        setError('Preencha modalidade, experiência e turno.');
        return false;
      }
    }

    if (step === 2 && isMinor) {
      if (
        !form.guardianName.trim() ||
        !isValidCpf(form.guardianCpf) ||
        !isValidPhone(form.guardianPhone) ||
        !isValidEmail(form.guardianEmail) ||
        !form.relationship ||
        !form.guardianAuthorization
      ) {
        setError('Preencha todos os dados do responsável legal.');
        return false;
      }
      if (form.relationship === 'Outro' && !form.otherRelationship.trim()) {
        setError('Informe o vínculo com o aluno.');
        return false;
      }
    }

    if (step === 2 && !isMinor) {
      if (
        !isValidCpf(form.adultCpf) ||
        !isValidPhone(form.adultPhone) ||
        !isValidEmail(form.adultEmail) ||
        !form.adultAddress.trim() ||
        !isValidPhone(form.emergencyContact)
      ) {
        setError('Preencha todos os dados complementares.');
        return false;
      }
    }

    if (step === 3) {
      if (
        form.aquaticExperience === null ||
        form.healthCondition === null ||
        form.physicalRestriction === null
      ) {
        setError('Responda às perguntas sobre saúde e experiência.');
        return false;
      }
      if (
        form.healthCondition &&
        !form.healthConditionDetails.trim()
      ) {
        setError('Informe a condição de saúde que necessita de atenção.');
        return false;
      }
      if (
        form.physicalRestriction &&
        !form.physicalRestrictionDetails.trim()
      ) {
        setError('Informe a restrição médica ou física.');
        return false;
      }
    }

    if (
      step === 4 &&
      (!form.termsAccepted ||
        !form.privacyAccepted ||
        (hasSensitiveData && !form.sensitiveDataConsent))
    ) {
      setError('Aceite os termos e consentimentos obrigatórios.');
      return false;
    }

    setError('');
    return true;
  };

  const nextStep = () => {
    if (validateStep()) setStep((current) => Math.min(4, current + 1));
  };

  const submitEnrollment = async () => {
    if (!validateStep() || isSubmitting) return;
    setIsSubmitting(true);
    setError('');

    const request: EnrollmentRequest = {
      idempotencyKey,
      studentName: form.studentName.trim(),
      birthDate: toIsoDate(form.birthDate),
      modality: form.modality as EnrollmentModality,
      experienceLevel: form.experienceLevel as ExperienceLevel,
      shift: form.shift as EnrollmentShift,
      aquaticExperience: form.aquaticExperience === true,
      healthCondition: form.healthCondition === true,
      healthConditionDetails: form.healthConditionDetails.trim() || undefined,
      physicalRestriction: form.physicalRestriction === true,
      physicalRestrictionDetails:
        form.physicalRestrictionDetails.trim() || undefined,
      additionalInformation: form.additionalInformation.trim() || undefined,
      termsAccepted: true,
      privacyAccepted: true,
      sensitiveDataConsent: form.sensitiveDataConsent
    };

    if (isMinor) {
      request.guardian = {
        name: form.guardianName.trim(),
        cpf: cleanDigits(form.guardianCpf),
        phone: cleanDigits(form.guardianPhone),
        email: form.guardianEmail.trim(),
        relationship: form.relationship as GuardianRelationship,
        otherRelationship:
          form.relationship === 'Outro'
            ? form.otherRelationship.trim()
            : undefined,
        authorization: true
      };
    } else {
      request.adultDetails = {
        cpf: cleanDigits(form.adultCpf),
        phone: cleanDigits(form.adultPhone),
        email: form.adultEmail.trim(),
        address: form.adultAddress.trim(),
        emergencyContact: cleanDigits(form.emergencyContact)
      };
    }

    try {
      const response = await postJson('enrollment', request);
      setSuccess(response.message);
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : 'Não foi possível enviar a matrícula.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enrollment-title"
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-ocean-deep/75 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setIsOpen(false);
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-white text-ocean-dark rounded-[2rem] p-6 sm:p-8 shadow-2xl">
        <button
          type="button"
          aria-label="Fechar formulário de matrícula"
          onClick={() => setIsOpen(false)}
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

        {success ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto rounded-full bg-brand-green/15 text-brand-green flex items-center justify-center mb-5">
              <svg
                className="w-9 h-9"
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
            </div>
            <h3
              id="enrollment-title"
              className="font-display font-bold text-2xl text-ocean-dark"
            >
              Matrícula enviada
            </h3>
            <p className="mt-3 text-slate-600 font-semibold leading-relaxed">
              {success}
            </p>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="mt-6 w-full bg-ocean-dark hover:bg-ocean-mid text-white font-display font-semibold py-3 rounded-full transition-colors"
            >
              Voltar para a página
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 text-ocean-water flex items-center justify-center shrink-0">
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 19c2-2 4-2 6 0s4 2 6 0 4-2 6 0"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 13l4-5 3 3 3-4"
                  />
                </svg>
              </div>
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-brand-orange/15 text-brand-orange font-display font-semibold text-xs mb-1">
                  Matrícula
                </span>
                <h3
                  id="enrollment-title"
                  className="font-display font-bold text-2xl text-ocean-dark"
                >
                  Faça sua matrícula
                </h3>
              </div>
            </div>

            <div className="mt-5">
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand-orange to-brand-orangeLight transition-all duration-300"
                  style={{ width: `${(step / 4) * 100}%` }}
                />
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2 text-center">
                {stepLabels.map((label, index) => (
                  <span
                    key={label}
                    className={`text-xs font-bold ${
                      step >= index + 1
                        ? 'text-brand-orange'
                        : 'text-slate-400'
                    }`}
                  >
                    {index + 1}. {label}
                  </span>
                ))}
              </div>
            </div>

            {step === 1 && (
              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Nome completo do aluno
                  </label>
                  <input
                    value={form.studentName}
                    onChange={(event) =>
                      setField('studentName', event.target.value)
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Data de nascimento
                  </label>
                  <input
                    value={form.birthDate}
                    onChange={(event) =>
                      setField('birthDate', formatDate(event.target.value))
                    }
                    placeholder="DD/MM/AAAA"
                    inputMode="numeric"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
                  />
                  {age !== null && (
                    <p className="mt-2 text-sm font-bold text-ocean-water">
                      Idade calculada: {age} anos
                    </p>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Modalidade
                    </label>
                    <select
                      value={form.modality}
                      onChange={(event) =>
                        setField(
                          'modality',
                          event.target.value as EnrollmentModality | ''
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold bg-white"
                    >
                      <option value="">Selecione</option>
                      <option value="Natação">Natação</option>
                      <option value="Hidroginástica">Hidroginástica</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Experiência
                    </label>
                    <select
                      value={form.experienceLevel}
                      onChange={(event) =>
                        setField(
                          'experienceLevel',
                          event.target.value as ExperienceLevel | ''
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold bg-white"
                    >
                      <option value="">Selecione</option>
                      <option value="Iniciante">Iniciante</option>
                      <option value="Básico">Básico</option>
                      <option value="Intermediário">Intermediário</option>
                      <option value="Avançado">Avançado</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Turno
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['Manhã', 'Tarde', 'Noite'] as EnrollmentShift[]).map(
                      (shift) => (
                        <RadioOption
                          key={shift}
                          name="shift"
                          value={shift}
                          label={shift}
                          checked={form.shift === shift}
                          onChange={() => setField('shift', shift)}
                        />
                      )
                    )}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && isMinor && (
              <div className="mt-6 space-y-4">
                <h4 className="font-display font-bold text-xl text-ocean-dark">
                  Dados do responsável legal
                </h4>
                <input
                  value={form.guardianName}
                  onChange={(event) =>
                    setField('guardianName', event.target.value)
                  }
                  placeholder="Nome completo do responsável"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    value={form.guardianCpf}
                    onChange={(event) =>
                      setField('guardianCpf', formatCpf(event.target.value))
                    }
                    placeholder="CPF"
                    inputMode="numeric"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
                  />
                  <input
                    value={form.guardianPhone}
                    onChange={(event) =>
                      setField(
                        'guardianPhone',
                        formatPhone(event.target.value)
                      )
                    }
                    placeholder="Telefone / WhatsApp"
                    inputMode="tel"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
                  />
                </div>
                <input
                  value={form.guardianEmail}
                  onChange={(event) =>
                    setField('guardianEmail', event.target.value)
                  }
                  placeholder="E-mail"
                  type="email"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
                />
                <select
                  value={form.relationship}
                  onChange={(event) =>
                    setField(
                      'relationship',
                      event.target.value as GuardianRelationship | ''
                    )
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold bg-white"
                >
                  <option value="">Parentesco ou vínculo</option>
                  {[
                    'Pai',
                    'Mãe',
                    'Avô',
                    'Avó',
                    'Tio',
                    'Tia',
                    'Tutor legal',
                    'Outro'
                  ].map((relationship) => (
                    <option key={relationship} value={relationship}>
                      {relationship}
                    </option>
                  ))}
                </select>
                {form.relationship === 'Outro' && (
                  <input
                    value={form.otherRelationship}
                    onChange={(event) =>
                      setField('otherRelationship', event.target.value)
                    }
                    placeholder="Especifique o vínculo"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
                  />
                )}
                <label className="flex items-start gap-3 text-sm font-semibold text-slate-600">
                  <input
                    type="checkbox"
                    checked={form.guardianAuthorization}
                    onChange={(event) =>
                      setField(
                        'guardianAuthorization',
                        event.target.checked
                      )
                    }
                    className="mt-1"
                  />
                  Confirmo que possuo autorização legal para realizar esta
                  matrícula.
                </label>
              </div>
            )}

            {step === 2 && !isMinor && (
              <div className="mt-6 space-y-4">
                <h4 className="font-display font-bold text-xl text-ocean-dark">
                  Dados complementares
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    value={form.adultCpf}
                    onChange={(event) =>
                      setField('adultCpf', formatCpf(event.target.value))
                    }
                    placeholder="CPF"
                    inputMode="numeric"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
                  />
                  <input
                    value={form.adultPhone}
                    onChange={(event) =>
                      setField('adultPhone', formatPhone(event.target.value))
                    }
                    placeholder="Telefone / WhatsApp"
                    inputMode="tel"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
                  />
                </div>
                <input
                  value={form.adultEmail}
                  onChange={(event) =>
                    setField('adultEmail', event.target.value)
                  }
                  placeholder="E-mail"
                  type="email"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
                />
                <input
                  value={form.adultAddress}
                  onChange={(event) =>
                    setField('adultAddress', event.target.value)
                  }
                  placeholder="Endereço"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
                />
                <input
                  value={form.emergencyContact}
                  onChange={(event) =>
                    setField(
                      'emergencyContact',
                      formatPhone(event.target.value)
                    )
                  }
                  placeholder="Contato de emergência"
                  inputMode="tel"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
                />
              </div>
            )}

            {step === 3 && (
              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-sm font-bold text-ocean-dark">
                    Possui experiência anterior com atividades aquáticas?
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    <RadioOption
                      name="aquaticExperience"
                      value="yes"
                      label="Sim"
                      checked={form.aquaticExperience === true}
                      onChange={() => setField('aquaticExperience', true)}
                    />
                    <RadioOption
                      name="aquaticExperience"
                      value="no"
                      label="Não"
                      checked={form.aquaticExperience === false}
                      onChange={() => setField('aquaticExperience', false)}
                    />
                  </div>
                </div>
                <div>
                  <p className="text-sm font-bold text-ocean-dark">
                    Possui condição de saúde que necessita de atenção especial?
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    <RadioOption
                      name="healthCondition"
                      value="yes"
                      label="Sim"
                      checked={form.healthCondition === true}
                      onChange={() => setField('healthCondition', true)}
                    />
                    <RadioOption
                      name="healthCondition"
                      value="no"
                      label="Não"
                      checked={form.healthCondition === false}
                      onChange={() => setField('healthCondition', false)}
                    />
                  </div>
                  {form.healthCondition && (
                    <textarea
                      value={form.healthConditionDetails}
                      onChange={(event) =>
                        setField(
                          'healthConditionDetails',
                          event.target.value
                        )
                      }
                      placeholder="Informe apenas o necessário para a segurança."
                      rows={3}
                      className="mt-3 w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
                    />
                  )}
                </div>
                <div>
                  <p className="text-sm font-bold text-ocean-dark">
                    Possui restrição médica ou física?
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    <RadioOption
                      name="physicalRestriction"
                      value="yes"
                      label="Sim"
                      checked={form.physicalRestriction === true}
                      onChange={() => setField('physicalRestriction', true)}
                    />
                    <RadioOption
                      name="physicalRestriction"
                      value="no"
                      label="Não"
                      checked={form.physicalRestriction === false}
                      onChange={() =>
                        setField('physicalRestriction', false)
                      }
                    />
                  </div>
                  {form.physicalRestriction && (
                    <textarea
                      value={form.physicalRestrictionDetails}
                      onChange={(event) =>
                        setField(
                          'physicalRestrictionDetails',
                          event.target.value
                        )
                      }
                      placeholder="Informe apenas o necessário para a segurança."
                      rows={3}
                      className="mt-3 w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
                    />
                  )}
                </div>
                <textarea
                  value={form.additionalInformation}
                  onChange={(event) =>
                    setField('additionalInformation', event.target.value)
                  }
                  placeholder="Informações adicionais relevantes"
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-ocean-water focus:ring-2 focus:ring-ocean-water/20 outline-none font-semibold"
                />
              </div>
            )}

            {step === 4 && (
              <div className="mt-6 space-y-5">
                <div className="rounded-2xl bg-slate-50 p-5">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display font-bold text-lg text-ocean-dark">
                      Dados do aluno
                    </h4>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-sm font-bold text-ocean-water hover:underline"
                    >
                      Editar
                    </button>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-slate-600">
                    {form.studentName} • {age} anos
                  </p>
                  <p className="text-sm font-semibold text-slate-600">
                    {form.modality} • {form.experienceLevel} • {form.shift}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-5">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display font-bold text-lg text-ocean-dark">
                      {isMinor ? 'Responsável legal' : 'Dados complementares'}
                    </h4>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="text-sm font-bold text-ocean-water hover:underline"
                    >
                      Editar
                    </button>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-slate-600">
                    {isMinor
                      ? `${form.guardianName} • ${form.relationship}`
                      : `${form.adultEmail} • ${form.adultPhone}`}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-5">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display font-bold text-lg text-ocean-dark">
                      Informações de saúde
                    </h4>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="text-sm font-bold text-ocean-water hover:underline"
                    >
                      Editar
                    </button>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-slate-600">
                    Experiência aquática:{' '}
                    {form.aquaticExperience ? 'Sim' : 'Não'}
                  </p>
                  <p className="text-sm font-semibold text-slate-600">
                    Condição de saúde: {form.healthCondition ? 'Sim' : 'Não'}
                  </p>
                  <p className="text-sm font-semibold text-slate-600">
                    Restrição física: {form.physicalRestriction ? 'Sim' : 'Não'}
                  </p>
                </div>

                <div className="space-y-3">
                  <label className="flex items-start gap-3 text-sm font-semibold text-slate-600">
                    <input
                      type="checkbox"
                      checked={form.termsAccepted}
                      onChange={(event) =>
                        setField('termsAccepted', event.target.checked)
                      }
                      className="mt-1"
                    />
                    Aceito os Termos de Uso.
                  </label>
                  <label className="flex items-start gap-3 text-sm font-semibold text-slate-600">
                    <input
                      type="checkbox"
                      checked={form.privacyAccepted}
                      onChange={(event) =>
                        setField('privacyAccepted', event.target.checked)
                      }
                      className="mt-1"
                    />
                    Declaro ciência da Política de Privacidade.
                  </label>
                  {hasSensitiveData && (
                    <label className="flex items-start gap-3 text-sm font-semibold text-slate-600">
                      <input
                        type="checkbox"
                        checked={form.sensitiveDataConsent}
                        onChange={(event) =>
                          setField(
                            'sensitiveDataConsent',
                            event.target.checked
                          )
                        }
                        className="mt-1"
                      />
                      Autorizo o tratamento específico dos dados sensíveis
                      informados para segurança das atividades aquáticas.
                    </label>
                  )}
                </div>
              </div>
            )}

            {error && <FieldError message={error} />}

            <div className="mt-7 flex items-center justify-between gap-3">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((current) => current - 1)}
                  className="px-5 py-3 rounded-full border-2 border-slate-200 text-ocean-dark font-display font-semibold"
                >
                  Voltar
                </button>
              ) : (
                <span />
              )}
              {step < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="ml-auto bg-gradient-to-r from-brand-orange to-brand-orangeLight hover:from-brand-orangeLight hover:to-brand-orange text-white font-display font-bold px-6 py-3 rounded-full shadow-orange-glow transition-all"
                >
                  Continuar
                </button>
              ) : (
                <button
                  type="button"
                  onClick={submitEnrollment}
                  disabled={isSubmitting}
                  className="ml-auto bg-gradient-to-r from-brand-orange to-brand-orangeLight hover:from-brand-orangeLight hover:to-brand-orange disabled:opacity-60 text-white font-display font-bold px-6 py-3 rounded-full shadow-orange-glow transition-all"
                >
                  {isSubmitting ? 'Enviando...' : 'Finalizar matrícula'}
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
