import { TIMELINE_STEPS, getCurrentStepIndex } from "../../lib/applicationProgress";

export default function ApplicationTimeline({ application, compact = false }) {
  const current = getCurrentStepIndex(application);

  if (compact) {
    const step = TIMELINE_STEPS[current];
    const pct = Math.round((current / (TIMELINE_STEPS.length - 1)) * 100);
    return (
      <div>
        <div className="flex justify-between text-xs mb-2">
          <span className="font-semibold text-[#2C3F63]">{step?.label}</span>
          <span className="text-gray-400">{pct}% complete</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#F48E20] to-[#2C3F63] rounded-full transition-all duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-100 md:left-1/2 md:-translate-x-px" />
      <ol className="space-y-0">
        {TIMELINE_STEPS.map((step, idx) => {
          const done = idx < current;
          const active = idx === current;
          const upcoming = idx > current;

          return (
            <li
              key={step.id}
              className={`relative flex gap-4 pb-8 last:pb-0 md:gap-0 md:items-center ${
                idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div className={`flex-1 ${idx % 2 === 0 ? "md:text-right md:pr-8" : "md:text-left md:pl-8"} hidden md:block`}>
                {idx % 2 === 0 && (
                  <p className={`text-sm font-bold ${active ? "text-[#F48E20]" : done ? "text-[#2C3F63]" : "text-gray-300"}`}>
                    {step.label}
                  </p>
                )}
              </div>

              <div
                className={`relative z-10 shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                  done
                    ? "bg-[#F48E20] border-[#F48E20] text-white"
                    : active
                      ? "bg-[#2C3F63] border-[#2C3F63] text-white ring-4 ring-[#2C3F63]/15 scale-110"
                      : "bg-white border-gray-200 text-gray-300"
                }`}
                aria-current={active ? "step" : undefined}
              >
                {done ? "✓" : idx + 1}
              </div>

              <div className={`flex-1 min-w-0 ${idx % 2 !== 0 ? "md:text-right md:pr-8" : "md:text-left md:pl-8"} md:hidden`}>
                <p className={`text-sm font-bold ${active ? "text-[#F48E20]" : done ? "text-[#2C3F63]" : "text-gray-300"}`}>
                  {step.label}
                </p>
              </div>

              <div className={`flex-1 ${idx % 2 !== 0 ? "md:text-right md:pr-8" : "md:text-left md:pl-8"} hidden md:block`}>
                {idx % 2 !== 0 && (
                  <p className={`text-sm font-bold ${active ? "text-[#F48E20]" : done ? "text-[#2C3F63]" : "text-gray-300"}`}>
                    {step.label}
                  </p>
                )}
              </div>

              {upcoming && idx === current + 1 && (
                <span className="sr-only">Upcoming: {step.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
