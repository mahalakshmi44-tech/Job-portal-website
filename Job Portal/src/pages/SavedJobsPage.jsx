import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import { JOBS } from '../data/jobs';
import { useJobPortal } from '../context/useJobPortal';
import JobCard from '../components/JobCard';

export default function SavedJobsPage() {
  const { savedJobIds } = useJobPortal();

  const savedJobs = useMemo(
    () => JOBS.filter((job) => savedJobIds.includes(job.id)),
    [savedJobIds]
  );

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
            gap: 12,
          }}
        >
          <div>
            <h1 style={{ fontSize: '1.65rem', marginBottom: 4 }}>Saved Roles</h1>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.94rem' }}>
              Shortlisted opportunities you bookmarked to compare or apply later.
            </p>
          </div>
          <Link to="/" className="btn btn-primary btn-sm">
            Discover More Jobs
          </Link>
        </div>
      </section>

      <main className="container" style={{ padding: '24px 20px 60px' }}>
        {savedJobs.length > 0 ? (
          <div className="jobs-grid">
            {savedJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Bookmark size={22} />
            </div>
            <h3>No saved jobs yet</h3>
            <p>
              Click the bookmark icon on any listing to save it here while you
              compare compensation and role details.
            </p>
            <Link to="/" className="btn btn-primary">
              Browse Job Board
            </Link>
          </div>
        )}
      </main>
    </>
  );
}
