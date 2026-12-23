import {
  randomBytes,
  scryptSync,
  timingSafeEqual
} from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import Database from 'better-sqlite3';

export type AdminUser = {
  id: number;
  email: string;
  name: string;
  password_hash: string;
};

export type ClassRecord = {
  id: number;
  name: string;
  modality: string;
  age_range: string;
  teacher: string;
  weekdays: string;
  start_time: string;
  end_time: string;
  capacity: number;
  active: number;
  created_at: string;
  updated_at: string;
};

export type LessonRecord = {
  id: number;
  title: string;
  modality: string;
  class_id: number | null;
  teacher: string;
  lesson_date: string;
  start_time: string;
  end_time: string;
  capacity: number;
  observations: string;
  status: 'Agendada' | 'Cancelada';
  created_at: string;
  updated_at: string;
};

type LoginAttempt = {
  attempts: number;
};

export class AdminRepository {
  private readonly database: Database.Database;

  constructor() {
    const dataDirectory = join(process.cwd(), '.data');
    mkdirSync(dataDirectory, { recursive: true });
    const databasePath =
      process.env.DATABASE_PATH ?? join(dataDirectory, 'matriculas.sqlite');
    this.database = new Database(databasePath);
    this.database.pragma('journal_mode = WAL');
    this.database.pragma('foreign_keys = ON');
    this.database.exec(`
      CREATE TABLE IF NOT EXISTS admins (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS admin_sessions (
        token_hash TEXT PRIMARY KEY,
        admin_id INTEGER NOT NULL,
        expires_at TEXT NOT NULL,
        created_at TEXT NOT NULL,
        FOREIGN KEY (admin_id) REFERENCES admins(id) ON DELETE CASCADE
      );
      CREATE TABLE IF NOT EXISTS login_attempts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT NOT NULL,
        ip_address TEXT NOT NULL,
        attempted_at TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS login_attempts_lookup
        ON login_attempts(email, ip_address, attempted_at);
      CREATE TABLE IF NOT EXISTS classes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        modality TEXT NOT NULL,
        age_range TEXT NOT NULL,
        teacher TEXT NOT NULL,
        weekdays TEXT NOT NULL,
        start_time TEXT NOT NULL,
        end_time TEXT NOT NULL,
        capacity INTEGER NOT NULL CHECK (capacity > 0),
        active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS enrollment_statuses (
        idempotency_key TEXT PRIMARY KEY,
        status TEXT NOT NULL CHECK (
          status IN ('Pendente', 'Em análise', 'Confirmada', 'Cancelada')
        ),
        class_id INTEGER,
        updated_at TEXT NOT NULL,
        FOREIGN KEY (class_id) REFERENCES classes(id)
      );
      CREATE TABLE IF NOT EXISTS lessons (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        modality TEXT NOT NULL,
        class_id INTEGER,
        teacher TEXT NOT NULL,
        lesson_date TEXT NOT NULL,
        start_time TEXT NOT NULL,
        end_time TEXT NOT NULL,
        capacity INTEGER NOT NULL CHECK (capacity > 0),
        observations TEXT NOT NULL DEFAULT '',
        status TEXT NOT NULL CHECK (status IN ('Agendada', 'Cancelada')),
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        FOREIGN KEY (class_id) REFERENCES classes(id)
      );
      CREATE INDEX IF NOT EXISTS lessons_date
        ON lessons(lesson_date, teacher, status);
    `);
    this.createInitialAdmin();
  }

  findAdminByEmail(email: string): AdminUser | undefined {
    return this.database
      .prepare(
        'SELECT id, email, name, password_hash FROM admins WHERE email = ?'
      )
      .get(email.toLowerCase()) as AdminUser | undefined;
  }

  createSession(adminId: number, tokenHash: string, expiresAt: string): void {
    this.database
      .prepare(
        'INSERT INTO admin_sessions (token_hash, admin_id, expires_at, created_at) VALUES (?, ?, ?, ?)'
      )
      .run(tokenHash, adminId, expiresAt, new Date().toISOString());
  }

  findSession(tokenHash: string): AdminUser | undefined {
    return this.database
      .prepare(
        `SELECT admins.id, admins.email, admins.name, admins.password_hash
         FROM admin_sessions
         JOIN admins ON admins.id = admin_sessions.admin_id
         WHERE admin_sessions.token_hash = ? AND admin_sessions.expires_at > ?`
      )
      .get(tokenHash, new Date().toISOString()) as AdminUser | undefined;
  }

