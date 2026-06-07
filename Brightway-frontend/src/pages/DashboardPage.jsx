import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  UserCircleIcon,
  PlusIcon,
  ArrowRightOnRectangleIcon,
  CalendarDaysIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import { apiCall } from "../utils";
import logo from "../assets/brightway_consultancy.svg";
import Seo from "../Seo";
import { useAuth } from "../hooks/useAuth";
import ApplicationCard from "../components/dashboard/ApplicationCard";
import NotificationPanel from "../components/dashboard/NotificationPanel";
import {
  buildNotifications,
  getProfileCompletion,
  getUpcomingDeadlines,
  getActionRequired,
  getCurrentStepIndex,
  TIMELINE_STEPS,
  SCHOLARSHIP_SUGGESTIONS,
} from "../lib/applicationProgress";

export default function DashboardPage() {
  const { userEmail, logout } = useAuth({ redirectTo: "/dashboard" });
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setIsLoading(true);
        setErrorMsg("");
        const res = await apiCall.get("/applications");
        if (res.status === 200) {
          setApplications(res.data || []);
        } else {
          setErrorMsg("Failed to retrieve your applications.");
        }
      } catch (err) {
        console.error("Fetch applications error:", err);
        setErrorMsg("Could not load your applications. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchApplications();
  }, []);

  const notifications = useMemo(() => buildNotifications(applications), [applications]);
  const profilePct = useMemo(() => getProfileCompletion(applications, userEmail), [applications, userEmail]);
  const deadlines = useMemo(() => getUpcomingDeadlines(applications), [applications]);
  const primaryApp = applications[0];
  const primaryAction = getActionRequired(primaryApp);
  const currentStage = primaryApp ? TIMELINE_STEPS[getCurrentStepIndex(primaryApp)]?.label : null;

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <a href="#main-content" className="skip-link">Skip to dashboard</a>
      <Seo
        title="My Dashboard | Brightway Consultancy"
        description="Track your study abroad applications, documents, and deadlines in one place."
        type="website"
      />

      <header className="bg-white border-b border-gray-100 fixed top-0 left-0 right-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <Link to="/" className="shrink-0">
            <img src={logo} alt="Brightway Consultancy" className="h-9 sm:h-10 w-auto" />
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <NotificationPanel notifications={notifications} />
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 border border-orange-100 text-sm text-[#F48E20] font-semibold max-w-[200px]">
              <UserCircleIcon className="w-5 h-5 shrink-0" />
              <span className="truncate">{userEmail}</span>
            </div>
            <button
              type="button"
              onClick={logout}
              className="flex items-center gap-1.5 min-h-[44px] px-3 py-2 rounded-xl text-sm font-bold text-gray-500 hover:text-red-600 hover:bg-red-50 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F48E20]"
              aria-label="Sign out"
            >
              <ArrowRightOnRectangleIcon className="w-5 h-5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="max-w-7xl mx-auto pt-20 sm:pt-24 pb-20 sm:pb-16 px-4 sm:px-6" tabIndex={-1}>
        {/* Hero / status summary */}
        <section className="mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#F48E20] mb-1">Student portal</p>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2C3F63]">Welcome back</h1>
              <p className="text-gray-500 text-sm mt-1">
                {applications.length > 0
                  ? `You have ${applications.length} application${applications.length > 1 ? "s" : ""} in progress.`
                  : "Start your first application — no tracking codes needed."}
              </p>
            </div>
            <Link to="/apply" className="inline-flex items-center justify-center gap-2 bg-[#F48E20] hover:bg-[#d97c1a] text-white font-bold text-sm px-5 py-3 rounded-xl shadow-md transition-all shrink-0">
              <PlusIcon className="w-4 h-4 stroke-[3]" />
              New Application
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Current status</p>
              <p className="text-lg font-extrabold text-[#2C3F63] mt-1 truncate">
                {currentStage || "Not started"}
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Action required</p>
              <p className="text-sm font-bold text-[#F48E20] mt-1 line-clamp-2">{primaryAction.title}</p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Profile complete</p>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#2C3F63] rounded-full transition-all"
                    style={{ width: `${profilePct}%` }}
                  />
                </div>
                <span className="text-sm font-bold text-[#2C3F63]">{profilePct}%</span>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Alerts</p>
              <p className="text-lg font-extrabold text-[#2C3F63] mt-1">
                {notifications.length} notification{notifications.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>
        </section>

        {isLoading ? (
          <div className="bg-white rounded-3xl border border-gray-100 p-20 flex flex-col items-center shadow-sm">
            <div className="w-12 h-12 border-4 border-orange-100 border-t-[#F48E20] rounded-full animate-spin mb-4" />
            <p className="text-gray-500 font-medium">Loading your applications…</p>
          </div>
        ) : errorMsg ? (
          <div className="bg-white rounded-3xl border border-red-100 p-12 text-center shadow-sm">
            <p className="text-xl font-bold text-[#2C3F63] mb-2">Unable to load dashboard</p>
            <p className="text-gray-500 mb-6">{errorMsg}</p>
            <button type="button" onClick={() => window.location.reload()} className="px-6 py-2.5 bg-[#2C3F63] text-white text-sm font-bold rounded-xl">
              Retry
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-2 space-y-6">
              {applications.length === 0 ? (
                <div className="bg-white rounded-3xl border border-gray-100 p-12 sm:p-16 text-center shadow-sm">
                  <div className="w-20 h-20 bg-orange-50 text-[#F48E20] rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
                    🎓
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#2C3F63] mb-3">No applications yet</h2>
                  <p className="text-gray-500 mb-8 max-w-md mx-auto">
                    Create an account, submit your application, and track every step here — automatically. No codes to remember.
                  </p>
                  <Link to="/apply" className="inline-flex items-center gap-2 bg-[#2C3F63] text-white font-bold px-8 py-3.5 rounded-xl hover:bg-[#1a2744] transition-all">
                    Start Application
                  </Link>
                </div>
              ) : (
                applications.map((app) => <ApplicationCard key={app._id} application={app} />)
              )}
            </div>

            <aside className="space-y-6">
              {deadlines.length > 0 && (
                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <CalendarDaysIcon className="w-5 h-5 text-[#F48E20]" />
                    <h3 className="text-sm font-bold text-[#2C3F63]">Upcoming deadlines</h3>
                  </div>
                  <ul className="space-y-4">
                    {deadlines.flatMap((d) =>
                      d.items.map((item, i) => (
                        <li key={`${d.appId}-${i}`} className="text-sm border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                          <p className="font-semibold text-[#2C3F63]">{item.label}</p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {d.program} · {d.country}
                          </p>
                          <p className={`text-xs font-bold mt-1 ${item.urgent ? "text-red-600" : "text-gray-400"}`}>
                            {item.date.toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })}
                          </p>
                        </li>
                      ))
                    )}
                  </ul>
                </div>
              )}

              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <SparklesIcon className="w-5 h-5 text-[#F48E20]" />
                  <h3 className="text-sm font-bold text-[#2C3F63]">Scholarship opportunities</h3>
                </div>
                <ul className="space-y-3">
                  {SCHOLARSHIP_SUGGESTIONS.map((s) => (
                    <li key={s.name}>
                      <Link to={s.href} className="block p-3 rounded-xl bg-[#F8FAFC] hover:bg-orange-50 border border-gray-50 transition-colors">
                        <p className="text-sm font-bold text-[#2C3F63]">{s.name}</p>
                        <p className="text-xs text-gray-500">{s.country} · {s.coverage}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-br from-[#2C3F63] to-[#1a2744] rounded-2xl p-6 text-white">
                <h3 className="font-bold mb-2">Need help?</h3>
                <p className="text-sm text-white/80 mb-4">Book a free consultation with our study-abroad advisors.</p>
                <Link to="/bookconsulting" className="inline-block text-sm font-bold bg-white text-[#2C3F63] px-4 py-2.5 rounded-xl hover:bg-orange-50 transition-colors">
                  Book consulting →
                </Link>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
