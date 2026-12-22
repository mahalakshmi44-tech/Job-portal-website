import cors from 'cors';
import express from 'express';
import { APPLICATION_STAGES, matchesJobFilters } from '../src/data/jobs.js';
import {
  DB_PATH,
  IS_VERCEL,
  getDb,
  insertApplicationRow,
  mapApplicationRow,
  persistDb,
  queryAll,
  queryOne,
  resetApplicationsInDb,
} from './db.js';

const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));

function toArray(val) {
  if (!val) return [];
  return Array.isArray(val) ? val : [val];
}

function getAllJobsFromDb(db) {
  return queryAll(db, 'SELECT data_json FROM jobs').map((row) => JSON.parse(row.data_json));
}

app.get('/api/health', async (_req, res, next) => {
  try {
    const db = await getDb();
    const jobs = queryOne(db, 'SELECT COUNT(*) AS count FROM jobs');
    const saved = queryOne(db, 'SELECT COUNT(*) AS count FROM saved_jobs');
    const apps = queryOne(db, 'SELECT COUNT(*) AS count FROM applications');
    res.json({
      status: 'ok',
      backend: 'Node.js + Express',
      database: 'SQLite (sql.js)',
      storage: IS_VERCEL ? 'ephemeral (/tmp)' : 'local file',
      dbFile: IS_VERCEL ? '/tmp/beaconhire.sqlite' : DB_PATH.split(/[\\/]/).slice(-2).join('/'),
      counts: {
        jobs: Number(jobs?.count || 0),
        savedJobs: Number(saved?.count || 0),
        applications: Number(apps?.count || 0),
      },
    });
  } catch (err) {
    next(err);
  }
});

app.get('/api/jobs', async (req, res, next) => {
  try {
    const db = await getDb();
    const filters = {
      q: req.query.q ? String(req.query.q) : '',
      loc: req.query.loc ? String(req.query.loc) : '',
      remote: toArray(req.query.remote).map(String),
      exp: toArray(req.query.exp).map(String),
      type: toArray(req.query.type).map(String),
      dept: toArray(req.query.dept).map(String),
      minSalary: req.query.minSalary ? String(req.query.minSalary) : '0',
      sort: req.query.sort ? String(req.query.sort) : 'relevant',
    };

    const jobs = getAllJobsFromDb(db)
      .filter((job) => matchesJobFilters(job, filters))
      .sort((a, b) => {
        if (filters.sort === 'newest') return a.postedDaysAgo - b.postedDaysAgo;
        if (filters.sort === 'salary-desc') return b.salaryMax - a.salaryMax;
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return a.postedDaysAgo - b.postedDaysAgo;
      });

    res.json({ jobs, total: jobs.length });
  } catch (err) {
    next(err);
  }
});

app.get('/api/jobs/:id', async (req, res, next) => {
  try {
    const db = await getDb();
    const row = queryOne(db, 'SELECT data_json FROM jobs WHERE id = ?', [req.params.id]);
    if (!row) {
      return res.status(404).json({ error: 'Job not found' });
    }
    res.json({ job: JSON.parse(row.data_json) });
  } catch (err) {
    next(err);
  }
});

app.get('/api/saved', async (_req, res, next) => {
  try {
    const db = await getDb();
    const rows = queryAll(db, 'SELECT job_id FROM saved_jobs ORDER BY saved_at DESC');
    res.json({ savedJobIds: rows.map((r) => r.job_id) });
  } catch (err) {
    next(err);
  }
});

app.post('/api/saved/:jobId', async (req, res, next) => {
  try {
    const db = await getDb();
    const { jobId } = req.params;
    const jobExists = queryOne(db, 'SELECT id FROM jobs WHERE id = ?', [jobId]);
    if (!jobExists) {
      return res.status(404).json({ error: 'Job not found' });
    }
    db.run('INSERT OR IGNORE INTO saved_jobs (job_id, saved_at) VALUES (?, ?)', [
      jobId,
      new Date().toISOString(),
    ]);
    persistDb();
    const rows = queryAll(db, 'SELECT job_id FROM saved_jobs ORDER BY saved_at DESC');
    res.status(201).json({ savedJobIds: rows.map((r) => r.job_id) });
  } catch (err) {
    next(err);
  }
});

app.delete('/api/saved/:jobId', async (req, res, next) => {
  try {
    const db = await getDb();
    db.run('DELETE FROM saved_jobs WHERE job_id = ?', [req.params.jobId]);
    persistDb();
    const rows = queryAll(db, 'SELECT job_id FROM saved_jobs ORDER BY saved_at DESC');
    res.json({ savedJobIds: rows.map((r) => r.job_id) });
  } catch (err) {
    next(err);
  }
});

