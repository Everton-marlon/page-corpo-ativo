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
