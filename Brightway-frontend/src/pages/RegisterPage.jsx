import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LockClosedIcon, EnvelopeIcon, UserIcon, ArrowRightIcon, CheckCircleIcon } from "@heroicons/react/24/solid";
import { apiCall } from "../utils";
import logo from "../assets/brightway_consultancy.svg";
import Seo from "../Seo";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [success, setSuccess] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!username || !email || !password || !confirmPassword) {
      setErrorMsg("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return;
    }

    setIsLoading(true);
    setErrorMsg("");

    try {
      const response = await apiCall.post("/auth/register", {
        username,
        email,
        password,
      });

      if (response.status === 201) {
        setSuccess(true);
        setTimeout(() => {
          navigate("/login", {
            state: { message: "Account created successfully! Please sign in." },
          });
        }, 2500);
      } else {
        setErrorMsg(response.data.message || "Registration failed. Please try again.");
      }
    } catch (err) {
      console.error("Register error:", err);
      setErrorMsg(err.response?.data?.message || "Failed to register. Email may already be in use.");
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#E4F1FA] via-white to-[#E4F1FA] flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full text-center border border-gray-100">
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircleIcon className="w-12 h-12 text-green-500 animate-bounce" />
          </div>
          <h2 className="text-3xl font-extrabold text-[#2C3F63] mb-3">Registration Successful!</h2>
          <p className="text-gray-500 mb-6">
            Your account has been created. Redirecting you to the sign-in page...
          </p>
          <div className="w-full bg-gray-100 rounded-full h-1">
            <div className="bg-green-500 h-1 rounded-full animate-[loading_2.5s_ease-in-out]" style={{ width: '100%' }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E4F1FA] via-white to-[#E4F1FA] flex items-center justify-center px-4 py-12 sm:py-16">
      <a href="#main-content" className="skip-link">Skip to registration form</a>
      <Seo title="Register | Brightway Consultancy" description="Create an account with Brightway Consultancy." type="website" />

      <main id="main-content" tabIndex={-1} className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 sm:p-10 max-w-md w-full relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#F48E20]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#2C3F63]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center mb-8 relative z-10">
          <Link to="/" className="inline-block mb-6">
            <img src={logo} alt="Brightway Consultancy" className="h-12 w-auto mx-auto" />
          </Link>
          <h2 className="text-3xl font-extrabold text-[#2C3F63] tracking-tight">Create Account</h2>
          <p className="text-gray-500 mt-2 text-sm leading-relaxed">
            Create your free account to apply, upload documents, and track progress in your dashboard.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4 relative z-10">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2C3F63] mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <UserIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                required
                placeholder="John Doe"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setErrorMsg("");
                }}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#F48E20]/40 focus:border-[#F48E20] bg-white transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2C3F63] mb-1.5">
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
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#F48E20]/40 focus:border-[#F48E20] bg-white transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2C3F63] mb-1.5">
              Password
            </label>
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
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#F48E20]/40 focus:border-[#F48E20] bg-white transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2C3F63] mb-1.5">
              Confirm Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <LockClosedIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setErrorMsg("");
                }}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#F48E20]/40 focus:border-[#F48E20] bg-white transition-all"
              />
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-600 font-semibold text-center">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-xl bg-[#2C3F63] text-white font-bold text-sm hover:bg-[#1a2744] active:scale-98 transition-all shadow-lg shadow-[#2C3F63]/10 flex items-center justify-center gap-2 group disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                Register
                <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500 relative z-10 border-t border-gray-100 pt-5">
          Already have an account?{" "}
          <Link to="/login" className="text-[#F48E20] font-bold hover:underline">
            Sign In
          </Link>
        </div>
      </main>
    </div>
  );
};

export default RegisterPage;
