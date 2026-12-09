import { useEffect, useState, useCallback } from 'react';
import { INITIAL_APPLICATIONS, APPLICATION_STAGES, JOBS } from '../data/jobs';
import { JobPortalContext } from './useJobPortal';

const STORAGE_KEYS = {
  saved: 'beaconhire_saved_jobs_v1',
  applications: 'beaconhire_applications_v1',
};

function readStoredJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function JobPortalProvider({ children }) {
  const [savedJobIds, setSavedJobIds] = useState(() =>
    readStoredJSON(STORAGE_KEYS.saved, ['fe-react-northstar', 'ml-eng-prisma'])
  );

  const [applications, setApplications] = useState(() =>
    readStoredJSON(STORAGE_KEYS.applications, INITIAL_APPLICATIONS)
  );

  const [applyingJob, setApplyingJob] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedJobIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedJobIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.applications, JSON.stringify(applications));
    } catch {
      // Ignore storage quota errors
    }
  }, [applications]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message, tone = 'info') => {
    setToast({ id: Date.now(), message, tone });
  }, []);

  const toggleSaveJob = useCallback(
    (jobId) => {
      setSavedJobIds((prev) => {
        const exists = prev.includes(jobId);
        const next = exists ? prev.filter((id) => id !== jobId) : [...prev, jobId];
        const job = JOBS.find((j) => j.id === jobId);
        showToast(
          exists
            ? `Removed ${job ? job.title : 'role'} from saved jobs`
            : `Saved ${job ? job.title : 'role'}`,
          exists ? 'info' : 'success'
        );
        return next;
      });
    },
    [showToast]
  );

  const getApplicationForJob = useCallback(
    (jobId) => applications.find((app) => app.jobId === jobId && !app.withdrawn),
    [applications]
  );

  const submitApplication = useCallback(
    (job, formValues) => {
      const nowIso = new Date().toISOString();
      const dateStr = nowIso.slice(0, 10);
      const newApp = {
        id: `app-${Date.now()}`,
        jobId: job.id,
        applicantName: formValues.fullName.trim(),
        applicantEmail: formValues.email.trim(),
        applicantPhone: formValues.phone.trim(),
        portfolioUrl: formValues.portfolioUrl.trim(),
        experienceYears: formValues.experienceYears,
        expectedSalary: formValues.expectedSalary.trim(),
        resumeFileName: formValues.resumeFile.name,
        resumeFileSize: formValues.resumeFile.sizeLabel,
        coverNote: formValues.coverNote.trim(),
        screeningAnswer: formValues.screeningAnswer.trim(),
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
            label: `Submitted resume (${formValues.resumeFile.name})`,
          },
        ],
      };

      setApplications((prev) => [newApp, ...prev.filter((a) => a.jobId !== job.id)]);
      showToast(`Application sent to ${job.company}!`, 'success');
      return newApp;
    },
    [showToast]
  );

  const advanceApplicationStage = useCallback(
    (applicationId) => {
      const nowIso = new Date().toISOString();
      const dateStr = nowIso.slice(0, 10);

      setApplications((prev) =>
        prev.map((app) => {
          if (app.id !== applicationId || app.rejected || app.withdrawn) return app;
          const idx = APPLICATION_STAGES.findIndex((s) => s.id === app.stage);
          if (idx === -1 || idx >= APPLICATION_STAGES.length - 1) return app;
          const nextStage = APPLICATION_STAGES[idx + 1];
          return {
            ...app,
            stage: nextStage.id,
            updatedAt: nowIso,
            timeline: [
              ...app.timeline,
              {
                stage: nextStage.id,
                date: dateStr,
                label: `Moved to ${nextStage.label}`,
              },
            ],
          };
        })
      );
      showToast('Application stage updated', 'success');
    },
    [showToast]
  );

  const updateApplicationNotes = useCallback((applicationId, notes) => {
    const nowIso = new Date().toISOString();
    setApplications((prev) =>
      prev.map((app) =>
        app.id === applicationId ? { ...app, notes, updatedAt: nowIso } : app
      )
    );
  }, []);

  const withdrawApplication = useCallback(
    (applicationId) => {
      setApplications((prev) => prev.filter((app) => app.id !== applicationId));
      showToast('Application withdrawn from tracker', 'info');
    },
    [showToast]
  );

  const resetDemoApplications = useCallback(() => {
    setApplications(INITIAL_APPLICATIONS);
    showToast('Restored sample applications', 'info');
  }, [showToast]);

  const openApplyModal = useCallback((job) => {
    setApplyingJob(job);
  }, []);

  const closeApplyModal = useCallback(() => {
    setApplyingJob(null);
  }, []);

  return (
    <JobPortalContext.Provider
      value={{
        savedJobIds,
        toggleSaveJob,
        applications,
        getApplicationForJob,
        submitApplication,
        advanceApplicationStage,
        updateApplicationNotes,
        withdrawApplication,
        resetDemoApplications,
        applyingJob,
        openApplyModal,
        closeApplyModal,
        toast,
        showToast,
        dismissToast: () => setToast(null),
      }}
    >
      {children}
    </JobPortalContext.Provider>
  );
}
