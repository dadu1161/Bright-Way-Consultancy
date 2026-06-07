import { useState, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Seo from "../Seo";
import ProgramCard from "../components/programs/ProgramCard";
import ProgramFilters from "../components/programs/ProgramFilters";
import ProgramCompareBar from "../components/programs/ProgramCompareBar";
import {
  PROGRAMS_DATA,
  POPULAR_DESTINATIONS,
  TUITION_RANGES,
  mapLevelToApply,
} from "../data/programsData";

const MAX_COMPARE = 3;

function matchesTuition(program, rangeId) {
  const range = TUITION_RANGES.find((r) => r.id === rangeId);
  if (!range || rangeId === "all") return true;
  if (rangeId === "free") return program.fullyFunded || program.tuitionMin === 0;
  const mid = (program.tuitionMin + program.tuitionMax) / 2;
  return mid >= range.min && mid <= range.max;
}

function ProgramSection({ title, subtitle, programs, onApply, compareIds, onCompareToggle, compareFull }) {
  if (!programs.length) return null;
  return (
    <section aria-labelledby={`section-${title.replace(/\s/g, "-")}`} className="mb-10 sm:mb-12">
      <header className="mb-5 sm:mb-6">
        <h2 id={`section-${title.replace(/\s/g, "-")}`} className="text-xl sm:text-2xl font-extrabold text-[#2C3F63]">
          {title}
        </h2>
        {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        {programs.map((p) => (
          <ProgramCard
            key={p.id}
            program={p}
            onApply={onApply}
            onCompareToggle={onCompareToggle}
            isCompared={compareIds.has(p.id)}
            compareDisabled={compareFull && !compareIds.has(p.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default function Programs() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("All");
  const [country, setCountry] = useState("All");
  const [tuitionRange, setTuitionRange] = useState("all");
  const [scholarshipOnly, setScholarshipOnly] = useState(false);
  const [fullyFundedOnly, setFullyFundedOnly] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [compareIds, setCompareIds] = useState(() => new Set());
  const [destinationFilter, setDestinationFilter] = useState(null);

  const activeFilterCount = useMemo(() => {
    let n = 0;
    if (level !== "All") n++;
    if (country !== "All") n++;
    if (tuitionRange !== "all") n++;
    if (scholarshipOnly) n++;
    if (fullyFundedOnly) n++;
    if (destinationFilter) n++;
    return n;
  }, [level, country, tuitionRange, scholarshipOnly, fullyFundedOnly, destinationFilter]);

  const filteredPrograms = useMemo(() => {
    const q = search.toLowerCase().trim();
    return PROGRAMS_DATA.filter((p) => {
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.university.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.country.toLowerCase().includes(q) ||
        p.countries.some((c) => c.toLowerCase().includes(q));
      const matchLevel = level === "All" || p.level === level;
      const matchCountry =
        country === "All" ||
        p.country === country ||
        p.countries.includes(country);
      const matchDest = !destinationFilter || p.country === destinationFilter || p.countries.includes(destinationFilter);
      const matchTuition = matchesTuition(p, tuitionRange);
      const matchScholarship = !scholarshipOnly || p.hasScholarship;
      const matchFunded = !fullyFundedOnly || p.fullyFunded;
      return matchSearch && matchLevel && matchCountry && matchDest && matchTuition && matchScholarship && matchFunded;
    });
  }, [search, level, country, tuitionRange, scholarshipOnly, fullyFundedOnly, destinationFilter]);

  const hasActiveFilters = search || activeFilterCount > 0;

  const featured = useMemo(
    () => (!hasActiveFilters ? PROGRAMS_DATA.filter((p) => p.featured).slice(0, 3) : []),
    [hasActiveFilters]
  );
  const recent = useMemo(
    () =>
      !hasActiveFilters
        ? PROGRAMS_DATA.filter((p) => p.recentlyAdded && !p.featured).slice(0, 3)
        : [],
    [hasActiveFilters]
  );
  const mainList = useMemo(() => {
    if (hasActiveFilters) return filteredPrograms;
    const shown = new Set([...featured, ...recent].map((p) => p.id));
    return filteredPrograms.filter((p) => !shown.has(p.id));
  }, [hasActiveFilters, filteredPrograms, featured, recent]);
  const comparePrograms = useMemo(
    () => PROGRAMS_DATA.filter((p) => compareIds.has(p.id)),
    [compareIds]
  );
  const compareFull = compareIds.size >= MAX_COMPARE;

  const handleApply = useCallback(
    (program) => {
      navigate("/apply", {
        state: {
          desiredProgram: mapLevelToApply(program.level),
          desiredCountry: program.country,
        },
      });
    },
    [navigate]
  );

  const handleCompareToggle = useCallback((program) => {
    setCompareIds((prev) => {
      const next = new Set(prev);
      if (next.has(program.id)) next.delete(program.id);
      else if (next.size < MAX_COMPARE) next.add(program.id);
      return next;
    });
  }, []);

  const clearFilters = () => {
    setLevel("All");
    setCountry("All");
    setTuitionRange("all");
    setScholarshipOnly(false);
    setFullyFundedOnly(false);
    setDestinationFilter(null);
    setSearch("");
  };

  const handleDestinationClick = (destCountry) => {
    setDestinationFilter((prev) => (prev === destCountry ? null : destCountry));
    setCountry(destCountry);
    setMobileFiltersOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-[var(--bw-surface)] min-h-screen pt-20 sm:pt-24 pb-24 sm:pb-16">
      <Seo
        title="University Programs | Brightway Consultancy"
        description="Discover study abroad programs with advanced search, filters, and comparison tools."
        type="website"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Hero */}
        <header className="text-center mb-8 sm:mb-10 pt-4">
          <span className="inline-block bg-[#F48E20]/15 text-[#F48E20] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Academic Pathways
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2C3F63] tracking-tight leading-tight">
            Find Your Perfect Program
          </h1>
          <p className="mt-3 text-gray-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Search, filter, and compare {PROGRAMS_DATA.length}+ programs across top destinations. Apply in one click.
          </p>
        </header>

        {/* Popular destinations */}
        <section aria-label="Popular destinations" className="mb-8">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">Popular destinations</h2>
          <div className="flex gap-3 overflow-x-auto pb-2 nav-scrollbar snap-x snap-mandatory -mx-1 px-1">
            {POPULAR_DESTINATIONS.map((d) => (
              <button
                key={d.country}
                type="button"
                onClick={() => handleDestinationClick(d.country)}
                aria-pressed={destinationFilter === d.country}
                className={`snap-start shrink-0 min-w-[200px] sm:min-w-[220px] text-left p-4 rounded-2xl border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F48E20] ${
                  destinationFilter === d.country
                    ? "border-[#F48E20] bg-orange-50 shadow-sm"
                    : "border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm"
                }`}
              >
                <span className="text-2xl" aria-hidden>{d.flag}</span>
                <p className="font-bold text-[#2C3F63] mt-2">{d.country}</p>
                <p className="text-xs text-gray-500 mt-0.5">{d.count} programs</p>
                <p className="text-xs text-[#F48E20] font-semibold mt-1">{d.highlight}</p>
              </button>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(280px,320px)_1fr] gap-6 lg:gap-8 items-start">
          {/* Sidebar filters */}
          <aside className="lg:sticky lg:top-24 z-10">
            <ProgramFilters
              search={search}
              onSearchChange={setSearch}
              level={level}
              onLevelChange={setLevel}
              country={country}
              onCountryChange={(c) => { setCountry(c); setDestinationFilter(c === "All" ? null : c); }}
              tuitionRange={tuitionRange}
              onTuitionChange={setTuitionRange}
              scholarshipOnly={scholarshipOnly}
              onScholarshipChange={setScholarshipOnly}
              fullyFundedOnly={fullyFundedOnly}
              onFullyFundedChange={setFullyFundedOnly}
              activeFilterCount={activeFilterCount}
              onClearAll={clearFilters}
              mobileOpen={mobileFiltersOpen}
              onMobileToggle={() => setMobileFiltersOpen((o) => !o)}
            />
          </aside>

          {/* Results */}
          <div>
            <p className="text-sm text-gray-500 mb-6" aria-live="polite" aria-atomic="true">
              <span className="font-bold text-[#2C3F63]">{filteredPrograms.length}</span>
              {" "}program{filteredPrograms.length !== 1 ? "s" : ""} found
              {search && <> for &ldquo;{search}&rdquo;</>}
            </p>

            {filteredPrograms.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-100 p-10 sm:p-16 text-center shadow-sm">
                <p className="text-4xl mb-4" aria-hidden>🔎</p>
                <h2 className="text-xl font-bold text-[#2C3F63] mb-2">No programs match your filters</h2>
                <p className="text-gray-500 text-sm mb-6 max-w-sm mx-auto">
                  Try broadening your search or clearing some filters.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#2C3F63] text-white text-sm font-bold hover:bg-[#1a2744] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F48E20] focus-visible:ring-offset-2"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <>
                {!hasActiveFilters && featured.length > 0 && (
                  <ProgramSection
                    title="Featured programs"
                    subtitle="Hand-picked opportunities with strong outcomes and support."
                    programs={featured}
                    onApply={handleApply}
                    compareIds={compareIds}
                    onCompareToggle={handleCompareToggle}
                    compareFull={compareFull}
                  />
                )}
                {!hasActiveFilters && recent.length > 0 && (
                  <ProgramSection
                    title="Recently added"
                    subtitle="New pathways added to our catalog."
                    programs={recent}
                    onApply={handleApply}
                    compareIds={compareIds}
                    onCompareToggle={handleCompareToggle}
                    compareFull={compareFull}
                  />
                )}
                <ProgramSection
                  title={hasActiveFilters ? "Search results" : "All programs"}
                  subtitle={hasActiveFilters ? undefined : "Browse the full catalog below."}
                  programs={mainList}
                  onApply={handleApply}
                  compareIds={compareIds}
                  onCompareToggle={handleCompareToggle}
                  compareFull={compareFull}
                />
              </>
            )}
          </div>
        </div>
      </div>

      <ProgramCompareBar
        programs={comparePrograms}
        onRemove={(id) => setCompareIds((s) => { const n = new Set(s); n.delete(id); return n; })}
        onClear={() => setCompareIds(new Set())}
        onApply={handleApply}
      />
    </div>
  );
}
