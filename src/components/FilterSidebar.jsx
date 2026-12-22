import { SlidersHorizontal } from 'lucide-react';
import {
  DEPARTMENTS,
  EMPLOYMENT_TYPES,
  EXPERIENCE_LEVELS,
  SALARY_THRESHOLDS,
  WORK_MODES,
  matchesJobFilters,
} from '../data/jobs';
import { useJobPortal } from '../context/useJobPortal';

export default function FilterSidebar({
  filters,
  onToggleFacet,
  onSalaryChange,
  onResetAll,
  activeCount,
}) {
  const { jobs } = useJobPortal();

  const countFor = (facetName, predicate) =>
    jobs.filter(
      (job) => matchesJobFilters(job, filters, facetName) && predicate(job)
    ).length;

  return (
    <aside className="filter-sidebar" aria-label="Job filters">
      <div className="filter-header">
        <span className="filter-header-title">
          <SlidersHorizontal size={16} />
          Faceted Filters
        </span>
        {activeCount > 0 && (
          <button type="button" className="filter-reset-btn" onClick={onResetAll}>
            Clear ({activeCount})
          </button>
        )}
      </div>

      <div className="filter-group">
        <div className="filter-group-title">Work Arrangement</div>
        <div className="filter-options">
          {WORK_MODES.map((mode) => {
            const count = countFor('remote', (j) => j.workMode === mode.value);
            const checked = filters.remote.includes(mode.value);
            return (
              <label
                key={mode.value}
                className={`filter-option ${count === 0 && !checked ? 'disabled' : ''}`}
              >
                <span className="filter-option-left">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleFacet('remote', mode.value)}
                  />
                  <span>{mode.label}</span>
                </span>
                <span className="filter-count">{count}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="filter-group">
        <div className="filter-group-title">Minimum Salary</div>
        <div className="filter-options">
          {SALARY_THRESHOLDS.map((tier) => {
            const count = countFor('minSalary', (j) =>
              Number(tier.value) === 0 ? true : j.salaryMax >= Number(tier.value)
            );
            const checked = (filters.minSalary || '0') === tier.value;
            return (
              <label key={tier.value} className="filter-option">
                <span className="filter-option-left">
                  <input
                    type="radio"
                    name="minSalary"
                    value={tier.value}
                    checked={checked}
                    onChange={() => onSalaryChange(tier.value)}
                  />
                  <span>{tier.label}</span>
                </span>
                <span className="filter-count">{count}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="filter-group">
        <div className="filter-group-title">Experience Level</div>
        <div className="filter-options">
          {EXPERIENCE_LEVELS.map((level) => {
            const count = countFor('exp', (j) => j.experienceLevel === level.value);
            const checked = filters.exp.includes(level.value);
            return (
              <label
                key={level.value}
                className={`filter-option ${count === 0 && !checked ? 'disabled' : ''}`}
              >
                <span className="filter-option-left">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleFacet('exp', level.value)}
                  />
                  <span>{level.label}</span>
                </span>
                <span className="filter-count">{count}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="filter-group">
        <div className="filter-group-title">Department</div>
        <div className="filter-options">
          {DEPARTMENTS.map((dept) => {
            const count = countFor('dept', (j) => j.department === dept);
            const checked = filters.dept.includes(dept);
            return (
              <label
                key={dept}
                className={`filter-option ${count === 0 && !checked ? 'disabled' : ''}`}
              >
                <span className="filter-option-left">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleFacet('dept', dept)}
                  />
                  <span>{dept}</span>
                </span>
                <span className="filter-count">{count}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="filter-group">
        <div className="filter-group-title">Employment Type</div>
        <div className="filter-options">
          {EMPLOYMENT_TYPES.map((t) => {
            const count = countFor('type', (j) => j.employmentType === t.value);
            const checked = filters.type.includes(t.value);
            return (
              <label
                key={t.value}
                className={`filter-option ${count === 0 && !checked ? 'disabled' : ''}`}
              >
                <span className="filter-option-left">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleFacet('type', t.value)}
                  />
                  <span>{t.label}</span>
                </span>
                <span className="filter-count">{count}</span>
              </label>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
