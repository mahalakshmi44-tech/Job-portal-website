import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { JobPortalProvider } from './context/JobPortalContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ApplicationModal from './components/ApplicationModal';
import Toast from './components/Toast';
import JobsPage from './pages/JobsPage';
import JobDetailPage from './pages/JobDetailPage';
import ApplicationsPage from './pages/ApplicationsPage';
import SavedJobsPage from './pages/SavedJobsPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <JobPortalProvider>
        <div className="app-shell">
          <Navbar />
          <div className="app-content">
            <Routes>
              <Route path="/" element={<JobsPage />} />
              <Route path="/jobs/:id" element={<JobDetailPage />} />
              <Route path="/applications" element={<ApplicationsPage />} />
              <Route path="/saved" element={<SavedJobsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
          <Footer />
          <ApplicationModal />
          <Toast />
        </div>
      </JobPortalProvider>
    </BrowserRouter>
  );
}
