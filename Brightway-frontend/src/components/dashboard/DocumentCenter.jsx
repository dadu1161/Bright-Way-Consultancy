import { DocumentCheckIcon, ExclamationCircleIcon, ClockIcon } from "@heroicons/react/24/outline";
import { getDocumentItems } from "../../lib/applicationProgress";

const statusConfig = {
  uploaded: { icon: DocumentCheckIcon, label: "Uploaded", className: "text-green-600 bg-green-50 border-green-100" },
  missing: { icon: ExclamationCircleIcon, label: "Missing", className: "text-red-600 bg-red-50 border-red-100" },
  pending_review: { icon: ClockIcon, label: "Under review", className: "text-amber-600 bg-amber-50 border-amber-100" },
  optional: { icon: ClockIcon, label: "Optional", className: "text-gray-500 bg-gray-50 border-gray-100" },
};

export default function DocumentCenter({ application }) {
  const docs = getDocumentItems(application);
  const missingCount = docs.filter((d) => d.required && d.status === "missing").length;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-[#2C3F63]">Document Center</h3>
        {missingCount > 0 && (
          <span className="text-xs font-bold text-red-600 bg-red-50 px-2.5 py-1 rounded-full">
            {missingCount} missing
          </span>
        )}
      </div>
      <ul className="space-y-3">
        {docs.map((doc) => {
          const cfg = statusConfig[doc.status] || statusConfig.optional;
          const Icon = cfg.icon;
          return (
            <li
              key={doc.id}
              className={`flex items-center gap-3 p-3 rounded-xl border ${cfg.className}`}
            >
              <Icon className="w-5 h-5 shrink-0" aria-hidden />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{doc.label}</p>
                <p className="text-xs opacity-80">{cfg.label}{doc.required ? " · Required" : ""}</p>
              </div>
            </li>
          );
        })}
      </ul>
      {missingCount > 0 && (
        <p className="mt-4 text-xs text-gray-500 leading-relaxed">
          Need to update documents? Contact your advisor or submit a new application with corrected files.
        </p>
      )}
    </div>
  );
}
