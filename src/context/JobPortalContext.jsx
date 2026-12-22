import { useCallback, useEffect, useState } from 'react';
import { APPLICATION_STAGES, INITIAL_APPLICATIONS, JOBS } from '../data/jobs';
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

async function apiRequest(path, options = {}) {
  const response = await fetch(path, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  if (!response.ok) {
    throw new Error(`API ${response.status}: ${path}`);
  }
  return response.json();
}

export function JobPortalProvider({ children }) {
  const [jobs, setJobs] = useState(JOBS);
  const [savedJobIds, setSavedJobIds] = useState(() =>
    readStoredJSON(STORAGE_KEYS.saved, ['fe-react-northstar', 'ml-eng-prisma'])
  );

  const [applications, setApplications] = useState(() =>
    readStoredJSON(STORAGE_KEYS.applications, INITIAL_APPLICATIONS)
  );

  const [apiStatus, setApiStatus] = useState({ state: 'loading' });
  const [applyingJob, setApplyingJob] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let active = true;

    async function hydrateFromApi() {
      try {
        const [health, jobsRes, savedRes, appsRes] = await Promise.all([
          apiRequest('/api/health'),
          apiRequest('/api/jobs'),
          apiRequest('/api/saved'),
          apiRequest('/api/applications'),
        ]);

        if (!active) return;

        if (Array.isArray(jobsRes.jobs) && jobsRes.jobs.length > 0) {
          setJobs(jobsRes.jobs);
        }
        if (Array.isArray(savedRes.savedJobIds)) {
          setSavedJobIds(savedRes.savedJobIds);
        }
        if (Array.isArray(appsRes.applications)) {
          setApplications(appsRes.applications);
        }
        setApiStatus({
          state: 'connected',
          backend: health.backend,
          database: health.database,
          storage: health.storage,
        });
      } catch {
        if (!active) return;
        setApiStatus({ state: 'offline' });
      }
    }

    hydrateFromApi();
    return () => {
      active = false;
    };
  }, []);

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
      const exists = savedJobIds.includes(jobId);
      const job = jobs.find((j) => j.id === jobId);

      setSavedJobIds((prev) =>
        prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
      );
      showToast(
        exists
          ? `Removed ${job ? job.title : 'role'} from saved jobs`
          : `Saved ${job ? job.title : 'role'}`,
        exists ? 'info' : 'success'
      );

      apiRequest(`/api/saved/${encodeURIComponent(jobId)}`, {
        method: exists ? 'DELETE' : 'POST',
      })
        .then((res) => {
          if (Array.isArray(res.savedJobIds)) {
            setSavedJobIds(res.savedJobIds);
          }
        })
        .catch(() => {
          // LocalStorage fallback remains active
        });
    },
    [jobs, savedJobIds, showToast]
  );

  const getApplicationForJob = useCallback(
    (jobId) => applications.find((app) => app.jobId === jobId && !app.withdrawn),
    [applications]
  );

  const submitApplication = useCallback(
    (job, formValues) => {
      const nowIso = new Date().toISOString();
      const dateStr = nowIso.slice(0, 10);
      const optimisticApp = {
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

      setApplications((prev) => [optimisticApp, ...prev.filter((a) => a.jobId !== job.id)]);
      showToast(`Application sent to ${job.company}!`, 'success');

      apiRequest('/api/applications', {
        method: 'POST',
        body: JSON.stringify({ jobId: job.id, formValues }),
      })
        .then((res) => {
          if (res.application) {
            setApplications((prev) => [
              res.application,
              ...prev.filter((a) => a.jobId !== job.id && a.id !== optimisticApp.id),
            ]);
          }
        })
        .catch(() => {
          // LocalStorage fallback remains active
        });

      return optimisticApp;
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

      apiRequest(`/api/applications/${encodeURIComponent(applicationId)}`, {
        method: 'PATCH',
        body: JSON.stringify({ action: 'advance' }),
      })
        .then((res) => {
          if (res.application) {
            setApplications((prev) =>
              prev.map((a) => (a.id === res.application.id ? res.application : a))
            );
          }
        })
        .catch(() => {
          // LocalStorage fallback remains active
        });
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

    apiRequest(`/api/applications/${encodeURIComponent(applicationId)}`, {
      method: 'PATCH',
      body: JSON.stringify({ notes }),
    }).catch(() => {
      // LocalStorage fallback remains active
    });
  }, []);

  const withdrawApplication = useCallback(
    (applicationId) => {
      setApplications((prev) => prev.filter((app) => app.id !== applicationId));
      showToast('Application withdrawn from tracker', 'info');

      apiRequest(`/api/applications/${encodeURIComponent(applicationId)}`, {
        method: 'DELETE',
      }).catch(() => {
        // LocalStorage fallback remains active
      });
    },
    [showToast]
  );

  const resetDemoApplications = useCallback(() => {
    setApplications(INITIAL_APPLICATIONS);
    showToast('Restored sample applications', 'info');

    apiRequest('/api/applications/reset', { method: 'POST' })
      .then((res) => {
        if (Array.isArray(res.applications)) {
          setApplications(res.applications);
        }
      })
      .catch(() => {
        // LocalStorage fallback remains active
      });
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
        jobs,
        apiStatus,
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
