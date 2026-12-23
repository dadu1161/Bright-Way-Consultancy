import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { errorMessage } from "../api/client";
import { Button, Card, Field, Input, Notice } from "../ui";
import { useTitle } from "../lib/useTitle";

export default function RegisterPage() {
  useTitle("Create account");
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!form.username.trim()) next.username = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (form.password.length < 8) next.password = "Use at least 8 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setBusy(true);
    setError("");
    try {
      await signUp({ username: form.username.trim(), email: form.email.trim(), password: form.password });
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(errorMessage(err, "Could not create your account."));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-5 py-14">
      <h1 className="mb-6 text-4xl font-bold tracking-tight">Create your account</h1>
      <Card>
        <form onSubmit={submit} className="flex flex-col gap-5" noValidate>
          <Notice>This is a demonstration project. Please use sample details only.</Notice>
          {error && <Notice tone="error">{error}</Notice>}
          <Field label="Full name" htmlFor="username" error={errors.username}>
            <Input id="username" name="username" autoComplete="name" value={form.username} onChange={change} />
          </Field>
          <Field label="Email" htmlFor="email" error={errors.email}>
            <Input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={change} />
          </Field>
          <Field label="Password" htmlFor="password" hint="At least 8 characters." error={errors.password}>
            <Input id="password" name="password" type="password" autoComplete="new-password" value={form.password} onChange={change} />
          </Field>
          <Button type="submit" disabled={busy}>{busy ? "Creating account…" : "Create account"}</Button>
        </form>
      </Card>
      <p className="mt-5 text-center text-muted">
        Already registered? <Link to="/login" className="font-semibold text-ink underline underline-offset-4">Sign in</Link>
      </p>
    </div>
  );
}
