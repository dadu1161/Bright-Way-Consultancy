import { Link } from "react-router-dom";
import {
  AcademicCapIcon,
  MapPinIcon,
  CalendarDaysIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from "@heroicons/react/24/outline";
import { useState } from "react";
import ApplicationTimeline from "./ApplicationTimeline";
import DocumentCenter from "./DocumentCenter";
import { getActionRequired, getCurrentStepIndex, TIMELINE_STEPS } from "../../lib/applicationProgress";

const statusBadge = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  "Under Review": "bg-blue-50 text-blue-700 border-blue-200",
  "Interview Scheduled": "bg-purple-50 text-purple-700 border-purple-200",
  Approved: "bg-green-50 text-green-700 border-green-200",
  Rejected: "bg-red-50 text-red-700 border-red-200",
};

export default function ApplicationCard({ application }) {
  const [expanded, setExpanded] = useState(true);
  const action = getActionRequired(application);
  const currentStep = TIMELINE_STEPS[getCurrentStepIndex(application)];
  const badge = statusBadge[application.status] || statusBadge.Pending;

  return (
    <article className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      <header className="bg-gradient-to-r from-[#2C3F63]/5 to-[#E4F1FA]/30 px-6 py-5 border-b border-gray-100">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 shrink-0">
              <AcademicCapIcon className="w-6 h-6 text-[#2C3F63]" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#2C3F63]">
                {application.desiredLevelOfStudy || "University Application"}
              </h2>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <MapPinIcon className="w-4 h-4 text-[#F48E20]" />
                  {application.countryOfStudy || "Country TBD"}
                </span>
                <span className="flex items-center gap-1">
                  <CalendarDaysIcon className="w-4 h-4" />
                  {new Date(application.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
          <span className={`self-start text-xs font-bold px-3 py-1.5 rounded-full border ${badge}`}>
            {application.status || "Pending"}
          </span>
        </div>

        <div className="mt-5">
          <ApplicationTimeline application={application} compact />
          <p className="text-xs text-gray-500 mt-2">
            Current stage: <span className="font-semibold text-[#2C3F63]">{currentStep?.label}</span>
          </p>
        </div>
      </header>

      <div className="px-6 py-5 bg-[#F48E20]/5 border-b border-orange-100/50">
        <p className="text-sm font-bold text-[#2C3F63]">{action.title}</p>
        <p className="text-sm text-gray-600 mt-1">{action.detail}</p>
        {action.cta && action.href && (
          <Link
            to={action.href}
            className="inline-flex mt-3 text-sm font-bold text-[#F48E20] hover:underline"
          >
            {action.cta} →
          </Link>
        )}
      </div>

      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-center gap-2 py-3 text-xs font-bold text-gray-500 hover:bg-gray-50 transition-colors border-b border-gray-50"
        aria-expanded={expanded}
      >
        {expanded ? "Hide details" : "Show full timeline & documents"}
        {expanded ? <ChevronUpIcon className="w-4 h-4" /> : <ChevronDownIcon className="w-4 h-4" />}
      </button>

      {expanded && (
        <div className="p-6 grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Journey timeline</h3>
            <ApplicationTimeline application={application} />
          </div>
          <DocumentCenter application={application} />
          <div className="xl:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-gray-50">
            {[
              ["Applicant", application.fullName],
              ["Email", application.email],
              ["Phone", application.phone],
              ["Major / CGPA", `${application.major || "—"} (${application.cgpa ?? "—"})`],
            ].map(([label, value]) => (
              <div key={label} className="text-sm">
                <p className="text-gray-400 text-xs">{label}</p>
                <p className="font-semibold text-[#2C3F63] truncate">{value}</p>
              </div>
            ))}
          </div>
          {application.statusDescription && (
            <div className="xl:col-span-3 p-4 rounded-xl bg-[#F8FAFC] border border-gray-100 text-sm text-gray-600">
              <span className="font-bold text-[#2C3F63]">Advisor note: </span>
              {application.statusDescription}
            </div>
          )}
        </div>
      )}
    </article>
  );
}
