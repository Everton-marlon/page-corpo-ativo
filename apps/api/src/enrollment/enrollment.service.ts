import type {
  ApiResponse,
  EnrollmentRequest
} from '@espaco/contracts';
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException
} from '@nestjs/common';
import { EnrollmentRepository } from './enrollment.repository.js';

function calculateAge(birthDate: string): number {
  const date = new Date(`${birthDate}T00:00:00Z`);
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

@Injectable()
export class EnrollmentService {
  private readonly repository = new EnrollmentRepository();

  submit(input: EnrollmentRequest): ApiResponse {
    const age = calculateAge(input.birthDate);
    if (age < 0) {
      throw new BadRequestException('Data de nascimento inválida.');
    }

    if (age < 18 && !input.guardian) {
      throw new BadRequestException(
        'Dados do responsável legal são obrigatórios para menores.'
      );
    }
    if (input.guardian && !isValidCpf(input.guardian.cpf)) {
      throw new BadRequestException('CPF do responsável inválido.');
    }
    if (age >= 18 && !input.adultDetails) {
      throw new BadRequestException(
        'Dados complementares são obrigatórios para maiores.'
      );
    }
    if (input.adultDetails && !isValidCpf(input.adultDetails.cpf)) {
      throw new BadRequestException('CPF do aluno inválido.');
    }

    try {
      this.repository.save(input.idempotencyKey, input);
    } catch {
      throw new InternalServerErrorException(
        'Não foi possível registrar a matrícula.'
      );
    }

    return {
      success: true,
      message:
        'Cadastro de matrícula enviado com sucesso! Nossa equipe entrará em contato ' +
        'para confirmar sua matrícula e orientar sobre os próximos passos. Seja bem-vindo ' +
        'ao Espaço Corpo Ativo!'
    };
  }
}
