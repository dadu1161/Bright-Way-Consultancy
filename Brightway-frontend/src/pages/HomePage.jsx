import { Link } from "react-router-dom";
import { LinkButton } from "../ui";
import { useTitle } from "../lib/useTitle";

const STEPS = [
  { n: "01", title: "Create an account", text: "Register once. Your applications stay in one place." },
  { n: "02", title: "Apply to a program", text: "Choose from the catalog and fill in the application form." },
  { n: "03", title: "Track every change", text: "See the status of your application as our team updates it." },
];

const DESTINATIONS = ["USA", "Canada", "UK", "Germany", "Australia"];

const SERVICES = [
  { title: "Program and university selection", text: "Shortlist options that fit your grades, budget and goals." },
  { title: "Application preparation", text: "Forms, documents and statements checked before sending." },
  { title: "Scholarship guidance", text: "Information about funding and help applying." },
  { title: "Visa and travel guidance", text: "Checklists and advice. Final rules always come from the embassy." },
];

export default function HomePage() {
  useTitle("");
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-12 md:px-8 md:pt-16">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-amber-dark">Study abroad consultancy</p>
        <h1 className="mt-4 max-w-4xl text-6xl font-bold leading-[0.98] tracking-[-0.045em] md:text-8xl">
          Get in. <span className="text-muted">Not lost.</span>
        </h1>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-10">
          <div className="max-w-xl">
            <p className="text-xl leading-relaxed text-muted">
              Pick a program, apply online and see where your application stands. Our team handles the applications for you.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <LinkButton to="/register" className="px-6 py-3.5">Start your application</LinkButton>
              <LinkButton to="/request-call" variant="outline" className="px-6 py-3.5">Request a call</LinkButton>
            </div>
          </div>
          <div className="w-full max-w-md rounded-2xl bg-ink p-6 text-paper">
            <div className="flex justify-between font-display text-xs font-semibold uppercase tracking-widest text-[#9AA6BF]">
              <span>Sample status</span>
              <span className="text-amber">Illustration</span>
            </div>
            <p className="mt-4 font-display text-2xl font-semibold tracking-tight">MSc Data Science, Germany</p>
            <p className="text-sm text-[#9AA6BF]">Ref BW-DEMO-0001</p>
            <div className="mb-3 mt-5 flex gap-1.5" aria-hidden="true">
              <span className="h-1.5 flex-1 rounded bg-amber" />
              <span className="h-1.5 flex-1 rounded bg-amber" />
              <span className="h-1.5 flex-1 rounded bg-ink-line" />
              <span className="h-1.5 flex-1 rounded bg-ink-line" />
            </div>
            <p className="font-semibold">Under review by counselor</p>
          </div>
        </div>
      </section>

      <section id="how" className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">How it works</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-0">
            {STEPS.map((s, i) => (
              <div key={s.n} className={`${i > 0 ? "md:border-l md:border-ink-line md:pl-7" : ""} ${i < 2 ? "md:pr-7" : ""}`}>
                <p className="font-display text-sm font-semibold tracking-widest text-amber">{s.n}</p>
                <h3 className="mb-2 mt-2.5 text-2xl font-semibold">{s.title}</h3>
                <p className="leading-relaxed text-[#C3CAD9]">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="destinations" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Destinations</h2>
          <Link to="/programs" className="font-semibold text-amber-dark underline underline-offset-4">Browse all programs →</Link>
        </div>
        <ul className="border-b border-line">
          {DESTINATIONS.map((d) => (
            <li key={d} className="border-t border-line">
              <Link to={`/programs?country=${encodeURIComponent(d)}`} className="flex min-h-[44px] items-center justify-between px-1 py-5 hover:bg-sand">
                <span className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{d}</span>
                <span className="text-muted">View programs →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="services" className="bg-sand">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">What we help with</h2>
          <div className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {SERVICES.map((s) => (
              <div key={s.title}>
                <h3 className="mb-1.5 text-[22px] font-semibold">{s.title}</h3>
                <p className="leading-relaxed text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 px-5 py-16 md:px-8 md:py-20">
          <h2 className="max-w-xl text-4xl font-bold leading-tight tracking-[-0.03em] md:text-5xl">
            Not sure where to start? <span className="text-[#9AA6BF]">Talk to a counselor.</span>
          </h2>
          <LinkButton to="/request-call" className="px-7 py-4">Request a call</LinkButton>
        </div>
      </section>
    </>
  );
}
