import { Link, useLocation } from 'react-router-dom';
import {
  BadgeCheck,
  Bookmark,
  CheckCircle2,
  Clock,
  Layers,
  MapPin,
} from 'lucide-react';
import {
  EMPLOYMENT_TYPES,
  EXPERIENCE_LEVELS,
  WORK_MODES,
  formatLabel,
  formatPostedAgo,
  formatSalaryRange,
} from '../data/jobs';
import { useJobPortal } from '../context/useJobPortal';

export default function JobCard({ job }) {
  const location = useLocation();
  const { savedJobIds, toggleSaveJob, getApplicationForJob, openApplyModal } =
    useJobPortal();

  const isSaved = savedJobIds.includes(job.id);
  const existingApp = getApplicationForJob(job.id);
  const visibleSkills = job.skills.slice(0, 4);
  const remainingSkills = job.skills.length - visibleSkills.length;

  return (
    <article className={`job-card ${job.featured ? 'featured' : ''}`}>
      <div className="job-card-top">
        <div className="job-identity">
          <div
            className="company-avatar"
            style={{ backgroundColor: job.brandColor }}
            aria-hidden="true"
          >
            {job.companyInitials}
          </div>
          <div style={{ minWidth: 0 }}>
            <Link
              to={`/jobs/${job.id}`}
              state={{ fromSearch: location.search }}
              className="job-title-link"
            >
              {job.title}
            </Link>
            <div className="company-line">
              <span className="company-name">{job.company}</span>
              {job.verified && (
                <span className="verified-badge" title="Verified employer">
                  <BadgeCheck size={14} />
                  Verified
                </span>
              )}
              <span>·</span>
              <span>{job.department}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          className={`save-icon-btn ${isSaved ? 'saved' : ''}`}
          onClick={() => toggleSaveJob(job.id)}
          aria-label={isSaved ? `Unsave ${job.title}` : `Save ${job.title}`}
          aria-pressed={isSaved}
          title={isSaved ? 'Remove from saved' : 'Save job'}
        >
          <Bookmark size={17} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="job-meta-row">
        <span className={`mode-pill ${job.workMode}`}>
          {formatLabel(WORK_MODES, job.workMode)}
        </span>
        <span className="salary-pill">
          {formatSalaryRange(job.salaryMin, job.salaryMax)}
        </span>
        <span className="meta-item">
          <MapPin size={14} />
          {job.location}
        </span>
        <span className="meta-item">
          <Layers size={14} />
          {formatLabel(EXPERIENCE_LEVELS, job.experienceLevel)} ·{' '}
          {formatLabel(EMPLOYMENT_TYPES, job.employmentType)}
        </span>
        <span className="meta-item">
          <Clock size={14} />
          {formatPostedAgo(job.postedDaysAgo)}
        </span>
      </div>

      <p className="job-summary">{job.summary}</p>

      <div className="job-card-footer">
        <div className="skills-list">
          {visibleSkills.map((skill) => (
            <span key={skill} className="skill-tag">
              {skill}
            </span>
          ))}
          {remainingSkills > 0 && (
            <span className="skill-tag">+{remainingSkills}</span>
          )}
        </div>

        <div className="card-actions">
          <Link
            to={`/jobs/${job.id}`}
            state={{ fromSearch: location.search }}
            className="btn btn-secondary btn-sm"
          >
            View Details
          </Link>
          {existingApp ? (
            <Link to="/applications" className="applied-badge">
              <CheckCircle2 size={15} />
              Applied
            </Link>
          ) : (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => openApplyModal(job)}
            >
              Quick Apply
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