  deleteSession(tokenHash: string): void {
    this.database
      .prepare('DELETE FROM admin_sessions WHERE token_hash = ?')
      .run(tokenHash);
  }

  countRecentAttempts(email: string, ipAddress: string): number {
    const cutoff = new Date(Date.now() - 15 * 60 * 1000).toISOString();
    const row = this.database
      .prepare(
        `SELECT COUNT(*) AS attempts FROM login_attempts
         WHERE email = ? AND ip_address = ? AND attempted_at > ?`
      )
      .get(email.toLowerCase(), ipAddress, cutoff) as LoginAttempt;
    return row.attempts;
  }

  recordLoginAttempt(email: string, ipAddress: string): void {
    this.database
      .prepare(
        'INSERT INTO login_attempts (email, ip_address, attempted_at) VALUES (?, ?, ?)'
      )
      .run(email.toLowerCase(), ipAddress, new Date().toISOString());
  }

  clearLoginAttempts(email: string, ipAddress: string): void {
    this.database
      .prepare(
        'DELETE FROM login_attempts WHERE email = ? AND ip_address = ?'
      )
      .run(email.toLowerCase(), ipAddress);
  }

  listClasses(): ClassRecord[] {
    return this.database
      .prepare('SELECT * FROM classes ORDER BY active DESC, name')
      .all() as ClassRecord[];
  }

