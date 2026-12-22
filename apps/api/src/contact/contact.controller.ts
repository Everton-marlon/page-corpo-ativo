import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { BookingDto, ContactDto } from './contact.dto.js';
import { ContactService } from './contact.service.js';

@ApiTags('Contato')
@Controller()
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post('contact')
  submitContact(@Body() input: ContactDto) {
    return this.contactService.submitContact(input);
  }

  @Post('booking')
  submitBooking(@Body() input: BookingDto) {
    return this.contactService.submitBooking(input);
  }
}
