import { XMarkIcon, ScaleIcon } from "@heroicons/react/24/outline";
import { formatDeadline } from "../../data/programsData";

export default function ProgramCompareBar({ programs, onRemove, onClear, onApply }) {
  if (!programs.length) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] px-4 py-4 sm:py-5"
      role="region"
      aria-label="Program comparison"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <ScaleIcon className="w-5 h-5 text-[#F48E20]" aria-hidden />
            <h2 className="text-sm font-bold text-[#2C3F63]">
              Comparing {programs.length} program{programs.length > 1 ? "s" : ""}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-bold text-gray-500 hover:text-red-600 min-h-[44px] px-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F48E20] rounded-lg"
          >
            Clear all
          </button>
        </div>

        {/* Mobile: stacked cards; Desktop: table */}
        <div className="hidden md:grid gap-3" style={{ gridTemplateColumns: `repeat(${programs.length}, 1fr)` }}>
          {programs.map((p) => (
            <CompareColumn key={p.id} program={p} onRemove={onRemove} onApply={onApply} />
          ))}
        </div>

        <div className="md:hidden space-y-3 max-h-48 overflow-y-auto nav-scrollbar">
          {programs.map((p) => (
            <div key={p.id} className="flex items-start justify-between gap-3 p-3 bg-[#F8FAFC] rounded-xl border border-gray-100">
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#2C3F63] truncate">{p.name}</p>
                <p className="text-xs text-gray-500">{p.university} · {p.country}</p>
                <p className="text-xs font-semibold text-[#F48E20] mt-1">{p.tuition}</p>
              </div>
              <button type="button" onClick={() => onRemove(p.id)} aria-label={`Remove ${p.name}`} className="p-2 rounded-lg hover:bg-gray-100 min-w-[44px] min-h-[44px] flex items-center justify-center">
                <XMarkIcon className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CompareColumn({ program, onRemove, onApply }) {
  const rows = [
    ["University", program.university],
    ["Country", program.country],
    ["Level", program.level],
    ["Duration", program.duration],
    ["Tuition", program.tuition],
    ["Scholarship", program.scholarship],
    ["Deadline", formatDeadline(program.deadline)],
    ["CGPA", program.cgpa],
    ["IELTS", program.ielts],
  ];

  return (
    <div className="bg-[#F8FAFC] rounded-xl border border-gray-100 p-4 relative">
      <button
        type="button"
        onClick={() => onRemove(program.id)}
        className="absolute top-2 right-2 p-1.5 rounded-lg hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F48E20]"
        aria-label={`Remove ${program.name} from comparison`}
      >
        <XMarkIcon className="w-4 h-4 text-gray-400" />
      </button>
      <p className="text-sm font-bold text-[#2C3F63] pr-8 mb-3 leading-snug">{program.name}</p>
      <dl className="space-y-2 text-xs mb-4">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="text-gray-400">{label}</dt>
            <dd className="font-semibold text-[#2C3F63]">{value}</dd>
          </div>
        ))}
      </dl>
      <button
        type="button"
        onClick={() => onApply(program)}
        className="w-full min-h-[40px] py-2 rounded-lg bg-[#2C3F63] text-white text-xs font-bold hover:bg-[#F48E20] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F48E20] transition-colors"
      >
        Apply
      </button>
    </div>
  );
}
