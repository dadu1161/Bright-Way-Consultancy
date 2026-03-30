import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { DocumentTextIcon, CheckCircleIcon, ArrowLeftIcon, CheckIcon } from "@heroicons/react/24/solid";
import { apiCall } from "../utils";
import logo from "../assets/brightway_consultancy.svg";
import Seo from "../Seo";

const STEPS = ["Personal", "Education", "Preferences", "Review"];

const COUNTRIES = ["USA", "Canada", "UK", "Australia", "Germany", "France", "Japan", "Europe (General)", "Other"];
const PROGRAMS = ["Undergraduate", "Postgraduate / Master's", "Doctorate / PhD", "Diploma / Certificate", "Language Course"];
const EDUCATION_LEVELS = ["High School", "Bachelor's Degree", "Master's Degree", "PhD", "Other"];

/* ─── Reusable field ── */
const Field = ({ label, children, error }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-sm font-semibold text-[#2C3F63]">{label}</label>
    {children}
    {error && <span className="text-xs text-red-500">{error}</span>}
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

const FileInput = ({ label, name, accept, onChange, fileName }) => (
  <Field label={label}>
    <label className="flex items-center gap-3 w-full px-4 py-3 rounded-xl border-2 border-dashed border-gray-200 cursor-pointer hover:border-[#F48E20] hover:bg-orange-50/30 transition-all">
      <DocumentTextIcon className="w-5 h-5 text-[#F48E20] shrink-0" />
      <span className="text-sm text-gray-500 truncate">
        {fileName ? fileName : <span className="text-[#F48E20] font-medium">Click to upload</span>}
      </span>
      <input type="file" name={name} accept={accept} onChange={onChange} className="hidden" />
    </label>
  </Field>
);

const ApplyPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "", email: "", phone: "", dateOfBirth: "",
    highestEducation: "", fieldOfStudy: "", cgpa: "",
    desiredCountry: "", desiredProgram: "",
    passportFile: null, transcriptFile: null,
  });

  const [step, setStep] = useState(0); // 0-indexed
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successCode, setSuccessCode] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrorMsg("");
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (files?.[0]) setForm((prev) => ({ ...prev, [name]: files[0] }));
  };

  const validate = () => {
    if (step === 0 && (!form.fullName || !form.email || !form.phone || !form.dateOfBirth))
      return "Please fill in all personal information fields.";
    if (step === 1 && (!form.highestEducation || !form.fieldOfStudy || !form.cgpa || !form.passportFile || !form.transcriptFile))
      return "Please fill in all education fields and upload both documents.";
    if (step === 2 && (!form.desiredCountry || !form.desiredProgram))
      return "Please select your desired country and program.";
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
    setIsLoading(true); setErrorMsg("");
    try {
      const formData = new FormData();
      Object.keys(form).forEach((k) => formData.append(k, form[k]));
      const res = await apiCall.post("/applications", formData, { headers: { "Content-Type": "multipart/form-data" } });
      if (res.status === 200 || res.status === 201) {
        setSuccessCode(res.data.applicationCode || "APP-" + Math.floor(Math.random() * 100000));
      } else {
        setErrorMsg("Something went wrong. Please try again.");
      }
    } catch {
      setErrorMsg("Failed to submit. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  /* ─── Success Screen ─── */
  if (successCode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#E4F1FA] to-white flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full text-center">
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircleIcon className="w-12 h-12 text-green-500" />
          </div>
          <h2 className="text-3xl font-extrabold text-[#2C3F63] mb-3">Application Submitted!</h2>
          <p className="text-gray-500 mb-8">Thank you! We will review your application and contact you shortly.</p>
          <div className="bg-[#F48E20]/10 border border-[#F48E20]/30 rounded-2xl p-6 mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#F48E20] mb-2">Your Application Code</p>
            <p className="text-3xl font-black tracking-widest text-[#2C3F63]">{successCode}</p>
          </div>
          <p className="text-xs text-gray-400 mb-8">Save this code to check your application status.</p>
          <div className="flex flex-col gap-3">
            <Link to="/applicationStatus" className="w-full py-3 rounded-xl bg-[#2C3F63] text-white font-bold text-sm hover:bg-[#1a2744] transition-colors">
              Check Status
            </Link>
            <button onClick={() => navigate("/")} className="w-full py-3 rounded-xl border border-gray-200 text-gray-600 font-bold text-sm hover:bg-gray-50 transition-colors">
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ─── Main Form ─── */
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E4F1FA] via-white to-[#E4F1FA]">
      <Seo title="Apply Now | Brightway Consultancy" description="Apply for university admission with Brightway Consultancy." type="website" />

      {/* Minimal Top Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-3 flex items-center justify-between">
        <Link to="/">
          <img src={logo} alt="Brightway Consultancy" className="h-10 w-auto" />
        </Link>
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-[#2C3F63] transition-colors">
          <ArrowLeftIcon className="w-4 h-4" /> Back
        </button>
      </div>

      <div className="pt-24 pb-16 px-4 max-w-2xl mx-auto">
        {/* Hero Header */}
        <div className="text-center mb-10">
          <span className="inline-block bg-[#F48E20]/15 text-[#F48E20] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Start Your Journey
          </span>
          <h1 className="text-4xl font-extrabold text-[#2C3F63]">University Application</h1>
          <p className="mt-3 text-gray-500 text-base max-w-sm mx-auto">
            Complete the form below and we will guide you every step of the way.
          </p>
        </div>

        {/* Step Progress Bar */}
        <div className="flex items-center justify-between mb-10 relative">
          <div className="absolute left-0 top-4 -translate-y-0.5 w-full h-1 bg-gray-100 rounded-full z-0" />
          <div
            className="absolute left-0 top-4 -translate-y-0.5 h-1 bg-[#F48E20] rounded-full z-0 transition-all duration-500"
            style={{ width: `${(step / 3) * 100}%` }}
          />
          {STEPS.map((label, i) => (
            <div key={label} className="relative z-10 flex flex-col items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 shadow-sm
                  ${i < step ? "bg-[#F48E20] text-white" : i === step ? "bg-[#2C3F63] text-white ring-4 ring-[#2C3F63]/20" : "bg-white border-2 border-gray-200 text-gray-400"}`}
              >
                {i < step ? <CheckIcon className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`text-xs font-semibold ${i <= step ? "text-[#2C3F63]" : "text-gray-400"}`}>{label}</span>
            </div>
          ))}
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
          {/* Step 1 — Personal */}
          {step === 0 && (
            <div className="flex flex-col gap-5">
              <h2 className="text-xl font-bold text-[#2C3F63] mb-1">Personal Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Field label="Full Name *">
                  <Input name="fullName" placeholder="e.g. John Doe" value={form.fullName} onChange={handleChange} />
                </Field>
                <Field label="Email Address *">
                  <Input name="email" type="email" placeholder="john@example.com" value={form.email} onChange={handleChange} />
                </Field>
                <Field label="Phone Number *">
                  <Input name="phone" type="tel" placeholder="+251 9..." value={form.phone} onChange={handleChange} />
                </Field>
                <Field label="Date of Birth *">
                  <Input name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={handleChange} />
                </Field>
              </div>
            </div>
          )}

          {/* Step 2 — Education */}
          {step === 1 && (
            <div className="flex flex-col gap-5">
              <h2 className="text-xl font-bold text-[#2C3F63] mb-1">Educational Background</h2>
              <Field label="Highest Education Level *">
                <Select name="highestEducation" value={form.highestEducation} onChange={handleChange}>
                  <option value="">Select level</option>
                  {EDUCATION_LEVELS.map((e) => <option key={e} value={e}>{e}</option>)}
                </Select>
              </Field>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Field label="Field of Study / Major *">
                  <Input name="fieldOfStudy" placeholder="e.g. Computer Science" value={form.fieldOfStudy} onChange={handleChange} />
                </Field>
                <Field label="CGPA / Grade *">
                  <Input name="cgpa" placeholder="e.g. 3.8 / 4.0" value={form.cgpa} onChange={handleChange} />
                </Field>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FileInput label="Passport / National ID *" name="passportFile" accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange} fileName={form.passportFile?.name} />
                <FileInput label="Academic Transcript *" name="transcriptFile" accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange} fileName={form.transcriptFile?.name} />
              </div>
            </div>
          )}

          {/* Step 3 — Preferences */}
          {step === 2 && (
            <div className="flex flex-col gap-5">
              <h2 className="text-xl font-bold text-[#2C3F63] mb-1">Application Preferences</h2>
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

          {/* Step 4 — Review */}
          {step === 3 && (
            <div className="flex flex-col gap-4">
              <h2 className="text-xl font-bold text-[#2C3F63] mb-1">Review Your Application</h2>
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

          {/* Error */}
          {errorMsg && (
            <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-xl text-sm text-red-600 font-medium text-center">
              {errorMsg}
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
            <button
              onClick={handleBack}
              disabled={step === 0 || isLoading}
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <ArrowLeftIcon className="w-4 h-4" /> Back
            </button>

            {step < 3 ? (
              <button
                onClick={handleNext}
                className="px-8 py-3 rounded-xl bg-[#2C3F63] text-white font-bold text-sm hover:bg-[#1a2744] hover:scale-105 transition-all shadow-md"
              >
                Next Step →
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="px-8 py-3 rounded-xl bg-[#F48E20] text-white font-bold text-sm hover:bg-[#d97c1a] hover:scale-105 transition-all shadow-lg shadow-orange-500/30 disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Submitting…
                  </>
                ) : (
                  "Submit Application ✓"
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplyPage;