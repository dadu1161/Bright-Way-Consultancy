import { useState } from "react";
import { BellIcon, XMarkIcon } from "@heroicons/react/24/outline";

const typeStyles = {
  success: "bg-green-50 border-green-100 text-green-800",
  warning: "bg-amber-50 border-amber-100 text-amber-900",
  info: "bg-blue-50 border-blue-100 text-blue-900",
};

export default function NotificationPanel({ notifications = [] }) {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(new Set());
  const visible = notifications.filter((n) => !dismissed.has(n.id));
  const unread = visible.length;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="relative p-2.5 rounded-xl border border-gray-100 bg-white hover:bg-gray-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F48E20]/40"
        aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
      >
        <BellIcon className="w-5 h-5 text-[#2C3F63]" />
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F48E20] text-white text-[10px] font-bold flex items-center justify-center">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>

      {open && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40"
            aria-label="Close notifications"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-full mt-2 z-50 w-[min(100vw-2rem,380px)] bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-50">
              <h3 className="text-sm font-bold text-[#2C3F63]">Notifications</h3>
              <button type="button" onClick={() => setOpen(false)} className="p-1 rounded-lg hover:bg-gray-50">
                <XMarkIcon className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto nav-scrollbar">
              {visible.length === 0 ? (
                <p className="p-6 text-sm text-gray-500 text-center">You're all caught up.</p>
              ) : (
                visible.map((n) => (
                  <div
                    key={n.id}
                    className={`p-4 border-b border-gray-50 last:border-0 ${typeStyles[n.type] || typeStyles.info}`}
                  >
                    <div className="flex justify-between gap-2">
                      <p className="text-sm font-bold">{n.title}</p>
                      <button
                        type="button"
                        onClick={() => setDismissed((s) => new Set(s).add(n.id))}
                        className="text-xs opacity-60 hover:opacity-100 shrink-0"
                      >
                        Dismiss
                      </button>
                    </div>
                    <p className="text-xs mt-1 opacity-90 leading-relaxed">{n.message}</p>
                    {n.time && (
                      <p className="text-[10px] mt-2 opacity-60">
                        {new Date(n.time).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
