import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="container" style={{ padding: '48px 20px' }}>
      <div className="empty-state">
        <div className="empty-state-icon">
          <Compass size={22} />
        </div>
        <h3>Page not found</h3>
        <p>
          The page you are looking for doesn’t exist or may have moved. Head back
          to the job board to explore open positions.
        </p>
        <Link to="/" className="btn btn-primary">
          Return to Job Board
        </Link>
      </div>
    </main>
  );
}
