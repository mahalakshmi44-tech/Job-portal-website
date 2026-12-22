import { CheckCircle2, Info, X } from 'lucide-react';
import { useJobPortal } from '../context/useJobPortal';

export default function Toast() {
  const { toast, dismissToast } = useJobPortal();

  if (!toast) return null;

  return (
    <div className={`toast ${toast.tone}`} role="status" aria-live="polite">
      {toast.tone === 'success' ? (
        <CheckCircle2 size={18} color="#10b981" />
      ) : (
        <Info size={18} color="#60a5fa" />
      )}
      <span>{toast.message}</span>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        style={{
          background: 'transparent',
          border: 'none',
          color: '#cbd5e1',
          display: 'inline-flex',
          padding: 2,
        }}
      >
        <X size={15} />
      </button>
    </div>
  );
}
