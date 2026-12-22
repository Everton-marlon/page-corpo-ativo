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
