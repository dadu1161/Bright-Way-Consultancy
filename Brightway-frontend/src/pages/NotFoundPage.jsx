import { LinkButton } from "../ui";
import { useTitle } from "../lib/useTitle";

export default function NotFoundPage() {
  useTitle("Page not found");
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <p className="font-display text-7xl font-bold text-amber">404</p>
      <h1 className="mt-4 text-3xl font-bold">We could not find that page</h1>
      <p className="mt-3 text-muted">The link may be old or mistyped.</p>
      <div className="mt-6 flex justify-center">
        <LinkButton to="/" variant="dark">Back to home</LinkButton>
      </div>
    </div>
  );
}
