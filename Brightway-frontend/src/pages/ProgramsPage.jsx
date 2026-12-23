import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { COUNTRY_OPTIONS, DEGREE_LEVELS, PROGRAMS_DATA } from "../data/programsData";
import { Badge, Card, EmptyState, Field, Input, LinkButton, Notice, PageHeader, Select } from "../ui";
import { useTitle } from "../lib/useTitle";

export default function ProgramsPage() {
  useTitle("Programs");
  const [params, setParams] = useSearchParams();
  const country = params.get("country") || "";
  const level = params.get("level") || "All";
  const q = params.get("q") || "";

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === "All") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return PROGRAMS_DATA.filter((p) => {
      if (country && p.country !== country && !(p.countries || []).includes(country)) return false;
      if (level !== "All" && p.level !== level) return false;
      if (term && !`${p.name} ${p.university} ${p.country}`.toLowerCase().includes(term)) return false;
      return true;
    });
  }, [country, level, q]);

  return (
    <div>
      <PageHeader title="Programs">Search the catalog, then start an application for the program you like.</PageHeader>
      <div className="mb-6">
        <Notice title="Sample catalog">
          These programs are example data for the demonstration. Fees, deadlines and requirements are illustrative. A counselor
          would confirm the real details.
        </Notice>
      </div>

      <div className="mb-8 grid gap-4 md:grid-cols-3">
        <Field label="Search" htmlFor="q">
          <Input id="q" value={q} onChange={(e) => update("q", e.target.value)} placeholder="Program or university" />
        </Field>
        <Field label="Destination" htmlFor="country">
          <Select id="country" value={country} onChange={(e) => update("country", e.target.value)}>
            <option value="">All destinations</option>
            {COUNTRY_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
          </Select>
        </Field>
        <Field label="Level" htmlFor="level">
          <Select id="level" value={level} onChange={(e) => update("level", e.target.value)}>
            {DEGREE_LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
          </Select>
        </Field>
      </div>

      <p className="mb-4 text-sm text-muted" aria-live="polite">{results.length} program{results.length === 1 ? "" : "s"} found</p>

      {results.length === 0 ? (
        <EmptyState
          title="No programs match"
          action={<Link to="/programs" className="font-semibold underline underline-offset-4">Clear filters</Link>}
        >
          Try a different destination or level.
        </EmptyState>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {results.map((p) => (
            <Card key={p.id} className="flex flex-col">
              <div className="flex flex-wrap gap-2">
                <Badge>{p.country}</Badge>
                <Badge>{p.level}</Badge>
                {p.hasScholarship && <Badge tone="amber">Scholarship info</Badge>}
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight">{p.name}</h2>
              <p className="text-muted">{p.university}</p>
              <p className="mt-3 flex-1 leading-relaxed">{p.desc}</p>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div><dt className="text-muted">Duration</dt><dd className="font-medium">{p.duration}</dd></div>
                <div><dt className="text-muted">Tuition (sample)</dt><dd className="font-medium">{p.tuition}</dd></div>
              </dl>
              <div className="mt-5">
                <LinkButton to={`/apply?program=${encodeURIComponent(p.id)}`} variant="dark" className="w-full">
                  Apply for this program
                </LinkButton>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