  createClass(input: Omit<ClassRecord, 'id' | 'created_at' | 'updated_at'>): number {
    const now = new Date().toISOString();
    const result = this.database
      .prepare(
        `INSERT INTO classes (
          name, modality, age_range, teacher, weekdays, start_time, end_time,
          capacity, active, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        input.name,
        input.modality,
        input.age_range,
        input.teacher,
        input.weekdays,
        input.start_time,
        input.end_time,
        input.capacity,
        input.active,
        now,
        now
      );
    return Number(result.lastInsertRowid);
  }

  updateClass(
    id: number,
    input: Omit<ClassRecord, 'id' | 'created_at' | 'updated_at'>
  ): boolean {
    const result = this.database
      .prepare(
        `UPDATE classes SET name = ?, modality = ?, age_range = ?, teacher = ?,
         weekdays = ?, start_time = ?, end_time = ?, capacity = ?, active = ?,
         updated_at = ? WHERE id = ?`
      )
      .run(
        input.name,
        input.modality,
        input.age_range,
        input.teacher,
        input.weekdays,
        input.start_time,
        input.end_time,
        input.capacity,
        input.active,
        new Date().toISOString(),
        id
      );
    return result.changes === 1;
  }

  getClass(id: number): ClassRecord | undefined {
    return this.database
      .prepare('SELECT * FROM classes WHERE id = ?')
      .get(id) as ClassRecord | undefined;
  }

  getEnrollmentStatus(
    idempotencyKey: string
  ): { status: string; class_id: number | null } | undefined {
    return this.database
      .prepare(
        'SELECT status, class_id FROM enrollment_statuses WHERE idempotency_key = ?'
      )
      .get(idempotencyKey) as
      | { status: string; class_id: number | null }
      | undefined;
  }

  updateEnrollmentStatus(
    idempotencyKey: string,
    status: string,
    classId: number | null
  ): void {
    this.database
      .prepare(
        `INSERT INTO enrollment_statuses (idempotency_key, status, class_id, updated_at)
         VALUES (?, ?, ?, ?)
         ON CONFLICT(idempotency_key) DO UPDATE SET
         status = excluded.status, class_id = excluded.class_id,
         updated_at = excluded.updated_at`
      )
      .run(idempotencyKey, status, classId, new Date().toISOString());
  }

  countConfirmedStudents(classId: number, excludeKey?: string): number {
    let sql = `SELECT COUNT(*) AS count FROM enrollment_statuses
      WHERE class_id = ? AND status = 'Confirmada'`;
    const params: (number | string)[] = [classId];
    if (excludeKey) {
      sql += ' AND idempotency_key != ?';
      params.push(excludeKey);
    }
    const row = this.database.prepare(sql).get(...params) as { count: number };
    return row.count;
  }

  countActiveClasses(): number {
    const row = this.database
      .prepare('SELECT COUNT(*) AS count FROM classes WHERE active = 1')
      .get() as { count: number };
    return row.count;
  }

  countAvailableSeats(): number {
    const row = this.database
      .prepare(
        `SELECT COALESCE(SUM(capacity), 0) AS capacity FROM classes WHERE active = 1`
      )
      .get() as { capacity: number };
    const confirmed = this.database
      .prepare(
        `SELECT COUNT(*) AS count FROM enrollment_statuses
         JOIN classes ON classes.id = enrollment_statuses.class_id
         WHERE enrollment_statuses.status = 'Confirmada'
         AND classes.active = 1`
      )
      .get() as { count: number };
    return Math.max(0, row.capacity - confirmed.count);
  }

  listLessons(from: string, to: string): LessonRecord[] {
    return this.database
      .prepare(
        `SELECT * FROM lessons WHERE lesson_date >= ? AND lesson_date <= ?
         ORDER BY lesson_date, start_time`
      )
      .all(from, to) as LessonRecord[];
  }

  createLesson(input: Omit<LessonRecord, 'id' | 'created_at' | 'updated_at'>): number {
    const now = new Date().toISOString();
    const result = this.database
      .prepare(
        `INSERT INTO lessons (
          title, modality, class_id, teacher, lesson_date, start_time, end_time,
          capacity, observations, status, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        input.title,
        input.modality,
        input.class_id,
        input.teacher,
        input.lesson_date,
        input.start_time,
        input.end_time,
        input.capacity,
        input.observations,
        input.status,
        now,
        now
      );
    return Number(result.lastInsertRowid);
  }

  updateLesson(
    id: number,
    input: Omit<LessonRecord, 'id' | 'created_at' | 'updated_at'>
  ): boolean {
    const result = this.database
      .prepare(
        `UPDATE lessons SET title = ?, modality = ?, class_id = ?, teacher = ?,
         lesson_date = ?, start_time = ?, end_time = ?, capacity = ?,
         observations = ?, status = ?, updated_at = ? WHERE id = ?`
      )
      .run(
        input.title,
        input.modality,
        input.class_id,
        input.teacher,
        input.lesson_date,
        input.start_time,
        input.end_time,
        input.capacity,
        input.observations,
        input.status,
        new Date().toISOString(),
        id
      );
    return result.changes === 1;
  }

  findLesson(id: number): LessonRecord | undefined {
    return this.database
      .prepare('SELECT * FROM lessons WHERE id = ?')
      .get(id) as LessonRecord | undefined;
  }

  hasLessonConflict(
    date: string,
    start: string,
    end: string,
    teacher: string,
    excludeId?: number
  ): boolean {
    let sql = `SELECT 1 FROM lessons
      WHERE lesson_date = ? AND status = 'Agendada'
      AND teacher = ? AND start_time < ? AND end_time > ?`;
    const params: (string | number)[] = [date, teacher, end, start];
    if (excludeId) {
      sql += ' AND id != ?';
      params.push(excludeId);
    }
    sql += ' LIMIT 1';
    return Boolean(this.database.prepare(sql).get(...params));
  }

  cancelLesson(id: number): boolean {
    const result = this.database
      .prepare(
        `UPDATE lessons SET status = 'Cancelada', updated_at = ? WHERE id = ?`
      )
      .run(new Date().toISOString(), id);
    return result.changes === 1;
  }

  private createInitialAdmin(): void {
    const email = process.env.ADMIN_INITIAL_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_INITIAL_PASSWORD;
    if (!email || !password) return;
    const existing = this.findAdminByEmail(email);
    if (existing) return;
    const salt = randomBytes(16).toString('hex');
    const hash = scryptSync(password, salt, 64).toString('hex');
    this.database
      .prepare(
        'INSERT INTO admins (email, name, password_hash, created_at) VALUES (?, ?, ?, ?)'
      )
      .run(email, 'Administrador', `scrypt$${salt}$${hash}`, new Date().toISOString());
  }

  verifyPassword(password: string, storedHash: string): boolean {
    const [algorithm, salt, hash] = storedHash.split('$');
    if (algorithm !== 'scrypt' || !salt || !hash) return false;
    const actual = scryptSync(password, salt, 64);
    const expected = Buffer.from(hash, 'hex');
    return actual.length === expected.length && timingSafeEqual(actual, expected);
  }
}
