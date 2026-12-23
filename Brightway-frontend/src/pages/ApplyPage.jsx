import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { submitApplication } from "../api/applications";
import { errorMessage } from "../api/client";
import { useAuth } from "../auth/AuthContext";
import { PROGRAMS_DATA } from "../data/programsData";
import { Button, Card, Field, Input, LinkButton, Notice, PageHeader, Select } from "../ui";
import { useTitle } from "../lib/useTitle";

const DRAFT_KEY = "bw_apply_draft";
const STEPS = ["Personal", "Education", "Preferences", "Review"];
const COUNTRIES = ["USA", "Canada", "UK", "Australia", "Germany", "France", "Japan", "Europe (General)", "Other"];
const PROGRAM_LEVELS = ["Undergraduate", "Postgraduate / Master's", "Doctorate / PhD", "Diploma / Certificate", "Language Course"];
const EDUCATION_LEVELS = ["High School", "Bachelor's Degree", "Master's Degree", "PhD", "Other"];
const LEVEL_MAP = { "Bachelor's": "Undergraduate", "Master's": "Postgraduate / Master's", PhD: "Doctorate / PhD", Diploma: "Diploma / Certificate" };

const EMPTY = {
  fullName: "", email: "", phone: "", dateOfBirth: "",
  highestEducation: "", fieldOfStudy: "", cgpa: "",
  desiredCountry: "", desiredProgram: "",
};

function loadDraft() {
  try {
    const raw = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
    return raw ? { form: { ...EMPTY, ...raw.form }, step: raw.step || 0 } : null;
  } catch {
    return null;
  }
}

