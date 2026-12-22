import { useCallback, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MapPin,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import {
  EMPLOYMENT_TYPES,
  EXPERIENCE_LEVELS,
  SALARY_THRESHOLDS,
  WORK_MODES,
  formatLabel,
  matchesJobFilters,
} from '../data/jobs';
import { useJobPortal } from '../context/useJobPortal';
import FilterSidebar from '../components/FilterSidebar';
import JobCard from '../components/JobCard';

function parseArrayParam(searchParams, key) {
  const values = searchParams.getAll(key);
  if (values.length > 0) return values;
  return [];
}

export default function JobsPage() {
  const { jobs } = useJobPortal();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filters = useMemo(
    () => ({
      q: searchParams.get('q') || '',
      loc: searchParams.get('loc') || '',
      remote: parseArrayParam(searchParams, 'remote'),
      exp: parseArrayParam(searchParams, 'exp'),
      type: parseArrayParam(searchParams, 'type'),
      dept: parseArrayParam(searchParams, 'dept'),
      minSalary: searchParams.get('minSalary') || '0',
      sort: searchParams.get('sort') || 'relevant',
    }),
    [searchParams]
  );

  const updateParam = useCallback(
    (key, value) => {
      const next = new URLSearchParams(searchParams);
      if (!value || value === '0') {
        next.delete(key);
      } else {
        next.set(key, value);
      }
      setSearchParams(next, { replace: true });
    },
    [searchParams, setSearchParams]
  );

  const toggleFacet = useCallback(
    (key, value) => {
      const next = new URLSearchParams(searchParams);
      const current = next.getAll(key);
      next.delete(key);
      const updated = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];
      updated.forEach((item) => next.append(key, item));
      setSearchParams(next, { replace: true });
    },
    [searchParams, setSearchParams]
  );

  const resetAllFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filteredJobs = useMemo(() => {
    const matched = jobs.filter((job) => matchesJobFilters(job, filters));
    return [...matched].sort((a, b) => {
      if (filters.sort === 'newest') return a.postedDaysAgo - b.postedDaysAgo;
      if (filters.sort === 'salary-desc') return b.salaryMax - a.salaryMax;
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return a.postedDaysAgo - b.postedDaysAgo;
    });
  }, [jobs, filters]);

  const activeChips = useMemo(() => {
    const chips = [];
    if (filters.q) {
      chips.push({
        id: 'q',
        label: `Keyword: "${filters.q}"`,
        onRemove: () => updateParam('q', ''),
      });
    }
    if (filters.loc) {
      chips.push({
        id: 'loc',
        label: `Location: "${filters.loc}"`,
        onRemove: () => updateParam('loc', ''),
      });
    }
    filters.remote.forEach((val) =>
      chips.push({
        id: `remote-${val}`,
        label: formatLabel(WORK_MODES, val),
        onRemove: () => toggleFacet('remote', val),
      })
    );
    if (filters.minSalary && filters.minSalary !== '0') {
      chips.push({
        id: 'minSalary',
        label: `Salary: ${formatLabel(SALARY_THRESHOLDS, filters.minSalary)}`,
        onRemove: () => updateParam('minSalary', '0'),
      });
    }
    filters.exp.forEach((val) =>
      chips.push({
        id: `exp-${val}`,
        label: formatLabel(EXPERIENCE_LEVELS, val),
        onRemove: () => toggleFacet('exp', val),
      })
    );
    filters.dept.forEach((val) =>
      chips.push({
        id: `dept-${val}`,
        label: val,
        onRemove: () => toggleFacet('dept', val),
      })
    );
    filters.type.forEach((val) =>
      chips.push({
        id: `type-${val}`,
        label: formatLabel(EMPLOYMENT_TYPES, val),
        onRemove: () => toggleFacet('type', val),
      })
    );
    return chips;
  }, [filters, updateParam, toggleFacet]);

  return (
    <>
      <section className="search-hero">
        <div className="container">
          <div className="hero-eyebrow">
            <Sparkles size={13} />
            <span>{JOBS.length} Curated Tech & Product Openings</span>
          </div>
          <h1 className="hero-title">Find your next high-impact role</h1>
          <p className="hero-subtitle">
            Search across verified engineering, design, product, and data teams with
            transparent salary bands and live URL-synced filters.
          </p>

          <form
            className="search-bar"
            role="search"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="search-field">
              <Search size={18} />
              <input
                type="text"
                aria-label="Search jobs by title, company, or skill"
                placeholder="Role, company, or skill (e.g. React, Design Systems, Python)..."
                value={filters.q}
                onChange={(e) => updateParam('q', e.target.value)}
              />
              {filters.q && (
                <button
                  type="button"
                  className="clear-input-btn"
                  aria-label="Clear keyword search"
                  onClick={() => updateParam('q', '')}
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="search-field">
              <MapPin size={18} />
              <input
                type="text"
                aria-label="Filter by city, state, or region"
                placeholder="City, region, or US/Global..."
                value={filters.loc}
                onChange={(e) => updateParam('loc', e.target.value)}
              />
              {filters.loc && (
                <button
                  type="button"
                  className="clear-input-btn"
                  aria-label="Clear location search"
                  onClick={() => updateParam('loc', '')}
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => toggleFacet('remote', 'remote')}
              aria-pressed={filters.remote.includes('remote')}
            >
              {filters.remote.includes('remote') ? 'Remote Only ✓' : 'Remote Only'}
            </button>
          </form>
        </div>
      </section>

      <main className="container portal-layout">
        <div className="desktop-sidebar">
          <FilterSidebar
            filters={filters}
            onToggleFacet={toggleFacet}
            onSalaryChange={(val) => updateParam('minSalary', val)}
            onResetAll={resetAllFilters}
            activeCount={activeChips.length}
          />
        </div>

        <section aria-label="Job listings">
          <div className="results-toolbar">
            <p className="results-summary">
              Showing <strong>{filteredJobs.length}</strong> of{' '}
              <strong>{JOBS.length}</strong> open positions
            </p>

            <div className="toolbar-actions">
              <button
                type="button"
                className="btn btn-secondary btn-sm mobile-filter-trigger"
                onClick={() => setMobileFiltersOpen(true)}
              >
                <SlidersHorizontal size={15} />
                Filters
                {activeChips.length > 0 && ` (${activeChips.length})`}
              </button>

              <label className="meta-item" style={{ gap: 6 }}>
                <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                  Sort:
                </span>
                <select
                  aria-label="Sort job results"
                  className="sort-select"
                  value={filters.sort}
                  onChange={(e) => updateParam('sort', e.target.value)}
                >
                  <option value="relevant">Featured & Recent</option>
                  <option value="newest">Newest First</option>
                  <option value="salary-desc">Highest Salary</option>
                </select>
              </label>
            </div>
          </div>

          {activeChips.length > 0 && (
            <div className="active-chips" aria-label="Active filters">
              {activeChips.map((chip) => (
                <span key={chip.id} className="filter-chip">
                  {chip.label}
                  <button
                    type="button"
                    aria-label={`Remove ${chip.label} filter`}
                    onClick={chip.onRemove}
                  >
                    <X size={13} />
                  </button>
                </span>
              ))}
              <button
                type="button"
                className="filter-reset-btn"
                onClick={resetAllFilters}
              >
                Clear all
              </button>
            </div>
          )}

          {filteredJobs.length > 0 ? (
            <div className="jobs-grid">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Search size={22} />
              </div>
              <h3>No roles match your current filters</h3>
              <p>
                Try broadening your keyword search, lowering the minimum salary
                threshold, or clearing one of your selected facets.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={resetAllFilters}
              >
                Reset All Filters
              </button>
            </div>
          )}
        </section>
      </main>

      {mobileFiltersOpen && (
        <div
          className="mobile-drawer-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Filter jobs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileFiltersOpen(false);
          }}
        >
          <div className="mobile-drawer-panel">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 12,
              }}
            >
              <h2 style={{ fontSize: '1.05rem' }}>Filter Roles</h2>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setMobileFiltersOpen(false)}
              >
                <X size={18} /> Done
              </button>
            </div>
            <FilterSidebar
              filters={filters}
              onToggleFacet={toggleFacet}
              onSalaryChange={(val) => updateParam('minSalary', val)}
              onResetAll={resetAllFilters}
              activeCount={activeChips.length}
            />
          </div>
        </div>
      )}
    </>
  );
}
