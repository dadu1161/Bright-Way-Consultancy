import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { LockClosedIcon, EnvelopeIcon, ArrowRightIcon } from "@heroicons/react/24/solid";
import { apiCall } from "../utils";
import logo from "../assets/brightway_consultancy.svg";
import Seo from "../Seo";

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const redirectPath = location.state?.from || "/dashboard";

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg("Please fill in all fields.");
      return;
    }

    setIsLoading(true);
    setErrorMsg("");

    try {
      const response = await apiCall.post("/auth/login", { email, password });
      if (response.status === 200 && response.data.token) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("userEmail", email);
        // Navigate to dashboard or from page
        navigate(redirectPath, { replace: true });
        // Force header re-render by dispatching a custom event
        window.dispatchEvent(new Event("auth-change"));
      } else {
        setErrorMsg(response.data.message || "Invalid email or password.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setErrorMsg(err.response?.data?.message || "Failed to log in. Please check your credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E4F1FA] via-white to-[#E4F1FA] flex items-center justify-center px-4 py-12 sm:py-16">
      <a href="#main-content" className="skip-link">Skip to sign in form</a>
      <Seo title="Sign In | Brightway Consultancy" description="Sign in to check your application status." type="website" />
      
      <main id="main-content" tabIndex={-1} className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 sm:p-10 max-w-md w-full relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#F48E20]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#2C3F63]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center mb-8 relative z-10">
          <Link to="/" className="inline-block mb-6">
            <img src={logo} alt="Brightway Consultancy" className="h-12 w-auto mx-auto" />
          </Link>
          <h2 className="text-3xl font-extrabold text-[#2C3F63] tracking-tight">Welcome Back</h2>
          <p className="text-gray-500 mt-2 text-sm">
            Sign in to view your applications, track progress, and get updates — no tracking codes needed.
          </p>
        </div>

        {location.state?.message && (
          <div className="mb-6 p-3 bg-orange-50 border border-orange-100 rounded-xl text-xs text-orange-700 text-center font-medium">
            {location.state.message}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5 relative z-10">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2C3F63] mb-2">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <EnvelopeIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrorMsg("");
                }}
                className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#F48E20]/40 focus:border-[#F48E20] bg-white transition-all"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2C3F63]">
                Password
              </label>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <LockClosedIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrorMsg("");
                }}
                className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#F48E20]/40 focus:border-[#F48E20] bg-white transition-all"
              />
            </div>
          </div>

          {errorMsg && (
            <div className="p-3.5 bg-red-50 border border-red-100 rounded-xl text-xs text-red-600 font-semibold text-center">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 rounded-xl bg-[#2C3F63] text-white font-bold text-sm hover:bg-[#1a2744] active:scale-98 transition-all shadow-lg shadow-[#2C3F63]/10 flex items-center justify-center gap-2 group disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                Sign In
                <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-500 relative z-10 border-t border-gray-100 pt-6">
          Don't have an account?{" "}
          <Link to="/register" className="text-[#F48E20] font-bold hover:underline">
            Register Now
          </Link>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;
