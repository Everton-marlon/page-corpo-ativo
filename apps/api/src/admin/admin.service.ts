import type { EnrollmentRequest } from '@espaco/contracts';
import {
  BadRequestException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { EnrollmentRepository } from '../enrollment/enrollment.repository.js';
import { AdminRepository } from './admin.repository.js';
import type {
  ClassDto,
  EnrollmentStatusDto,
  LessonDto
} from './admin.dto.js';

type EnrollmentSummary = {
  idempotencyKey: string;
  studentName: string;
  age: number;
  modality: string;
  guardianName: string | null;
  requestedAt: string;
  classId: number | null;
  status: string;
};

function calculateAge(birthDate: string): number {
  const date = new Date(`${birthDate}T00:00:00Z`);
  const today = new Date();
  let age = today.getUTCFullYear() - date.getUTCFullYear();
  const month = today.getUTCMonth() - date.getUTCMonth();
  if (month < 0 || (month === 0 && today.getUTCDate() < date.getUTCDate())) {
    age -= 1;
  }
  return age;
}

function addWeeks(date: string, weeks: number): string {
  const value = new Date(`${date}T00:00:00Z`);
  value.setUTCDate(value.getUTCDate() + weeks * 7);
  return value.toISOString().slice(0, 10);
}

@Injectable()
export class AdminService {
  private readonly repository = new AdminRepository();
  private readonly enrollmentRepository = new EnrollmentRepository();

  overview() {
    const enrollments = this.enrollmentRepository.list();
    const now = new Date();
    const monthPrefix = now.toISOString().slice(0, 7);
    const today = now.toISOString().slice(0, 10);
    const payloads = enrollments.map((entry) => entry.payload as EnrollmentRequest);
    const activeClasses = this.repository.countActiveClasses();
    const availableSeats = this.repository.countAvailableSeats();
    const lessonsToday = this.repository
      .listLessons(today, today)
      .filter((lesson) => lesson.status === 'Agendada').length;
    const totalCapacity = this.repository
      .listClasses()
      .filter((item) => item.active)
      .reduce((sum, item) => sum + item.capacity, 0);
    const confirmed = this.repository
      .listClasses()
      .filter((item) => item.active)
      .reduce(
        (sum, item) => sum + this.repository.countConfirmedStudents(item.id),
        0
      );

    return {
      students: {
        total: enrollments.length,
        active: null,
        inactive: null,
        newMonth: enrollments.filter((entry) =>
          entry.createdAt.startsWith(monthPrefix)
        ).length,
        swimming: payloads.filter((item) => item.modality === 'Natação').length,
        hydro: payloads.filter(
          (item) => item.modality === 'Hidroginástica'
        ).length
      },
      financial: {
        revenue: null,
        expenses: null,
        balance: null,
        received: null,
        pending: null,
        overdue: null,
        delinquencyRate: null
      },
      operations: {
        activeClasses,
        lessonsToday,
        activeTeachers: null,
        availableSeats,
        occupancyRate:
          totalCapacity > 0 ? Math.round((confirmed / totalCapacity) * 100) : null
      },
      charts: {
        monthlyEnrollments: this.monthlyEnrollments(enrollments),
        modalityDistribution: {
          swimming: payloads.filter((item) => item.modality === 'Natação').length,
          hydro: payloads.filter(
            (item) => item.modality === 'Hidroginástica'
          ).length
        },
        paymentStatus: null,
        classOccupancy: this.repository
          .listClasses()
          .filter((item) => item.active)
          .map((item) => ({
            name: item.name,
            enrolled: this.repository.countConfirmedStudents(item.id),
            capacity: item.capacity
          }))
      }
    };
  }

  enrollments(): EnrollmentSummary[] {
    return this.enrollmentRepository.list().map((entry) => {
      const payload = entry.payload as EnrollmentRequest;
      const status = this.repository.getEnrollmentStatus(entry.idempotencyKey);
      return {
        idempotencyKey: entry.idempotencyKey,
        studentName: payload.studentName,
        age: calculateAge(payload.birthDate),
        modality: payload.modality,
        guardianName: payload.guardian?.name ?? null,
        requestedAt: entry.createdAt,
        classId: status?.class_id ?? null,
        status: status?.status ?? 'Pendente'
      };
    });
  }

  updateEnrollmentStatus(key: string, input: EnrollmentStatusDto): void {
    const exists = this.enrollmentRepository.findByIdempotencyKey(key);
    if (!exists) throw new NotFoundException('Matrícula não encontrada.');
    if (input.classId) {
      const classRecord = this.repository.getClass(input.classId);
      if (!classRecord || !classRecord.active) {
        throw new BadRequestException('Turma inválida ou inativa.');
      }
      if (
        input.status === 'Confirmada' &&
        this.repository.countConfirmedStudents(input.classId, key) >=
          classRecord.capacity
      ) {
        throw new BadRequestException(
          'A capacidade máxima da turma foi atingida.'
        );
      }
    }
    this.repository.updateEnrollmentStatus(
      key,
      input.status,
      input.classId ?? null
    );
  }

  classes() {
    return this.repository.listClasses().map((item) => ({
      id: item.id,
      name: item.name,
      modality: item.modality,
      ageRange: item.age_range,
      teacher: item.teacher,
      weekdays: item.weekdays,
      startTime: item.start_time,
      endTime: item.end_time,
      capacity: item.capacity,
      enrolled: this.repository.countConfirmedStudents(item.id),
      active: Boolean(item.active)
    }));
  }

  createClass(input: ClassDto): number {
    if (input.startTime >= input.endTime) {
      throw new BadRequestException('Horário de término inválido.');
    }
    return this.repository.createClass({
      name: input.name,
      modality: input.modality,
      age_range: input.ageRange,
      teacher: input.teacher,
      weekdays: input.weekdays,
      start_time: input.startTime,
      end_time: input.endTime,
      capacity: input.capacity,
      active: input.active ? 1 : 0
    });
  }

  updateClass(id: number, input: ClassDto): void {
    if (input.startTime >= input.endTime) {
      throw new BadRequestException('Horário de término inválido.');
    }
    const existing = this.repository.getClass(id);
    if (!existing) throw new NotFoundException('Turma não encontrada.');
    const enrolled = this.repository.countConfirmedStudents(id);
    if (input.capacity < enrolled) {
      throw new BadRequestException(
        'A capacidade não pode ser menor que os alunos confirmados.'
      );
    }
    const updated = this.repository.updateClass(id, {
      name: input.name,
      modality: input.modality,
      age_range: input.ageRange,
      teacher: input.teacher,
      weekdays: input.weekdays,
      start_time: input.startTime,
      end_time: input.endTime,
      capacity: input.capacity,
      active: input.active ? 1 : 0
    });
    if (!updated) throw new NotFoundException('Turma não encontrada.');
  }

  lessons(from: string, to: string) {
    return this.repository.listLessons(from, to).map((lesson) => ({
      id: lesson.id,
      title: lesson.title,
      modality: lesson.modality,
      classId: lesson.class_id,
      teacher: lesson.teacher,
      date: lesson.lesson_date,
      startTime: lesson.start_time,
      endTime: lesson.end_time,
      capacity: lesson.capacity,
      observations: lesson.observations,
      status: lesson.status
    }));
  }

  createLesson(input: LessonDto): number[] {
    if (input.startTime >= input.endTime) {
      throw new BadRequestException('Horário de término inválido.');
    }
    const weeks = input.recurringWeeks ?? 1;
    const dates: string[] = [];
    for (let index = 0; index < weeks; index += 1) {
      const date = addWeeks(input.date, index);
      if (
        this.repository.hasLessonConflict(
          date,
          input.startTime,
          input.endTime,
          input.teacher
        )
      ) {
        throw new BadRequestException(
          'Conflito de horário para o professor informado.'
        );
      }
      dates.push(date);
    }
    const ids = dates.map((date) =>
      this.repository.createLesson({
          title: input.title,
          modality: input.modality,
          class_id: input.classId ?? null,
          teacher: input.teacher,
          lesson_date: date,
          start_time: input.startTime,
          end_time: input.endTime,
          capacity: input.capacity,
          observations: input.observations ?? '',
          status: 'Agendada'
      })
    );
    return ids;
  }

  updateLesson(id: number, input: LessonDto): void {
    if (input.startTime >= input.endTime) {
      throw new BadRequestException('Horário de término inválido.');
    }
    if (
      this.repository.hasLessonConflict(
        input.date,
        input.startTime,
        input.endTime,
        input.teacher,
        id
      )
    ) {
      throw new BadRequestException(
        'Conflito de horário para o professor informado.'
      );
    }
    const updated = this.repository.updateLesson(id, {
      title: input.title,
      modality: input.modality,
      class_id: input.classId ?? null,
      teacher: input.teacher,
      lesson_date: input.date,
      start_time: input.startTime,
      end_time: input.endTime,
      capacity: input.capacity,
      observations: input.observations ?? '',
      status: 'Agendada'
    });
    if (!updated) throw new NotFoundException('Aula não encontrada.');
  }

  cancelLesson(id: number): void {
    if (!this.repository.cancelLesson(id)) {
      throw new NotFoundException('Aula não encontrada.');
    }
  }

  private monthlyEnrollments(
    entries: Array<{ createdAt: string }>
  ): Array<{ month: string; count: number }> {
    const counts = new Map<string, number>();
    entries.forEach((entry) => {
      const month = entry.createdAt.slice(0, 7);
      counts.set(month, (counts.get(month) ?? 0) + 1);
    });
    return [...counts.entries()]
      .sort(([first], [second]) => first.localeCompare(second))
      .map(([month, count]) => ({ month, count }));
  }
}
