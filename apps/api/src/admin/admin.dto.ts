import {
  IsBoolean,
  IsDateString,
  IsEmail,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Matches,
  Min,
  MinLength
} from 'class-validator';

const modalities = ['Natação', 'Hidroginástica'];
const enrollmentStatuses = [
  'Pendente',
  'Em análise',
  'Confirmada',
  'Cancelada'
];

export class LoginDto {
  @IsEmail()
  @MaxLength(160)
  email!: string;

  @IsString()
  @MinLength(8)
  @MaxLength(128)
  password!: string;
}

export class ClassDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  name!: string;

  @IsIn(modalities)
  modality!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  ageRange!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  teacher!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  weekdays!: string;

  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
  startTime!: string;

  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
  endTime!: string;

  @IsInt()
  @Min(1)
  @Max(200)
  capacity!: number;

  @IsBoolean()
  active!: boolean;
}

export class EnrollmentStatusDto {
  @IsIn(enrollmentStatuses)
  status!: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  classId?: number;
}

export class LessonDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  title!: string;

  @IsIn(modalities)
  modality!: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  classId?: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  teacher!: string;

  @IsDateString({ strict: true })
  date!: string;

  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
  startTime!: string;

  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
  endTime!: string;

  @IsInt()
  @Min(1)
  @Max(200)
  capacity!: number;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  observations?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(52)
  recurringWeeks?: number;
}
