import {
  ClockIcon,
  MapPinIcon,
  AcademicCapIcon,
  BanknotesIcon,
  CalendarDaysIcon,
  SparklesIcon,
  ScaleIcon,
} from "@heroicons/react/24/outline";
import { formatDeadline, isDeadlineUrgent } from "../../data/programsData";

export default function ProgramCard({
  program,
  onApply,
  onCompareToggle,
  isCompared,
  compareDisabled,
}) {
  const urgent = isDeadlineUrgent(program.deadline);

  return (
    <article
      className={`group bg-white rounded-2xl border flex flex-col h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 focus-within:ring-2 focus-within:ring-[#F48E20]/40 ${
        isCompared ? "border-[#F48E20] ring-2 ring-[#F48E20]/20" : "border-gray-100 shadow-sm"
      }`}
    >
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide bg-[#F48E20]/10 text-[#F48E20]">
            {program.level}
          </span>
          {program.featured && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-[#2C3F63] text-white">
              <SparklesIcon className="w-3 h-3" aria-hidden /> Featured
            </span>
          )}
          {program.fullyFunded && (
            <span className="inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-green-50 text-green-700 border border-green-100">
              Fully funded
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-[#2C3F63] leading-snug mb-1 group-hover:text-[#F48E20] transition-colors">
          {program.name}
        </h3>
        <p className="text-sm font-semibold text-gray-600 mb-3 flex items-start gap-1.5">
          <AcademicCapIcon className="w-4 h-4 shrink-0 mt-0.5 text-gray-400" aria-hidden />
          {program.university}
        </p>

        <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2 flex-1">
          {program.desc}
        </p>

        {/* Key facts grid */}
        <dl className="grid grid-cols-1 gap-2.5 text-sm border-t border-gray-50 pt-4 mb-4">
          <div className="flex items-center justify-between gap-2">
            <dt className="flex items-center gap-1.5 text-gray-500 shrink-0">
              <MapPinIcon className="w-4 h-4" aria-hidden /> Country
            </dt>
            <dd className="font-semibold text-[#2C3F63] text-right">{program.country}</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="flex items-center gap-1.5 text-gray-500 shrink-0">
              <ClockIcon className="w-4 h-4" aria-hidden /> Duration
            </dt>
            <dd className="font-semibold text-[#2C3F63]">{program.duration}</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="flex items-center gap-1.5 text-gray-500 shrink-0">
              <BanknotesIcon className="w-4 h-4" aria-hidden /> Tuition
            </dt>
            <dd className="font-semibold text-[#2C3F63] text-right">{program.tuition}</dd>
          </div>
          <div className="flex items-start justify-between gap-2">
            <dt className="flex items-center gap-1.5 text-gray-500 shrink-0">
              <SparklesIcon className="w-4 h-4" aria-hidden /> Scholarship
            </dt>
            <dd className={`font-semibold text-right text-xs leading-snug max-w-[55%] ${program.hasScholarship ? "text-green-700" : "text-gray-400"}`}>
              {program.scholarship}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="flex items-center gap-1.5 text-gray-500 shrink-0">
              <CalendarDaysIcon className="w-4 h-4" aria-hidden /> Deadline
            </dt>
            <dd className={`font-semibold text-right ${urgent ? "text-red-600" : "text-[#2C3F63]"}`}>
              {formatDeadline(program.deadline)}
              {urgent && <span className="sr-only"> — deadline soon</span>}
            </dd>
          </div>
        </dl>

        <div className="flex flex-col sm:flex-row gap-2 mt-auto">
          <button
            type="button"
            onClick={() => onApply(program)}
            className="flex-1 min-h-[44px] py-2.5 px-4 rounded-xl bg-[#2C3F63] text-white text-sm font-bold hover:bg-[#F48E20] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F48E20] focus-visible:ring-offset-2 transition-colors"
          >
            Apply now
          </button>
          <button
            type="button"
            onClick={() => onCompareToggle(program)}
            disabled={compareDisabled && !isCompared}
            aria-pressed={isCompared}
            aria-label={isCompared ? `Remove ${program.name} from comparison` : `Add ${program.name} to comparison`}
            className={`min-h-[44px] py-2.5 px-4 rounded-xl text-sm font-bold border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F48E20] focus-visible:ring-offset-2 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 ${
              isCompared
                ? "border-[#F48E20] bg-orange-50 text-[#F48E20]"
                : "border-gray-200 text-gray-600 hover:border-[#2C3F63] hover:text-[#2C3F63]"
            }`}
          >
            <ScaleIcon className="w-4 h-4" aria-hidden />
            {isCompared ? "Added" : "Compare"}
          </button>
        </div>
      </div>
    </article>
  );
}
