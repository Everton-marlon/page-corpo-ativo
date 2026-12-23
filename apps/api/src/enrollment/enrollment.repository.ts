import { createCipheriv, createDecipheriv, randomBytes, scryptSync } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import Database from 'better-sqlite3';

type StoredEnrollment = {
  id: number;
  idempotency_key: string;
  encrypted_payload: string;
  created_at: string;
};

export class EnrollmentRepository {
  private readonly database: Database.Database;
  private readonly key: Buffer;

  constructor() {
    const dataDirectory = join(process.cwd(), '.data');
    mkdirSync(dataDirectory, { recursive: true });

    const databasePath =
      process.env.DATABASE_PATH ?? join(dataDirectory, 'matriculas.sqlite');
    this.database = new Database(databasePath);
    this.database.pragma('journal_mode = WAL');
    this.database.pragma('foreign_keys = ON');
    this.database.exec(`
      CREATE TABLE IF NOT EXISTS enrollments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        idempotency_key TEXT NOT NULL UNIQUE,
        encrypted_payload TEXT NOT NULL,
        created_at TEXT NOT NULL
      )
    `);

    this.key = this.getEncryptionKey(dataDirectory);
  }

  save(idempotencyKey: string, payload: unknown): boolean {
    const encryptedPayload = this.encrypt(payload);
    const statement = this.database.prepare(`
      INSERT OR IGNORE INTO enrollments (
        idempotency_key,
        encrypted_payload,
        created_at
      ) VALUES (?, ?, ?)
    `);

    const result = statement.run(
      idempotencyKey,
      encryptedPayload,
      new Date().toISOString()
    );
    return result.changes === 1;
  }

  findByIdempotencyKey(idempotencyKey: string): StoredEnrollment | undefined {
    return this.database
      .prepare(
        'SELECT id, idempotency_key, encrypted_payload, created_at FROM enrollments WHERE idempotency_key = ?'
      )
      .get(idempotencyKey) as StoredEnrollment | undefined;
  }

  list(): Array<{
    id: number;
    idempotencyKey: string;
    createdAt: string;
    payload: unknown;
  }> {
    const rows = this.database
      .prepare(
        'SELECT id, idempotency_key, encrypted_payload, created_at FROM enrollments ORDER BY created_at DESC'
      )
      .all() as StoredEnrollment[];
    return rows.map((row) => ({
      id: row.id,
      idempotencyKey: row.idempotency_key,
      createdAt: row.created_at,
      payload: this.decrypt(row.encrypted_payload)
    }));
  }

  private getEncryptionKey(dataDirectory: string): Buffer {
    if (process.env.ENCRYPTION_KEY) {
      return scryptSync(process.env.ENCRYPTION_KEY, 'espaco-corpo-ativo', 32);
    }

    const keyPath = join(dataDirectory, '.encryption-key');
    try {
      const key = readFileSync(keyPath);
      if (key.length === 32) return key;
    } catch {
      // Generate a local key only when it does not exist.
    }

    const key = randomBytes(32);
    writeFileSync(keyPath, key, { mode: 0o600 });
    return key;
  }

  private encrypt(payload: unknown): string {
    const iv = randomBytes(12);
    const cipher = createCipheriv('aes-256-gcm', this.key, iv);
    const serialized = JSON.stringify(payload);
    const ciphertext = Buffer.concat([
      cipher.update(serialized, 'utf8'),
      cipher.final()
    ]);
    const authTag = cipher.getAuthTag();
    return [
      iv.toString('base64'),
      authTag.toString('base64'),
      ciphertext.toString('base64')
    ].join('.');
  }

  private decrypt(payload: string): unknown {
    const [ivValue, authTagValue, ciphertextValue] = payload.split('.');
    if (!ivValue || !authTagValue || !ciphertextValue) {
      throw new Error('Invalid encrypted payload');
    }
    const decipher = createDecipheriv(
      'aes-256-gcm',
      this.key,
      Buffer.from(ivValue, 'base64')
    );
    decipher.setAuthTag(Buffer.from(authTagValue, 'base64'));
    const plaintext = Buffer.concat([
      decipher.update(Buffer.from(ciphertextValue, 'base64')),
      decipher.final()
    ]);
    return JSON.parse(plaintext.toString('utf8')) as unknown;
  }
}
