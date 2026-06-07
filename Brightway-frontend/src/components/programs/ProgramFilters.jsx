import { MagnifyingGlassIcon, FunnelIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { COUNTRY_OPTIONS, TUITION_RANGES, DEGREE_LEVELS } from "../../data/programsData";

export default function ProgramFilters({
  search,
  onSearchChange,
  level,
  onLevelChange,
  country,
  onCountryChange,
  tuitionRange,
  onTuitionChange,
  scholarshipOnly,
  onScholarshipChange,
  fullyFundedOnly,
  onFullyFundedChange,
  activeFilterCount,
  onClearAll,
  mobileOpen,
  onMobileToggle,
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Search — always visible */}
      <div className="p-4 sm:p-5 border-b border-gray-50">
        <label htmlFor="program-search" className="sr-only">
          Search programs
        </label>
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" aria-hidden />
          <input
            id="program-search"
            type="search"
            role="searchbox"
            placeholder="Search by program, university, or country…"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 min-h-[48px] rounded-xl border border-gray-200 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#F48E20]/40 focus:border-[#F48E20] bg-white"
            autoComplete="off"
          />
        </div>
      </div>

      {/* Mobile filter toggle */}
      <button
        type="button"
        onClick={onMobileToggle}
        className="lg:hidden w-full flex items-center justify-between px-4 py-3.5 min-h-[48px] text-sm font-bold text-[#2C3F63] border-b border-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F48E20]"
        aria-expanded={mobileOpen}
        aria-controls="program-filter-panel"
      >
        <span className="flex items-center gap-2">
          <FunnelIcon className="w-5 h-5 text-[#F48E20]" aria-hidden />
          Filters
          {activeFilterCount > 0 && (
            <span className="bg-[#F48E20] text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {activeFilterCount}
            </span>
          )}
        </span>
        <span className="text-gray-400 text-xs">{mobileOpen ? "Hide" : "Show"}</span>
      </button>

      <div
        id="program-filter-panel"
        className={`${mobileOpen ? "block" : "hidden"} lg:block p-4 sm:p-5 space-y-5`}
      >
        {/* Degree level */}
        <fieldset>
          <legend className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Degree level</legend>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Degree level filter">
            {DEGREE_LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => onLevelChange(lvl)}
                aria-pressed={level === lvl}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F48E20] ${
                  level === lvl
                    ? "bg-[#2C3F63] text-white"
                    : "bg-[#F8FAFC] text-gray-600 border border-gray-100 hover:border-gray-200"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </fieldset>

        {/* Country */}
        <fieldset>
          <legend className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Country</legend>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Country filter">
            <button
              type="button"
              onClick={() => onCountryChange("All")}
              aria-pressed={country === "All"}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F48E20] ${
                country === "All" ? "bg-[#2C3F63] text-white" : "bg-[#F8FAFC] text-gray-600 border border-gray-100"
              }`}
            >
              All countries
            </button>
            {COUNTRY_OPTIONS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => onCountryChange(c)}
                aria-pressed={country === c}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F48E20] ${
                  country === c ? "bg-[#2C3F63] text-white" : "bg-[#F8FAFC] text-gray-600 border border-gray-100"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </fieldset>

        {/* Tuition */}
        <fieldset>
          <legend className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Tuition range</legend>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Tuition range filter">
            {TUITION_RANGES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => onTuitionChange(r.id)}
                aria-pressed={tuitionRange === r.id}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F48E20] ${
                  tuitionRange === r.id ? "bg-[#F48E20] text-white" : "bg-[#F8FAFC] text-gray-600 border border-gray-100"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </fieldset>

        {/* Scholarship toggles */}
        <fieldset>
          <legend className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Scholarships</legend>
          <div className="space-y-2">
            <label className="flex items-center gap-3 min-h-[44px] cursor-pointer">
              <input
                type="checkbox"
                checked={scholarshipOnly}
                onChange={(e) => onScholarshipChange(e.target.checked)}
                className="w-5 h-5 rounded border-gray-300 text-[#F48E20] focus:ring-[#F48E20]"
              />
              <span className="text-sm font-medium text-[#2C3F63]">Scholarship available only</span>
            </label>
            <label className="flex items-center gap-3 min-h-[44px] cursor-pointer">
              <input
                type="checkbox"
                checked={fullyFundedOnly}
                onChange={(e) => onFullyFundedChange(e.target.checked)}
                className="w-5 h-5 rounded border-gray-300 text-[#F48E20] focus:ring-[#F48E20]"
              />
              <span className="text-sm font-medium text-[#2C3F63]">Fully funded only</span>
            </label>
          </div>
        </fieldset>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="flex items-center gap-1.5 text-sm font-bold text-[#F48E20] hover:underline min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F48E20] rounded-lg px-1"
          >
            <XMarkIcon className="w-4 h-4" aria-hidden />
            Clear all filters
          </button>
        )}
      </div>
    </div>
  );
}