app.get('/api/applications', async (_req, res, next) => {
  try {
    const db = await getDb();
    const rows = queryAll(db, 'SELECT * FROM applications ORDER BY submitted_at DESC');
    res.json({ applications: rows.map(mapApplicationRow) });
  } catch (err) {
    next(err);
  }
});

app.post('/api/applications', async (req, res, next) => {
  try {
    const db = await getDb();
    const { jobId, formValues } = req.body || {};

    if (!jobId || !formValues?.fullName?.trim() || !formValues?.email?.trim()) {
      return res.status(400).json({ error: 'jobId, fullName, and email are required' });
    }

    const jobRow = queryOne(db, 'SELECT id FROM jobs WHERE id = ?', [jobId]);
    if (!jobRow) {
      return res.status(404).json({ error: 'Job not found' });
    }

    const nowIso = new Date().toISOString();
    const dateStr = nowIso.slice(0, 10);
    const resumeName = formValues.resumeFile?.name || 'resume.pdf';
    const resumeSize = formValues.resumeFile?.sizeLabel || '';

    const newApp = {
      id: `app-${Date.now()}`,
      jobId,
      applicantName: formValues.fullName.trim(),
      applicantEmail: formValues.email.trim(),
      applicantPhone: (formValues.phone || '').trim(),
      portfolioUrl: (formValues.portfolioUrl || '').trim(),
      experienceYears: formValues.experienceYears || '',
      expectedSalary: (formValues.expectedSalary || '').trim(),
      resumeFileName: resumeName,
      resumeFileSize: resumeSize,
      coverNote: (formValues.coverNote || '').trim(),
      screeningAnswer: (formValues.screeningAnswer || '').trim(),
      stage: 'applied',
      rejected: false,
      withdrawn: false,
      submittedAt: nowIso,
      updatedAt: nowIso,
      notes: '',
      timeline: [
        {
          stage: 'applied',
          date: dateStr,
          label: `Submitted resume (${resumeName})`,
        },
      ],
    };

    db.run('DELETE FROM applications WHERE job_id = ?', [jobId]);
    insertApplicationRow(db, newApp);
    persistDb();

    res.status(201).json({ application: newApp });
  } catch (err) {
    next(err);
  }
});

app.post('/api/applications/reset', async (_req, res, next) => {
  try {
    const db = await getDb();
    resetApplicationsInDb(db);
    const rows = queryAll(db, 'SELECT * FROM applications ORDER BY submitted_at DESC');
    res.json({ applications: rows.map(mapApplicationRow) });
  } catch (err) {
    next(err);
  }
});

app.patch('/api/applications/:id', async (req, res, next) => {
  try {
    const db = await getDb();
    const row = queryOne(db, 'SELECT * FROM applications WHERE id = ?', [req.params.id]);
    if (!row) {
      return res.status(404).json({ error: 'Application not found' });
    }

    const current = mapApplicationRow(row);
    const nowIso = new Date().toISOString();
    const dateStr = nowIso.slice(0, 10);

    if (req.body?.action === 'advance') {
      if (current.rejected || current.withdrawn) {
        return res.status(400).json({ error: 'Cannot advance inactive application' });
      }
      const idx = APPLICATION_STAGES.findIndex((s) => s.id === current.stage);
      if (idx === -1 || idx >= APPLICATION_STAGES.length - 1) {
        return res.json({ application: current });
      }
      const nextStage = APPLICATION_STAGES[idx + 1];
      current.stage = nextStage.id;
      current.updatedAt = nowIso;
      current.timeline = [
        ...current.timeline,
        { stage: nextStage.id, date: dateStr, label: `Moved to ${nextStage.label}` },
      ];
      db.run(
        'UPDATE applications SET stage = ?, updated_at = ?, timeline_json = ? WHERE id = ?',
        [current.stage, current.updatedAt, JSON.stringify(current.timeline), current.id]
      );
      persistDb();
      return res.json({ application: current });
    }

    if (typeof req.body?.notes === 'string') {
      current.notes = req.body.notes;
      current.updatedAt = nowIso;
      db.run('UPDATE applications SET notes = ?, updated_at = ? WHERE id = ?', [
        current.notes,
        current.updatedAt,
        current.id,
      ]);
      persistDb();
      return res.json({ application: current });
    }

    res.status(400).json({ error: 'Unsupported patch payload' });
  } catch (err) {
    next(err);
  }
});

app.delete('/api/applications/:id', async (req, res, next) => {
  try {
    const db = await getDb();
    db.run('DELETE FROM applications WHERE id = ?', [req.params.id]);
    persistDb();
    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
});

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API route not found' });
});

app.use((err, _req, res, _next) => {
  console.error('API Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

export default app;
