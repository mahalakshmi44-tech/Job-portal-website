import { useMemo } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  Bookmark,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  Share2,
  Users,
} from 'lucide-react';
import {
  APPLICATION_STAGES,
  EMPLOYMENT_TYPES,
  EXPERIENCE_LEVELS,
  WORK_MODES,
  formatLabel,
  formatPostedAgo,
  formatSalaryRange,
} from '../data/jobs';
import { useJobPortal } from '../context/useJobPortal';
import JobCard from '../components/JobCard';

export default function JobDetailPage() {
  const { id } = useParams();
  const location = useLocation();
  const {
    jobs,
    savedJobIds,
    toggleSaveJob,
    getApplicationForJob,
    openApplyModal,
    showToast,
  } = useJobPortal();

  const job = useMemo(() => jobs.find((item) => item.id === id), [jobs, id]);

  const similarJobs = useMemo(() => {
    if (!job) return [];
    return jobs.filter(
      (candidate) =>
        candidate.id !== job.id &&
        (candidate.department === job.department ||
          candidate.workMode === job.workMode)
    ).slice(0, 2);
  }, [jobs, job]);

  const backTo = location.state?.fromSearch
    ? `/${location.state.fromSearch}`
    : '/';

  if (!job) {
    return (
      <main className="container detail-page">
        <div className="empty-state">
          <h3>Role not found</h3>
          <p>
            This job posting may have expired or been removed. Browse all active
            openings on the main board.
          </p>
          <Link to="/" className="btn btn-primary">
            Browse All Jobs
          </Link>
        </div>
      </main>
    );
  }

  const isSaved = savedJobIds.includes(job.id);
  const application = getApplicationForJob(job.id);
  const currentStageInfo = application
    ? APPLICATION_STAGES.find((s) => s.id === application.stage)
    : null;

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Role link copied to clipboard', 'success');
    } catch {
      showToast('Share URL ready in your browser address bar', 'info');
    }
  };

  return (
    <main className="container detail-page">
      <Link to={backTo} className="back-link">
        <ArrowLeft size={16} />
        Back to job listings
      </Link>

      <div className="detail-layout">
        <article className="detail-card">
          <div className="detail-hero">
            <div className="job-card-top">
              <div className="job-identity">
                <div
                  className="company-avatar"
                  style={{
                    backgroundColor: job.brandColor,
                    width: 56,
                    height: 56,
                    fontSize: '1.1rem',
                  }}
                >
                  {job.companyInitials}
                </div>
                <div>
                  <h1 className="detail-title">{job.title}</h1>
                  <div className="company-line">
                    <span className="company-name">{job.company}</span>
                    {job.verified && (
                      <span className="verified-badge">
                        <BadgeCheck size={15} />
                        Verified Employer
                      </span>
                    )}
                    <span>·</span>
                    <span>{job.department}</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="save-icon-btn"
                  onClick={handleShare}
                  aria-label="Copy job link"
                  title="Copy link"
                >
                  <Share2 size={17} />
                </button>
                <button
                  type="button"
                  className={`save-icon-btn ${isSaved ? 'saved' : ''}`}
                  onClick={() => toggleSaveJob(job.id)}
                  aria-label={isSaved ? 'Remove from saved jobs' : 'Save job'}
                  aria-pressed={isSaved}
                >
                  <Bookmark size={17} fill={isSaved ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>

            <div className="job-meta-row" style={{ marginTop: 14, marginBottom: 0 }}>
              <span className={`mode-pill ${job.workMode}`}>
                {formatLabel(WORK_MODES, job.workMode)}
              </span>
              <span className="meta-item">
                <MapPin size={14} />
                {job.location}
              </span>
              <span className="meta-item">
                <Clock size={14} />
                Posted {formatPostedAgo(job.postedDaysAgo)}
              </span>
              <span className="meta-item">
                <Users size={14} />
                {job.applicantsCount} applicants
              </span>
            </div>

            <div className="detail-facts-grid">
              <div className="fact-box">
                <div className="fact-label">Compensation</div>
                <div className="fact-value" style={{ fontFamily: 'var(--font-mono)' }}>
                  {formatSalaryRange(job.salaryMin, job.salaryMax)}
                </div>
              </div>
              <div className="fact-box">
                <div className="fact-label">Experience</div>
                <div className="fact-value">
                  {formatLabel(EXPERIENCE_LEVELS, job.experienceLevel)}
                </div>
              </div>
              <div className="fact-box">
                <div className="fact-label">Work Mode</div>
                <div className="fact-value">
                  {formatLabel(WORK_MODES, job.workMode)}
                </div>
              </div>
              <div className="fact-box">
                <div className="fact-label">Schedule</div>
                <div className="fact-value">
                  {formatLabel(EMPLOYMENT_TYPES, job.employmentType)}
                </div>
              </div>
            </div>
          </div>

          <section className="detail-section">
            <h2>About the Role</h2>
            <p style={{ color: 'var(--ink-secondary)' }}>{job.summary}</p>
          </section>

          <section className="detail-section">
            <h2>Key Responsibilities</h2>
            <ul className="detail-list">
              {job.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="detail-section">
            <h2>Qualifications & Requirements</h2>
            <ul className="detail-list">
              {job.requirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="detail-section">
            <h2>Core Skills & Stack</h2>
            <div className="skills-list">
              {job.skills.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section className="detail-section">
            <h2>Benefits & Perks</h2>
            <ul className="detail-list">
              {job.benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </article>

        <aside className="detail-sidebar">
          <div className="sidebar-card">
            {application ? (
              <>
                <div className="applied-badge" style={{ marginBottom: 12 }}>
                  <CheckCircle2 size={16} />
                  Application Active · {currentStageInfo?.label}
                </div>
                <p
                  style={{
                    fontSize: '0.88rem',
                    color: 'var(--ink-secondary)',
                    marginBottom: 14,
                  }}
                >
                  Submitted on {application.submittedAt.slice(0, 10)} with{' '}
                  <strong>{application.resumeFileName}</strong>.
                </p>
                <Link
                  to="/applications"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                >
                  View in Application Tracker
                </Link>
              </>
            ) : (
              <>
                <h2 style={{ fontSize: '1.05rem', marginBottom: 6 }}>
                  Ready to apply?
                </h2>
                <p
                  style={{
                    fontSize: '0.87rem',
                    color: 'var(--ink-secondary)',
                    marginBottom: 14,
                  }}
                >
                  Submit your resume and a brief note directly to {job.company}’s
                  hiring team.
                </p>
                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%', marginBottom: 10 }}
                  onClick={() => openApplyModal(job)}
                >
                  Apply for this Role
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ width: '100%' }}
                  onClick={() => toggleSaveJob(job.id)}
                >
                  <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
                  {isSaved ? 'Saved to Bookmarks' : 'Save for Later'}
                </button>
              </>
            )}
          </div>

          <div className="sidebar-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <Building2 size={18} color="var(--accent)" />
              <h2 style={{ fontSize: '1rem' }}>About {job.company}</h2>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
              {job.companyInfo.about}
            </p>
            <div className="company-stat-list">
              <div className="company-stat-row">
                <span>Company Size</span>
                <span>{job.companyInfo.size}</span>
              </div>
              <div className="company-stat-row">
                <span>Funding Stage</span>
                <span>{job.companyInfo.stage}</span>
              </div>
              <div className="company-stat-row">
                <span>Founded</span>
                <span>{job.companyInfo.founded}</span>
              </div>
              <div className="company-stat-row">
                <span>Department</span>
                <span>{job.department}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {similarJobs.length > 0 && (
        <section className="similar-jobs-section">
          <h2 style={{ fontSize: '1.2rem' }}>Similar Open Roles</h2>
          <div className="similar-jobs-grid">
            {similarJobs.map((item) => (
              <JobCard key={item.id} job={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
