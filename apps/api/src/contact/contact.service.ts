import type {
  ApiResponse,
  BookingRequest,
  ContactRequest
} from '@espaco/contracts';
import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  submitContact(input: ContactRequest): ApiResponse {
    this.logger.log(`Contato recebido: ${input.name} (${input.modality})`);
    return {
      success: true,
      message: 'Obrigado! Recebemos seu contato e em breve retornaremos.'
    };
  }

  submitBooking(input: BookingRequest): ApiResponse {
    this.logger.log(
      `Agendamento recebido: ${input.name} (${input.modality}, ${input.period})`
    );
    return {
      success: true,
      message:
        `Obrigado, ${input.name}! Recebemos sua solicitação de aula experimental de ` +
        `${input.modality} no período da ${input.period}. Nossa equipe entrará em ` +
        'contato pelo WhatsApp em breve.'
    };
  }
}
