import type {
  EnrollmentModality,
  EnrollmentRequest,
  EnrollmentShift,
  ExperienceLevel,
  GuardianRelationship
} from '@espaco/contracts';
import { Type } from 'class-transformer';
import {
  Equals,
  IsBoolean,
  IsDateString,
  IsDefined,
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  ValidateIf,
  ValidateNested
} from 'class-validator';

const modalities: EnrollmentModality[] = ['Natação', 'Hidroginástica'];
const experienceLevels: ExperienceLevel[] = [
  'Iniciante',
  'Básico',
  'Intermediário',
  'Avançado'
];
const shifts: EnrollmentShift[] = ['Manhã', 'Tarde', 'Noite'];
const relationships: GuardianRelationship[] = [
  'Pai',
  'Mãe',
  'Avô',
  'Avó',
  'Tio',
  'Tia',
  'Tutor legal',
  'Outro'
];

function calculateAge(birthDate: string): number {
  const date = new Date(`${birthDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return -1;
  const today = new Date();
  let age = today.getUTCFullYear() - date.getUTCFullYear();
  const monthDifference = today.getUTCMonth() - date.getUTCMonth();
  if (
    monthDifference < 0 ||
    (monthDifference === 0 && today.getUTCDate() < date.getUTCDate())
  ) {
    age -= 1;
  }
  return age;
}

export class GuardianDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  name!: string;

  @IsString()
  @Matches(/^\d{11}$/)
  cpf!: string;

  @IsString()
  @Matches(/^[0-9()+ -]{8,20}$/)
  phone!: string;

  @IsEmail()
  @MaxLength(160)
  email!: string;

  @IsIn(relationships)
  relationship!: GuardianRelationship;

  @ValidateIf((guardian: GuardianDto) => guardian.relationship === 'Outro')
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  otherRelationship?: string;

  @Equals(true)
  authorization!: true;
}

export class AdultDetailsDto {
  @IsString()
  @Matches(/^\d{11}$/)
  cpf!: string;

  @IsString()
  @Matches(/^[0-9()+ -]{8,20}$/)
  phone!: string;

  @IsEmail()
  @MaxLength(160)
  email!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(240)
  address!: string;

  @IsString()
  @Matches(/^[0-9()+ -]{8,20}$/)
  emergencyContact!: string;
}

export class EnrollmentDto implements EnrollmentRequest {
  @IsString()
  @Matches(
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
  )
  idempotencyKey!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  studentName!: string;

  @IsDateString({ strict: true })
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  birthDate!: string;

  @IsIn(modalities)
  modality!: EnrollmentModality;

  @IsIn(experienceLevels)
  experienceLevel!: ExperienceLevel;

  @IsIn(shifts)
  shift!: EnrollmentShift;

  @ValidateIf(
    (dto: EnrollmentDto) =>
      calculateAge(dto.birthDate) >= 0 && calculateAge(dto.birthDate) < 18
  )
  @IsDefined()
  @ValidateNested()
  @Type(() => GuardianDto)
  guardian?: GuardianDto;

  @ValidateIf((dto: EnrollmentDto) => calculateAge(dto.birthDate) >= 18)
  @IsDefined()
  @ValidateNested()
  @Type(() => AdultDetailsDto)
  adultDetails?: AdultDetailsDto;

  @IsBoolean()
  aquaticExperience!: boolean;

  @IsBoolean()
  healthCondition!: boolean;

  @ValidateIf((dto: EnrollmentDto) => dto.healthCondition)
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  healthConditionDetails?: string;

  @IsBoolean()
  physicalRestriction!: boolean;

  @ValidateIf((dto: EnrollmentDto) => dto.physicalRestriction)
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  physicalRestrictionDetails?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  additionalInformation?: string;

  @Equals(true)
  termsAccepted!: true;

  @Equals(true)
  privacyAccepted!: true;

  @ValidateIf(
    (dto: EnrollmentDto) => dto.healthCondition || dto.physicalRestriction
  )
  @Equals(true)
  sensitiveDataConsent!: boolean;
}
