import { useState } from "react";
import { requestCall } from "../api/bookings";
import { errorMessage } from "../api/client";
import { Button, Card, Field, Input, Notice, PageHeader, Textarea } from "../ui";
import { useTitle } from "../lib/useTitle";

const EMPTY = { fullName: "", email: "", phone: "", message: "" };

export default function RequestCallPage() {
  useTitle("Request a call");
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (form.phone.replace(/\D/g, "").length < 7) next.phone = "Enter a phone number we can call.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setBusy(true);
    setError("");
    try {
      await requestCall({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
      });
      setDone(true);
      setForm(EMPTY);
    } catch (err) {
      setError(errorMessage(err, "Could not send your request."));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <PageHeader title="Request a call">
        Leave your number and what you would like to talk about. A member of our team will call you back. We cannot promise a specific time.
      </PageHeader>
      {done ? (
        <Notice tone="success" title="Request received">
          Thank you. We will call the number you gave us. You can close this page.
        </Notice>
      ) : (
        <Card>
          <form onSubmit={submit} noValidate className="flex flex-col gap-5">
            {error && <Notice tone="error">{error}</Notice>}
            <Field label="Full name" htmlFor="fullName" error={errors.fullName}>
              <Input id="fullName" name="fullName" autoComplete="name" value={form.fullName} onChange={change} />
            </Field>
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Phone number" htmlFor="phone" error={errors.phone}>
                <Input id="phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={change} />
              </Field>
              <Field label="Email" htmlFor="email" error={errors.email}>
                <Input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={change} />
              </Field>
            </div>
            <Field label="What would you like to talk about?" htmlFor="message" hint="Optional.">
              <Textarea id="message" name="message" value={form.message} onChange={change} />
            </Field>
            <Button type="submit" disabled={busy}>{busy ? "Sending…" : "Request a call"}</Button>
          </form>
        </Card>
      )}
    </div>
  );
}