export default function ApplyPage() {
  useTitle("New application");
  const { email } = useAuth();
  const [params] = useSearchParams();
  const chosen = PROGRAMS_DATA.find((p) => p.id === params.get("program"));

  const [initial] = useState(() => {
    const draft = loadDraft();
    const form = { ...EMPTY, email, ...(draft?.form || {}) };
    if (chosen) {
      form.desiredCountry = COUNTRIES.includes(chosen.country) ? chosen.country : form.desiredCountry;
      form.desiredProgram = LEVEL_MAP[chosen.level] || form.desiredProgram;
    }
    return { form, step: draft?.step || 0 };
  });
  const [form, setForm] = useState(initial.form);
  const [step, setStep] = useState(initial.step);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!result) localStorage.setItem(DRAFT_KEY, JSON.stringify({ form, step }));
  }, [form, step, result]);

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    const next = {};
    if (step === 0) {
      if (!form.fullName.trim()) next.fullName = "Enter your full name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
      if (form.phone.replace(/\D/g, "").length < 7) next.phone = "Enter a phone number.";
      if (!form.dateOfBirth) next.dateOfBirth = "Enter your date of birth.";
    }
    if (step === 1) {
      if (!form.highestEducation) next.highestEducation = "Select your education level.";
      if (!form.fieldOfStudy.trim()) next.fieldOfStudy = "Enter your field of study.";
      if (form.cgpa && Number.isNaN(Number(form.cgpa))) next.cgpa = "Enter a number, for example 3.4.";
    }
    if (step === 2) {
      if (!form.desiredCountry) next.desiredCountry = "Select a destination.";
      if (!form.desiredProgram) next.desiredProgram = "Select a program level.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const next = () => { if (validate()) setStep((s) => s + 1); };
  const back = () => { setErrors({}); setStep((s) => s - 1); };

  const submit = async () => {
    setBusy(true);
    setError("");
    try {
      const data = await submitApplication(form);
      localStorage.removeItem(DRAFT_KEY);
      setResult(data);
    } catch (err) {
      setError(errorMessage(err, "Could not submit your application."));
    } finally {
      setBusy(false);
    }
  };

  if (result) {
    return (
      <div className="max-w-xl">
        <PageHeader title="Application submitted" />
        <Card className="space-y-4">
          <p>Your application is saved{result.applicationCode ? <> with reference <strong>{result.applicationCode}</strong></> : null}. You can follow its status from your portal.</p>
          <LinkButton to="/dashboard" variant="dark">Go to my applications</LinkButton>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <PageHeader title="New application">
        {chosen ? <>You are applying for <strong>{chosen.name}</strong> at {chosen.university}.</> : "Tell us about yourself and what you want to study."}
      </PageHeader>

      <ol className="mb-6 flex gap-2" aria-label="Progress">
        {STEPS.map((label, i) => (
          <li key={label} className="flex-1" aria-current={i === step ? "step" : undefined}>
            <span className={`block h-1.5 rounded ${i <= step ? "bg-amber" : "bg-line"}`} />
            <span className={`mt-1.5 block text-xs font-semibold ${i === step ? "text-ink" : "text-muted"}`}>{i + 1}. {label}</span>
          </li>
        ))}
      </ol>

      <Card>
        <div className="flex flex-col gap-5">
          {error && <Notice tone="error">{error}</Notice>}

          {step === 0 && (
            <>
              <Field label="Full name" htmlFor="fullName" error={errors.fullName}>
                <Input id="fullName" name="fullName" autoComplete="name" value={form.fullName} onChange={change} />
              </Field>
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Email" htmlFor="email" error={errors.email}>
                  <Input id="email" name="email" type="email" value={form.email} onChange={change} />
                </Field>
                <Field label="Phone" htmlFor="phone" error={errors.phone}>
                  <Input id="phone" name="phone" type="tel" value={form.phone} onChange={change} />
                </Field>
              </div>
              <Field label="Date of birth" htmlFor="dateOfBirth" error={errors.dateOfBirth}>
                <Input id="dateOfBirth" name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={change} />
              </Field>
            </>
          )}

          {step === 1 && (
            <>
              <Field label="Highest education" htmlFor="highestEducation" error={errors.highestEducation}>
                <Select id="highestEducation" name="highestEducation" value={form.highestEducation} onChange={change}>
                  <option value="">Select…</option>
                  {EDUCATION_LEVELS.map((l) => <option key={l}>{l}</option>)}
                </Select>
              </Field>
              <Field label="Field of study" htmlFor="fieldOfStudy" error={errors.fieldOfStudy}>
                <Input id="fieldOfStudy" name="fieldOfStudy" value={form.fieldOfStudy} onChange={change} />
              </Field>
              <Field label="CGPA or grade" htmlFor="cgpa" hint="Optional. A number, for example 3.4." error={errors.cgpa}>
                <Input id="cgpa" name="cgpa" inputMode="decimal" value={form.cgpa} onChange={change} />
              </Field>
              <Notice title="Documents">
                Uploading passports and transcripts is not available yet, because the platform has no private file storage.
                Your counselor will tell you how to send documents when this is ready.
              </Notice>
            </>
          )}

          {step === 2 && (
            <>
              <Field label="Destination" htmlFor="desiredCountry" error={errors.desiredCountry}>
                <Select id="desiredCountry" name="desiredCountry" value={form.desiredCountry} onChange={change}>
                  <option value="">Select…</option>
                  {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
                </Select>
              </Field>
              <Field label="Level of study" htmlFor="desiredProgram" error={errors.desiredProgram}>
                <Select id="desiredProgram" name="desiredProgram" value={form.desiredProgram} onChange={change}>
                  <option value="">Select…</option>
                  {PROGRAM_LEVELS.map((l) => <option key={l}>{l}</option>)}
                </Select>
              </Field>
              <p className="text-sm text-muted">Not sure yet? <Link to="/programs" className="font-semibold text-ink underline underline-offset-4">Browse programs</Link>. Your draft is saved on this device.</p>
            </>
          )}

          {step === 3 && (
            <dl className="grid gap-x-6 gap-y-4 text-sm md:grid-cols-2">
              {[
                ["Full name", form.fullName], ["Email", form.email], ["Phone", form.phone], ["Date of birth", form.dateOfBirth],
                ["Highest education", form.highestEducation], ["Field of study", form.fieldOfStudy], ["CGPA or grade", form.cgpa || "Not given"],
                ["Destination", form.desiredCountry], ["Level of study", form.desiredProgram],
              ].map(([k, v]) => (
                <div key={k}><dt className="text-muted">{k}</dt><dd className="font-medium">{v}</dd></div>
              ))}
            </dl>
          )}

          <div className="flex justify-between gap-3 pt-2">
            <Button variant="ghost" onClick={back} disabled={step === 0 || busy}>Back</Button>
            {step < STEPS.length - 1 ? (
              <Button onClick={next}>Continue</Button>
            ) : (
              <Button onClick={submit} disabled={busy}>{busy ? "Submitting…" : "Submit application"}</Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
