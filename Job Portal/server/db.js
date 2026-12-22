import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import initSqlJs from 'sql.js';
import { INITIAL_APPLICATIONS, JOBS } from '../src/data/jobs.js';

const require = createRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const IS_VERCEL = Boolean(process.env.VERCEL);
export const DB_PATH = IS_VERCEL
  ? '/tmp/beaconhire.sqlite'
  : path.resolve(__dirname, '..', 'data', 'beaconhire.sqlite');

const DEFAULT_SAVED_JOB_IDS = ['fe-react-northstar', 'ml-eng-prisma'];

let dbPromise = null;
let dbInstance = null;

function ensureDbDir() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

export function persistDb() {
  if (!dbInstance) return;
  try {
    ensureDbDir();
    const data = dbInstance.export();
    fs.writeFileSync(DB_PATH, Buffer.from(data));
  } catch (err) {
    console.warn('Warning: could not persist SQLite file:', err.message);
  }
}

function queryAll(db, sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

function queryOne(db, sql, params = []) {
  const rows = queryAll(db, sql, params);
  return rows[0] || null;
}

function initSchema(db) {
  db.run(`
    CREATE TABLE IF NOT EXISTS meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS jobs (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      company TEXT NOT NULL,
      location TEXT NOT NULL,
      work_mode TEXT NOT NULL,
      experience_level TEXT NOT NULL,
      employment_type TEXT NOT NULL,
      department TEXT NOT NULL,
      salary_min INTEGER NOT NULL,
      salary_max INTEGER NOT NULL,
      posted_days_ago INTEGER NOT NULL,
      featured INTEGER NOT NULL DEFAULT 0,
      data_json TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS saved_jobs (
      job_id TEXT PRIMARY KEY,
      saved_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS applications (
      id TEXT PRIMARY KEY,
      job_id TEXT NOT NULL,
      applicant_name TEXT NOT NULL,
      applicant_email TEXT NOT NULL,
      applicant_phone TEXT DEFAULT '',
      portfolio_url TEXT DEFAULT '',
      experience_years TEXT DEFAULT '',
      expected_salary TEXT DEFAULT '',
      resume_file_name TEXT NOT NULL,
      resume_file_size TEXT DEFAULT '',
      cover_note TEXT DEFAULT '',
      screening_answer TEXT DEFAULT '',
      stage TEXT NOT NULL DEFAULT 'applied',
      rejected INTEGER NOT NULL DEFAULT 0,
      withdrawn INTEGER NOT NULL DEFAULT 0,
      submitted_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      notes TEXT DEFAULT '',
      timeline_json TEXT NOT NULL
    );
  `);
}

function seedJobs(db) {
  const insertJob = db.prepare(`
    INSERT OR REPLACE INTO jobs (
      id, title, company, location, work_mode, experience_level,
      employment_type, department, salary_min, salary_max,
      posted_days_ago, featured, data_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const job of JOBS) {
    insertJob.run([
      job.id,
      job.title,
      job.company,
      job.location,
      job.workMode,
      job.experienceLevel,
      job.employmentType,
      job.department,
      job.salaryMin,
      job.salaryMax,
      job.postedDaysAgo,
      job.featured ? 1 : 0,
      JSON.stringify(job),
    ]);
  }
  insertJob.free();
}

export function insertApplicationRow(db, app) {
  db.run(
    `INSERT OR REPLACE INTO applications (
      id, job_id, applicant_name, applicant_email, applicant_phone,
      portfolio_url, experience_years, expected_salary,
      resume_file_name, resume_file_size, cover_note, screening_answer,
      stage, rejected, withdrawn, submitted_at, updated_at, notes, timeline_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      app.id,
      app.jobId,
      app.applicantName,
      app.applicantEmail,
      app.applicantPhone || '',
      app.portfolioUrl || '',
      app.experienceYears || '',
      app.expectedSalary || '',
      app.resumeFileName,
      app.resumeFileSize || '',
      app.coverNote || '',
      app.screeningAnswer || '',
      app.stage || 'applied',
      app.rejected ? 1 : 0,
      app.withdrawn ? 1 : 0,
      app.submittedAt,
      app.updatedAt,
      app.notes || '',
      JSON.stringify(app.timeline || []),
    ]
  );
}

export function mapApplicationRow(row) {
  let timeline = [];
  try {
    timeline = JSON.parse(row.timeline_json);
  } catch {
    timeline = [];
  }
  return {
    id: row.id,
    jobId: row.job_id,
    applicantName: row.applicant_name,
    applicantEmail: row.applicant_email,
    applicantPhone: row.applicant_phone,
    portfolioUrl: row.portfolio_url,
    experienceYears: row.experience_years,
    expectedSalary: row.expected_salary,
    resumeFileName: row.resume_file_name,
    resumeFileSize: row.resume_file_size,
    coverNote: row.cover_note,
    screeningAnswer: row.screening_answer,
    stage: row.stage,
    rejected: Boolean(row.rejected),
    withdrawn: Boolean(row.withdrawn),
    submittedAt: row.submitted_at,
    updatedAt: row.updated_at,
    notes: row.notes || '',
    timeline,
  };
}

export async function getDb() {
  if (dbInstance) return dbInstance;
  if (!dbPromise) {
    dbPromise = (async () => {
      const wasmPath = require.resolve('sql.js/dist/sql-wasm.wasm');
      const SQL = await initSqlJs({
        locateFile: () => wasmPath,
      });

      let db;
      if (fs.existsSync(DB_PATH)) {
        const buffer = fs.readFileSync(DB_PATH);
        db = new SQL.Database(buffer);
      } else {
        db = new SQL.Database();
      }

      initSchema(db);

      const seededRow = queryOne(db, 'SELECT value FROM meta WHERE key = ?', ['seeded_v1']);
      const jobCountRow = queryOne(db, 'SELECT COUNT(*) AS count FROM jobs');

      if (!jobCountRow || Number(jobCountRow.count) === 0) {
        seedJobs(db);
      }

      if (!seededRow) {
        const nowIso = new Date().toISOString();
        for (const jobId of DEFAULT_SAVED_JOB_IDS) {
          db.run(
            'INSERT OR IGNORE INTO saved_jobs (job_id, saved_at) VALUES (?, ?)',
            [jobId, nowIso]
          );
        }
        for (const app of INITIAL_APPLICATIONS) {
          insertApplicationRow(db, app);
        }
        db.run('INSERT OR REPLACE INTO meta (key, value) VALUES (?, ?)', ['seeded_v1', '1']);
        persistDb();
      }

      dbInstance = db;
      persistDb();
      return db;
    })();
  }
  return dbPromise;
}

export function resetApplicationsInDb(db) {
  db.run('DELETE FROM applications');
  for (const app of INITIAL_APPLICATIONS) {
    insertApplicationRow(db, app);
  }
  persistDb();
}

export { queryAll, queryOne };
