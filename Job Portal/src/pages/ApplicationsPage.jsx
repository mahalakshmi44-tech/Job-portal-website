import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  ExternalLink,
  FileText,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';
import {
  APPLICATION_STAGES,
  WORK_MODES,
  formatLabel,
  formatSalaryRange,
} from '../data/jobs';
import { useJobPortal } from '../context/useJobPortal';

function ApplicationTrackerCard({
  application,
  job,
  onAdvance,
  onWithdraw,
  onSaveNotes,
}) {
  const [expanded, setExpanded] = useState(false);
  const [noteDraft, setNoteDraft] = useState(application.notes || '');

  const currentStageIdx = APPLICATION_STAGES.findIndex(
    (s) => s.id === application.stage
  );
  const isFinalStage = currentStageIdx >= APPLICATION_STAGES.length - 1;
  const stageMeta = APPLICATION_STAGES[currentStageIdx] || APPLICATION_STAGES[0];

  return (
    <article className="tracker-card">
      <div className="job-card-top">
        <div className="job-identity">
          <div
            className="company-avatar"
            style={{ backgroundColor: job.brandColor }}
            aria-hidden="true"
          >
            {job.companyInitials}
          </div>
          <div>
            <Link to={`/jobs/${job.id}`} className="job-title-link">
              {job.title}
            </Link>
            <div className="company-line">
              <span className="company-name">{job.company}</span>
              <span>·</span>
              <span className={`mode-pill ${job.workMode}`}>
                {formatLabel(WORK_MODES, job.workMode)}
              </span>
              <span className="salary-pill">
                {formatSalaryRange(job.salaryMin, job.salaryMax)}
              </span>
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <span
            className="applied-badge"
            style={
              application.stage === 'interview'
                ? {
                    background: 'var(--accent-soft)',
                    borderColor: 'var(--accent-border)',
                    color: 'var(--accent)',
                  }
                : application.stage === 'screening'
                ? {
                    background: 'var(--amber-soft)',
                    borderColor: 'var(--amber-border)',
                    color: 'var(--amber)',
                  }
                : undefined
            }
          >
            {stageMeta.label}
          </span>
          <div className="field-hint" style={{ marginTop: 4 }}>
            Applied {application.submittedAt.slice(0, 10)}
          </div>
        </div>
      </div>

      <div className="stepper" aria-label="Application progress">
        {APPLICATION_STAGES.map((stage, idx) => {
          const isCompleted = idx < currentStageIdx || (isFinalStage && idx === currentStageIdx);
          const isCurrent = idx === currentStageIdx && !isFinalStage;
          return (
            <div
              key={stage.id}
              className={`step-node ${isCompleted ? 'completed' : ''} ${
                isCurrent ? 'current' : ''
              }`}
            >
              <div className="step-bar" />
              <div className="step-label">
                {isCompleted && <Check size={13} />}
                <span>{stage.label}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="job-card-footer">
        <div className="meta-item" style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
          <FileText size={15} />
          <span>{application.resumeFileName}</span>
          {application.resumeFileSize && <span>({application.resumeFileSize})</span>}
        </div>

        <div className="card-actions" style={{ flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
          >
            {expanded ? (
              <>
                Hide Details <ChevronUp size={15} />
              </>
            ) : (
              <>
                Details & Notes <ChevronDown size={15} />
              </>
            )}
          </button>

          {!isFinalStage && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onAdvance(application.id)}
            >
              Advance Stage <ArrowRight size={14} />
            </button>
          )}

          <button
            type="button"
            className="btn btn-danger-ghost btn-sm"
            onClick={() => onWithdraw(application.id)}
            aria-label={`Withdraw application for ${job.title}`}
          >
            <Trash2 size={14} />
            Withdraw
          </button>
        </div>
      </div>

      {expanded && (
        <div className="tracker-details-panel">
          <div>
            <h3 style={{ fontSize: '0.92rem', marginBottom: 10 }}>
              Activity Timeline
            </h3>
            <div className="timeline-list">
              {application.timeline.map((event, idx) => (
                <div key={`${event.date}-${idx}`} className="timeline-item">
                  <span className="timeline-dot" aria-hidden="true" />
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>
                      {event.label}
                    </div>
                    <div className="field-hint">{event.date}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 14, fontSize: '0.85rem', color: 'var(--ink-secondary)' }}>
              {application.portfolioUrl && (
                <div style={{ marginBottom: 6 }}>
                  <strong>Portfolio: </strong>
                  <a
                    href={application.portfolioUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                  >
                    {application.portfolioUrl} <ExternalLink size={12} />
                  </a>
                </div>
              )}
              {application.screeningAnswer && (
                <div style={{ marginBottom: 6 }}>
                  <strong>Screening response: </strong>
                  {application.screeningAnswer}
                </div>
              )}
              {application.coverNote && (
                <div>
                  <strong>Cover note: </strong>
                  {application.coverNote}
                </div>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor={`notes-${application.id}`}
              style={{
                display: 'block',
                fontSize: '0.92rem',
                fontWeight: 700,
                marginBottom: 8,
              }}
            >
              Personal Interview Notes
            </label>
            <textarea
              id={`notes-${application.id}`}
              rows={4}
              className="form-textarea"
              placeholder="Track recruiter contacts, interview dates, or prep topics..."
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onSaveNotes(application.id, noteDraft)}
              >
                Save Notes
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

export default function ApplicationsPage() {
  const {
    jobs,
    applications,
    savedJobIds,
    advanceApplicationStage,
    withdrawApplication,
    updateApplicationNotes,
    resetDemoApplications,
    showToast,
  } = useJobPortal();

  const [stageFilter, setStageFilter] = useState('all');
  const [query, setQuery] = useState('');

  const enrichedApplications = useMemo(() => {
    return applications
      .map((app) => ({
        application: app,
        job: jobs.find((j) => j.id === app.jobId),
      }))
      .filter((entry) => Boolean(entry.job));
  }, [applications, jobs]);

  const filtered = useMemo(() => {
    return enrichedApplications.filter(({ application, job }) => {
      if (stageFilter !== 'all' && application.stage !== stageFilter) {
        return false;
      }
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const text = `${job.title} ${job.company} ${application.resumeFileName}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [enrichedApplications, stageFilter, query]);

  const countsByStage = useMemo(() => {
    const counts = { all: enrichedApplications.length };
    APPLICATION_STAGES.forEach((s) => {
      counts[s.id] = enrichedApplications.filter(
        (e) => e.application.stage === s.id
      ).length;
    });
    return counts;
  }, [enrichedApplications]);

  const handleSaveNotes = (appId, text) => {
    updateApplicationNotes(appId, text);
    showToast('Interview notes saved', 'success');
  };

  return (
    <>
      <section className="page-header-band">
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 14,
          }}
        >
          <div>
            <h1 style={{ fontSize: '1.65rem', marginBottom: 4 }}>
              Application Status Tracker
            </h1>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.94rem' }}>
              Monitor hiring stages, review submitted resumes, and keep interview notes
              organized in one place.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={resetDemoApplications}
            >
              <RotateCcw size={14} /> Reset Demo Data
            </button>
            <Link to="/" className="btn btn-primary btn-sm">
              Browse Open Roles
            </Link>
          </div>
        </div>
      </section>

      <main className="container" style={{ paddingBottom: 60 }}>
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-label">Total Applications</div>
            <div className="metric-value">{countsByStage.all}</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">In Resume Review</div>
            <div className="metric-value">{countsByStage.screening || 0}</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Active Interviews</div>
            <div className="metric-value" style={{ color: 'var(--accent)' }}>
              {countsByStage.interview || 0}
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Offers / Saved Roles</div>
            <div className="metric-value" style={{ color: 'var(--emerald)' }}>
              {countsByStage.offer || 0}{' '}
              <span style={{ fontSize: '0.95rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                / {savedJobIds.length} saved
              </span>
            </div>
          </div>
        </div>

        <div className="results-toolbar" style={{ marginBottom: 18 }}>
          <div className="stage-tabs" role="tablist" aria-label="Filter by stage">
            <button
              type="button"
              role="tab"
              aria-selected={stageFilter === 'all'}
              className={`stage-tab ${stageFilter === 'all' ? 'active' : ''}`}
              onClick={() => setStageFilter('all')}
            >
              All ({countsByStage.all})
            </button>
            {APPLICATION_STAGES.map((stage) => (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={stageFilter === stage.id}
                className={`stage-tab ${stageFilter === stage.id ? 'active' : ''}`}
                onClick={() => setStageFilter(stage.id)}
              >
                {stage.label} ({countsByStage[stage.id] || 0})
              </button>
            ))}
          </div>

          <div className="search-field" style={{ minWidth: 250, background: 'var(--bg-surface)', border: '1px solid var(--border-strong)' }}>
            <Search size={16} />
            <input
              type="text"
              aria-label="Search tracked applications"
              placeholder="Filter by role or company..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="jobs-grid">
            {filtered.map(({ application, job }) => (
              <ApplicationTrackerCard
                key={application.id}
                application={application}
                job={job}
                onAdvance={advanceApplicationStage}
                onWithdraw={withdrawApplication}
                onSaveNotes={handleSaveNotes}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <ClipboardCheck size={22} />
            </div>
            <h3>No applications in this view</h3>
            <p>
              {enrichedApplications.length === 0
                ? 'Submit your resume on any job posting to start tracking your progress here.'
                : 'Try switching stage tabs or clearing your search query.'}
            </p>
            <Link to="/" className="btn btn-primary">
              Explore Job Openings
            </Link>
          </div>
        )}
      </main>
    </>
  );
}
