export type Modality = 'Natação Infantil' | 'Hidroginástica';

export interface ContactRequest {
  name: string;
  phone: string;
  modality: Modality;
}

export interface BookingRequest {
  name: string;
  phone: string;
  modality: Modality;
  period: 'Manhã' | 'Tarde';
}

export interface ApiResponse {
  success: true;
  message: string;
}

export type EnrollmentModality = 'Natação' | 'Hidroginástica';
export type ExperienceLevel =
  | 'Iniciante'
  | 'Básico'
  | 'Intermediário'
  | 'Avançado';
export type EnrollmentShift = 'Manhã' | 'Tarde' | 'Noite';
export type GuardianRelationship =
  | 'Pai'
  | 'Mãe'
  | 'Avô'
  | 'Avó'
  | 'Tio'
  | 'Tia'
  | 'Tutor legal'
  | 'Outro';

export interface EnrollmentRequest {
  idempotencyKey: string;
  studentName: string;
  birthDate: string;
  modality: EnrollmentModality;
  experienceLevel: ExperienceLevel;
  shift: EnrollmentShift;
  guardian?: {
    name: string;
    cpf: string;
    phone: string;
    email: string;
    relationship: GuardianRelationship;
    otherRelationship?: string;
    authorization: true;
  };
  adultDetails?: {
    cpf: string;
    phone: string;
    email: string;
    address: string;
    emergencyContact: string;
  };
  aquaticExperience: boolean;
  healthCondition: boolean;
  healthConditionDetails?: string;
  physicalRestriction: boolean;
  physicalRestrictionDetails?: string;
  additionalInformation?: string;
  termsAccepted: true;
  privacyAccepted: true;
  sensitiveDataConsent: boolean;
}

export type EnrollmentStatus =
  | 'Pendente'
  | 'Em análise'
  | 'Confirmada'
  | 'Cancelada';

export interface AdminEnrollment {
  idempotencyKey: string;
  studentName: string;
  age: number;
  modality: EnrollmentModality;
  guardianName: string | null;
  requestedAt: string;
  classId: number | null;
  status: EnrollmentStatus;
}

export interface AdminClass {
  id: number;
  name: string;
  modality: EnrollmentModality;
  ageRange: string;
  teacher: string;
  weekdays: string;
  startTime: string;
  endTime: string;
  capacity: number;
  enrolled: number;
  active: boolean;
}

export interface AdminLesson {
  id: number;
  title: string;
  modality: EnrollmentModality;
  classId: number | null;
  teacher: string;
  date: string;
  startTime: string;
  endTime: string;
  capacity: number;
  observations: string;
  status: 'Agendada' | 'Cancelada';
}

export interface AdminOverview {
  students: {
    total: number;
    active: number | null;
    inactive: number | null;
    newMonth: number;
    swimming: number;
    hydro: number;
  };
  financial: {
    revenue: number | null;
    expenses: number | null;
    balance: number | null;
    received: number | null;
    pending: number | null;
    overdue: number | null;
    delinquencyRate: number | null;
  };
  operations: {
    activeClasses: number;
    lessonsToday: number;
    activeTeachers: number | null;
    availableSeats: number;
    occupancyRate: number | null;
  };
  charts: {
    monthlyEnrollments: Array<{ month: string; count: number }>;
    modalityDistribution: { swimming: number; hydro: number };
    paymentStatus: null;
    classOccupancy: Array<{ name: string; enrolled: number; capacity: number }>;
  };
}
