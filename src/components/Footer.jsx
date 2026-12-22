import { Database, Server } from 'lucide-react';
import { useJobPortal } from '../context/useJobPortal';

const TECH_STACK = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'Bootstrap 5',
  'React',
  'Node.js + Express',
  'SQLite',
];

export default function Footer() {
  const { apiStatus } = useJobPortal();
  const isOnline = apiStatus?.state === 'connected';

  return (
    <footer className="site-footer border-top bg-white mt-auto">
      <div className="container py-4">
        <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3">
          <div>
            <div className="fw-bold text-dark mb-1">BeaconHire</div>
            <div className="small text-secondary">
              Curated Tech &amp; Product Job Portal
            </div>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-2">
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="badge rounded-pill text-bg-light border fw-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center justify-content-between gap-2 pt-3 mt-3 border-top small text-secondary">
          <div className="d-flex flex-wrap align-items-center gap-3">
            <span className="d-inline-flex align-items-center gap-1">
              <Server size={14} />
              <span>
                API:{' '}
                <strong className={isOnline ? 'text-success' : 'text-secondary'}>
                  {apiStatus?.state === 'loading'
                    ? 'Connecting...'
                    : isOnline
                      ? apiStatus.backend
                      : 'Offline (Local Mode)'}
                </strong>
              </span>
            </span>
            <span className="d-inline-flex align-items-center gap-1">
              <Database size={14} />
              <span>
                DB:{' '}
                <strong className={isOnline ? 'text-success' : 'text-secondary'}>
                  {isOnline
                    ? `${apiStatus.database} · ${apiStatus.storage}`
                    : 'LocalStorage fallback'}
                </strong>
              </span>
            </span>
          </div>

          <a
            href="https://github.com/mahalakshmi44-tech/Job-portal-website"
            target="_blank"
            rel="noreferrer"
            className="text-decoration-none text-primary fw-medium"
          >
            GitHub Repository
          </a>
        </div>
      </div>
    </footer>
  );
}
