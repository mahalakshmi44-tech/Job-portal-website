import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  FileText,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import { useJobPortal } from '../context/useJobPortal';
import { formatSalaryRange } from '../data/jobs';

const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];
const MAX_FILE_BYTES = 5 * 1024 * 1024;

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

export default function ApplicationModal() {
  const { applyingJob, closeApplyModal, submitApplication } = useJobPortal();
  if (!applyingJob) return null;

  return (
    <ApplicationModalDialog
      key={applyingJob.id}
      applyingJob={applyingJob}
      closeApplyModal={closeApplyModal}
      submitApplication={submitApplication}
    />
  );
}

function ApplicationModalDialog({
  applyingJob,
  closeApplyModal,
  submitApplication,
}) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    portfolioUrl: '',
    experienceYears: '2–5 years',
    expectedSalary: '',
    coverNote: '',
    screeningAnswer: '',
    resumeFile: null,
  });
  const [errors, setErrors] = useState({});
  const [isDragging, setIsDragging] = useState(false);
  const [submittedApp, setSubmittedApp] = useState(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeApplyModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [closeApplyModal]);

  const handleFileSelection = (file) => {
    if (!file) return;
    const lowerName = file.name.toLowerCase();
    const validExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!validExt) {
      setErrors((prev) => ({
        ...prev,
        resumeFile: 'Please upload a .pdf, .doc, or .docx file.',
      }));
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setErrors((prev) => ({
        ...prev,
        resumeFile: 'File exceeds the 5 MB size limit.',
      }));
      return;
    }

    setErrors((prev) => ({ ...prev, resumeFile: undefined }));
    setForm((prev) => ({
      ...prev,
      resumeFile: {
        name: file.name,
        size: file.size,
        sizeLabel: formatBytes(file.size),
      },
    }));
  };

  const attachSampleResume = () => {
    setErrors((prev) => ({ ...prev, resumeFile: undefined }));
    setForm((prev) => ({
      ...prev,
      resumeFile: {
        name: 'Candidate_Resume_2026.pdf',
        size: 348160,
        sizeLabel: '340 KB',
      },
    }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (form.portfolioUrl.trim()) {
      try {
        const parsed = new URL(form.portfolioUrl.trim());
        if (!['http:', 'https:'].includes(parsed.protocol)) {
          nextErrors.portfolioUrl = 'URL must start with http:// or https://';
        }
      } catch {
        nextErrors.portfolioUrl = 'Enter a valid URL (e.g. https://github.com/you).';
      }
    }
    if (!form.resumeFile) {
      nextErrors.resumeFile = 'Please attach your resume before submitting.';
    }
    if (!form.screeningAnswer.trim()) {
      nextErrors.screeningAnswer = 'Please answer the role screening question.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const created = submitApplication(applyingJob, form);
    setSubmittedApp(created);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeApplyModal();
      }}
    >
      <div className="modal-dialog">
        <div className="modal-header">
          <div>
            <h2 id="apply-modal-title" style={{ fontSize: '1.15rem' }}>
              {submittedApp ? 'Application Submitted' : `Apply to ${applyingJob.company}`}
            </h2>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
              {applyingJob.title} · {formatSalaryRange(applyingJob.salaryMin, applyingJob.salaryMax)}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={closeApplyModal}
            aria-label="Close application modal"
            style={{ padding: 6 }}
          >
            <X size={19} />
          </button>
        </div>

        {submittedApp ? (
          <>
            <div className="modal-body" style={{ textAlign: 'center', padding: '36px 24px' }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  background: 'var(--emerald-soft)',
                  color: 'var(--emerald)',
                  display: 'grid',
                  placeItems: 'center',
                  margin: '0 auto 14px',
                }}
              >
                <CheckCircle2 size={30} />
              </div>
              <h3 style={{ fontSize: '1.22rem', marginBottom: 8 }}>
                Your application is on its way!
              </h3>
              <p
                style={{
                  color: 'var(--ink-secondary)',
                  fontSize: '0.93rem',
                  maxWidth: 440,
                  margin: '0 auto 18px',
                }}
              >
                We sent your resume (<strong>{submittedApp.resumeFileName}</strong>) to{' '}
                <strong>{applyingJob.company}</strong>. You can monitor stage updates and
                interview notes anytime in your tracker.
              </p>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={closeApplyModal}
              >
                Continue Browsing
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  closeApplyModal();
                  navigate('/applications');
                }}
              >
                Track Application
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-field">
                  <label className="form-label" htmlFor="app-fullName">
                    Full Name <span className="required-star">*</span>
                  </label>
                  <input
                    id="app-fullName"
                    type="text"
                    className={`form-input ${errors.fullName ? 'has-error' : ''}`}
                    placeholder="Alex Morgan"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, fullName: e.target.value }))
                    }
                  />
                  {errors.fullName && (
                    <span className="field-error">{errors.fullName}</span>
                  )}
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="app-email">
                    Email Address <span className="required-star">*</span>
                  </label>
                  <input
                    id="app-email"
                    type="email"
                    className={`form-input ${errors.email ? 'has-error' : ''}`}
                    placeholder="alex@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="app-phone">
                    Phone Number
                  </label>
                  <input
                    id="app-phone"
                    type="tel"
                    className="form-input"
                    placeholder="(555) 012-3456"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                  />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="app-portfolio">
                    LinkedIn / Portfolio URL
                  </label>
                  <input
                    id="app-portfolio"
                    type="url"
                    className={`form-input ${errors.portfolioUrl ? 'has-error' : ''}`}
                    placeholder="https://github.com/username"
                    value={form.portfolioUrl}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, portfolioUrl: e.target.value }))
                    }
                  />
                  {errors.portfolioUrl && (
                    <span className="field-error">{errors.portfolioUrl}</span>
                  )}
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="app-exp">
                    Relevant Experience
                  </label>
                  <select
                    id="app-exp"
                    className="form-select"
                    value={form.experienceYears}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, experienceYears: e.target.value }))
                    }
                  >
                    <option value="0–2 years">0–2 years</option>
                    <option value="2–5 years">2–5 years</option>
                    <option value="5–8 years">5–8 years</option>
                    <option value="8+ years">8+ years</option>
                  </select>
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="app-salary">
                    Target Compensation (Optional)
                  </label>
                  <input
                    id="app-salary"
                    type="text"
                    className="form-input"
                    placeholder="e.g. $165,000"
                    value={form.expectedSalary}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, expectedSalary: e.target.value }))
                    }
                  />
                </div>

                <div className="form-field full">
                  <span className="form-label">
                    Resume / CV <span className="required-star">*</span>
                  </span>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx"
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      handleFileSelection(file);
                      e.target.value = '';
                    }}
                  />

                  {form.resumeFile ? (
                    <div className="resume-file-card">
                      <div className="resume-file-info">
                        <FileText size={20} color="#059669" />
                        <div style={{ minWidth: 0 }}>
                          <div className="resume-file-name">
                            {form.resumeFile.name}
                          </div>
                          <div className="field-hint">
                            {form.resumeFile.sizeLabel} · Ready to submit
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-danger-ghost btn-sm"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, resumeFile: null }))
                        }
                        aria-label="Remove uploaded resume"
                      >
                        <Trash2 size={15} /> Remove
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`dropzone ${isDragging ? 'dragging' : ''} ${
                        errors.resumeFile ? 'has-error' : ''
                      }`}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setIsDragging(false);
                        const dropped = e.dataTransfer.files?.[0];
                        handleFileSelection(dropped);
                      }}
                    >
                      <UploadCloud
                        size={26}
                        color="var(--accent)"
                        style={{ marginBottom: 6 }}
                      />
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                        Drag &amp; drop your resume here
                      </div>
                      <div className="field-hint" style={{ marginTop: 4 }}>
                        PDF, DOC, or DOCX up to 5 MB
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'center',
                          flexWrap: 'wrap',
                          gap: 8,
                          marginTop: 12,
                        }}
                      >
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          Browse Files
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={attachSampleResume}
                        >
                          Attach Sample Resume PDF
                        </button>
                      </div>
                    </div>
                  )}

                  {errors.resumeFile && (
                    <span className="field-error">{errors.resumeFile}</span>
                  )}
                </div>

                <div className="form-field full">
                  <label className="form-label" htmlFor="app-screening">
                    {applyingJob.screeningQuestion}{' '}
                    <span className="required-star">*</span>
                  </label>
                  <textarea
                    id="app-screening"
                    rows={3}
                    className={`form-textarea ${
                      errors.screeningAnswer ? 'has-error' : ''
                    }`}
                    placeholder="Share a concise, specific response..."
                    value={form.screeningAnswer}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        screeningAnswer: e.target.value,
                      }))
                    }
                  />
                  {errors.screeningAnswer && (
                    <span className="field-error">{errors.screeningAnswer}</span>
                  )}
                </div>

                <div className="form-field full">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <label className="form-label" htmlFor="app-cover">
                      Cover Note (Optional)
                    </label>
                    <span className="field-hint">
                      {form.coverNote.length}/600
                    </span>
                  </div>
                  <textarea
                    id="app-cover"
                    rows={3}
                    maxLength={600}
                    className="form-textarea"
                    placeholder="Highlight relevant projects or why you're excited about this team..."
                    value={form.coverNote}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, coverNote: e.target.value }))
                    }
                  />
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={closeApplyModal}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Submit Application
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
