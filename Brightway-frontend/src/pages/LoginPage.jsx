import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { errorMessage } from "../api/client";
import { Button, Card, Field, Input, Notice } from "../ui";
import { useTitle } from "../lib/useTitle";

export default function LoginPage() {
  useTitle("Sign in");
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.email.trim() || !form.password) {
      setError("Enter your email and password.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await signIn({ email: form.email.trim(), password: form.password });
      navigate(location.state?.from || "/dashboard", { replace: true });
    } catch (err) {
      setError(errorMessage(err, "Could not sign in."));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-5 py-14">
      <h1 className="mb-6 text-4xl font-bold tracking-tight">Sign in</h1>
      <Card>
        <form onSubmit={submit} className="flex flex-col gap-5" noValidate>
          {location.state?.message && <Notice>{location.state.message}</Notice>}
          {error && <Notice tone="error">{error}</Notice>}
          <Field label="Email" htmlFor="email">
            <Input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={change} />
          </Field>
          <Field label="Password" htmlFor="password">
            <Input id="password" name="password" type="password" autoComplete="current-password" value={form.password} onChange={change} />
          </Field>
          <Button type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</Button>
        </form>
      </Card>
      <p className="mt-5 text-center text-muted">
        New here? <Link to="/register" className="font-semibold text-ink underline underline-offset-4">Create an account</Link>
      </p>
    </div>
  );
}
