import { createContext, useContext } from 'react';

export const JobPortalContext = createContext(null);

export function useJobPortal() {
  const ctx = useContext(JobPortalContext);
  if (!ctx) {
    throw new Error('useJobPortal must be used inside JobPortalProvider');
  }
  return ctx;
}
