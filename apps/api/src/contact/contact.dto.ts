import type {
  BookingRequest,
  ContactRequest,
  Modality
} from '@espaco/contracts';
import { IsIn, IsNotEmpty, IsString, Matches } from 'class-validator';

const modalities: Modality[] = ['Natação Infantil', 'Hidroginástica'];
const periods: Array<'Manhã' | 'Tarde'> = ['Manhã', 'Tarde'];

export class ContactDto implements ContactRequest {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @Matches(/^[0-9()+ -]{8,20}$/)
  phone!: string;

  @IsIn(modalities)
  modality!: Modality;
}

export class BookingDto implements BookingRequest {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @Matches(/^[0-9()+ -]{8,20}$/)
  phone!: string;

  @IsIn(modalities)
  modality!: Modality;

  @IsIn(periods)
  period!: 'Manhã' | 'Tarde';
}
