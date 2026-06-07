import { useState, useEffect, useCallback } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { CheckCircleIcon, ArrowLeftIcon, CheckIcon } from "@heroicons/react/24/solid";
import { apiCall } from "../utils";
import logo from "../assets/brightway_consultancy.svg";
import Seo from "../Seo";
import DragDropFile from "../components/DragDropFile";

const DRAFT_KEY = "brightway_apply_draft";
const STEPS = ["Personal", "Education", "Preferences", "Review"];

const COUNTRIES = ["USA", "Canada", "UK", "Australia", "Germany", "France", "Japan", "Europe (General)", "Other"];
const PROGRAMS = ["Undergraduate", "Postgraduate / Master's", "Doctorate / PhD", "Diploma / Certificate", "Language Course"];
const EDUCATION_LEVELS = ["High School", "Bachelor's Degree", "Master's Degree", "PhD", "Other"];

const emptyForm = {
  fullName: "", email: "", phone: "", dateOfBirth: "",
  highestEducation: "", fieldOfStudy: "", cgpa: "",
  desiredCountry: "", desiredProgram: "",
  passportFile: null, transcriptFile: null,
};

const Field = ({ label, children, error }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-sm font-semibold text-[#2C3F63]">{label}</label>
    {children}
    {error && <span className="text-xs text-red-500" role="alert">{error}</span>}
  </div>
);

const Input = ({ className = "", ...props }) => (
  <input
    {...props}
    className={`w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#F48E20]/40 focus:border-[#F48E20] bg-white transition-all ${className}`}
  />
);

const Select = ({ children, className = "", ...props }) => (
  <select
    {...props}
    className={`w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#F48E20]/40 focus:border-[#F48E20] bg-white transition-all appearance-none ${className}`}
  >
    {children}
  </select>
);

function loadDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const { form, step } = JSON.parse(raw);
    return { form: { ...emptyForm, ...form, passportFile: null, transcriptFile: null }, step: step ?? 0 };
  } catch {
    return null;
  }
}

function saveDraft(form, step) {
  const { passportFile, transcriptFile, ...text } = form;
  localStorage.setItem(DRAFT_KEY, JSON.stringify({ form: text, step, savedAt: Date.now() }));
}

const ApplyPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const prefill = location.state || {};

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login", {
        state: { from: "/apply", message: "Sign in to start or continue your application." },
      });
    }
  }, [navigate]);

  const draft = loadDraft();
  const [form, setForm] = useState(() => ({
    ...emptyForm,
    email: localStorage.getItem("userEmail") || "",
    desiredCountry: prefill.desiredCountry || draft?.form?.desiredCountry || "",
    desiredProgram: prefill.desiredProgram || draft?.form?.desiredProgram || "",
    ...(draft?.form || {}),
  }));
  const [step, setStep] = useState(draft?.step ?? 0);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [draftSaved, setDraftSaved] = useState(false);

  const persistDraft = useCallback((nextForm, nextStep) => {
    saveDraft(nextForm, nextStep);
    setDraftSaved(true);
    const t = setTimeout(() => setDraftSaved(false), 2000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    persistDraft(form, step);
  }, [form, step, persistDraft]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrorMsg("");
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    const file = files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg("File must be under 10MB.");
      return;
    }
    setForm((prev) => ({ ...prev, [name]: file }));
    setErrorMsg("");
  };

  const validate = () => {
    if (step === 0) {
      if (!form.fullName?.trim()) return "Full name is required.";
      if (!form.email?.trim()) return "Email is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return "Enter a valid email address.";
      if (!form.phone?.trim()) return "Phone number is required.";
      if (!form.dateOfBirth) return "Date of birth is required.";
    }
    if (step === 1) {
      if (!form.highestEducation) return "Select your education level.";
      if (!form.fieldOfStudy?.trim()) return "Field of study is required.";
      if (!form.cgpa?.trim()) return "CGPA / grade is required.";
      if (!form.passportFile) return "Please upload your passport or national ID.";
      if (!form.transcriptFile) return "Please upload your academic transcript.";
    }
    if (step === 2) {
      if (!form.desiredCountry) return "Select a destination country.";
      if (!form.desiredProgram) return "Select a program level.";
    }
    return null;
  };

  const handleNext = () => {
    const err = validate();
    if (err) { setErrorMsg(err); return; }
    setErrorMsg("");
    setStep((s) => s + 1);
  };

  const handleBack = () => { setStep((s) => s - 1); setErrorMsg(""); };

  const handleSubmit = async () => {
    setIsLoading(true);
    setErrorMsg("");
    try {
      const formData = new FormData();
      Object.keys(form).forEach((k) => {
        if (form[k] != null) formData.append(k, form[k]);
      });
      const res = await apiCall.post("/applications", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res.status === 200 || res.status === 201) {
        localStorage.removeItem(DRAFT_KEY);
        setSubmitted(true);
      } else {
        setErrorMsg("Something went wrong. Please try again.");
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Failed to submit. Check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#E4F1FA] to-white flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-2xl p-10 sm:p-12 max-w-md w-full text-center">
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircleIcon className="w-12 h-12 text-green-500" />
          </div>
          <h2 className="text-3xl font-extrabold text-[#2C3F63] mb-3">Application Submitted!</h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Your application is now in your dashboard. Sign in anytime to track progress — no tracking code needed.
          </p>
          <div className="flex flex-col gap-3">
            <Link to="/dashboard" className="w-full py-3.5 rounded-xl bg-[#2C3F63] text-white font-bold text-sm hover:bg-[#1a2744] transition-colors">
              View My Dashboard
            </Link>
            <button type="button" onClick={() => navigate("/")} className="w-full py-3 rounded-xl border border-gray-200 text-gray-600 font-bold text-sm hover:bg-gray-50 transition-colors">
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E4F1FA] via-white to-[#E4F1FA]">
      <a href="#main-content" className="skip-link">Skip to application form</a>
      <Seo title="Apply Now | Brightway Consultancy" description="Apply for university admission with Brightway Consultancy." type="website" />

      <div className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 sm:px-6 py-3 flex items-center justify-between">
        <Link to="/">
          <img src={logo} alt="Brightway Consultancy" className="h-10 w-auto" />
        </Link>
        <div className="flex items-center gap-3">
          {draftSaved && (
            <span className="text-xs font-semibold text-green-600 hidden sm:inline">Draft saved</span>
          )}
          <button type="button" onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-[#2C3F63] transition-colors">
            <ArrowLeftIcon className="w-4 h-4" /> Back
          </button>
        </div>
      </div>

      <main id="main-content" className="pt-20 sm:pt-24 pb-16 px-4 sm:px-6 max-w-2xl mx-auto" tabIndex={-1}>
        <div className="text-center mb-10">
          <span className="inline-block bg-[#F48E20]/15 text-[#F48E20] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Start Your Journey
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#2C3F63]">University Application</h1>
          <p className="mt-3 text-gray-500 text-sm max-w-sm mx-auto">
            Progress is saved automatically. You can leave and return anytime.
          </p>
        </div>

        <div className="flex items-center justify-between mb-10 relative" aria-label="Application steps">
          <div className="absolute left-0 top-4 w-full h-1 bg-gray-100 rounded-full" />
          <div className="absolute left-0 top-4 h-1 bg-[#F48E20] rounded-full transition-all duration-500" style={{ width: `${(step / 3) * 100}%` }} />
          {STEPS.map((label, i) => (
            <div key={label} className="relative z-10 flex flex-col items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all shadow-sm
                ${i < step ? "bg-[#F48E20] text-white" : i === step ? "bg-[#2C3F63] text-white ring-4 ring-[#2C3F63]/20" : "bg-white border-2 border-gray-200 text-gray-400"}`}>
                {i < step ? <CheckIcon className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`text-xs font-semibold ${i <= step ? "text-[#2C3F63]" : "text-gray-400"}`}>{label}</span>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-8">
          {step === 0 && (
            <div className="flex flex-col gap-5">
              <h2 className="text-xl font-bold text-[#2C3F63]">Personal Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Field label="Full Name *"><Input name="fullName" placeholder="e.g. John Doe" value={form.fullName} onChange={handleChange} autoComplete="name" /></Field>
                <Field label="Email Address *"><Input name="email" type="email" placeholder="john@example.com" value={form.email} onChange={handleChange} autoComplete="email" /></Field>
                <Field label="Phone Number *"><Input name="phone" type="tel" placeholder="+251 9..." value={form.phone} onChange={handleChange} autoComplete="tel" /></Field>
                <Field label="Date of Birth *"><Input name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={handleChange} /></Field>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="flex flex-col gap-5">
              <h2 className="text-xl font-bold text-[#2C3F63]">Educational Background</h2>
              <Field label="Highest Education Level *">
                <Select name="highestEducation" value={form.highestEducation} onChange={handleChange}>
                  <option value="">Select level</option>
                  {EDUCATION_LEVELS.map((e) => <option key={e} value={e}>{e}</option>)}
                </Select>
              </Field>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Field label="Field of Study / Major *"><Input name="fieldOfStudy" placeholder="e.g. Computer Science" value={form.fieldOfStudy} onChange={handleChange} /></Field>
                <Field label="CGPA / Grade *"><Input name="cgpa" placeholder="e.g. 3.8" value={form.cgpa} onChange={handleChange} /></Field>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <DragDropFile label="Passport / National ID" name="passportFile" accept=".pdf,.jpg,.jpeg,.png" file={form.passportFile} onChange={handleFileChange} required />
                <DragDropFile label="Academic Transcript" name="transcriptFile" accept=".pdf,.jpg,.jpeg,.png" file={form.transcriptFile} onChange={handleFileChange} required />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-5">
              <h2 className="text-xl font-bold text-[#2C3F63]">Application Preferences</h2>
              <Field label="Desired Country of Study *">
                <Select name="desiredCountry" value={form.desiredCountry} onChange={handleChange}>
                  <option value="">Select country</option>
                  {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </Select>
              </Field>
              <Field label="Desired Program Level *">
                <Select name="desiredProgram" value={form.desiredProgram} onChange={handleChange}>
                  <option value="">Select program</option>
                  {PROGRAMS.map((p) => <option key={p} value={p}>{p}</option>)}
                </Select>
              </Field>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-4">
              <h2 className="text-xl font-bold text-[#2C3F63]">Review Your Application</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: "Personal Info", rows: [["Name", form.fullName], ["Email", form.email], ["Phone", form.phone], ["DOB", form.dateOfBirth]] },
                  { title: "Education", rows: [["Level", form.highestEducation], ["Field", form.fieldOfStudy], ["CGPA", form.cgpa], ["Passport", form.passportFile?.name], ["Transcript", form.transcriptFile?.name]] },
                  { title: "Preferences", rows: [["Country", form.desiredCountry], ["Program", form.desiredProgram]] },
                ].map(({ title, rows }) => (
                  <div key={title} className="bg-[#F8FAFC] rounded-2xl p-5 border border-gray-100">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#F48E20] mb-3">{title}</p>
                    {rows.map(([k, v]) => v && (
                      <div key={k} className="flex gap-2 text-sm mb-1">
                        <span className="text-gray-400 min-w-[70px] shrink-0">{k}:</span>
                        <span className="font-medium text-[#2C3F63] truncate">{v}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-xl text-sm text-red-600 font-medium text-center" role="alert">
              {errorMsg}
            </div>
          )}

          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
            <button type="button" onClick={handleBack} disabled={step === 0 || isLoading} className="flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
              <ArrowLeftIcon className="w-4 h-4" /> Back
            </button>
            {step < 3 ? (
              <button type="button" onClick={handleNext} className="px-8 py-3 rounded-xl bg-[#2C3F63] text-white font-bold text-sm hover:bg-[#1a2744] transition-all shadow-md">
                Next Step →
              </button>
            ) : (
              <button type="button" onClick={handleSubmit} disabled={isLoading} className="px-8 py-3 rounded-xl bg-[#F48E20] text-white font-bold text-sm hover:bg-[#d97c1a] transition-all shadow-lg disabled:opacity-60 flex items-center gap-2">
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Submitting…
                  </>
                ) : "Submit Application ✓"}
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ApplyPage;
