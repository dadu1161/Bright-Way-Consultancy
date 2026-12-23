import { useEffect, useState } from "react";
import { listMyApplications } from "../api/applications";
import { errorMessage } from "../api/client";
import { useAuth } from "../auth/AuthContext";
import { Badge, Button, Card, EmptyState, LinkButton, Notice, PageHeader, Spinner } from "../ui";
import { formatDate, toneFor } from "../lib/status";
import { useTitle } from "../lib/useTitle";

export default function DashboardPage() {
  useTitle("My applications");
  const { email } = useAuth();
  const [state, setState] = useState({ loading: true, items: [], error: "" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    listMyApplications()
      .then((items) => !cancelled && setState({ loading: false, items, error: "" }))
      .catch((err) => !cancelled && setState({ loading: false, items: [], error: errorMessage(err, "Could not load your applications.") }));
    return () => { cancelled = true; };
  }, [attempt]);

  const retry = () => { setState((s) => ({ ...s, loading: true, error: "" })); setAttempt((n) => n + 1); };

  return (
    <div>
      <PageHeader title="My applications">Signed in as {email}.</PageHeader>

      {state.loading && <Spinner label="Loading your applications" />}

      {state.error && (
        <div className="space-y-3">
          <Notice tone="error">{state.error}</Notice>
          <Button variant="outline" onClick={retry}>Try again</Button>
        </div>
      )}

      {!state.loading && !state.error && state.items.length === 0 && (
        <EmptyState title="No applications yet" action={<LinkButton to="/apply">Start an application</LinkButton>}>
          When you submit an application, it appears here with its current status.
        </EmptyState>
      )}

      {state.items.length > 0 && (
        <ul className="space-y-4">
          {state.items.map((a) => (
            <li key={a._id}>
              <Card>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-semibold tracking-tight">{a.countryOfStudy || "Destination not set"}</h2>
                    <p className="text-muted">{a.desiredLevelOfStudy || "Level not set"}{a.major ? ` · ${a.major}` : ""}</p>
                  </div>
                  <Badge tone={toneFor(a.status)}>{a.status}</Badge>
                </div>
                {a.statusDescription && <p className="mt-4">{a.statusDescription}</p>}
                <p className="mt-3 text-sm text-muted">Submitted {formatDate(a.createdAt)}</p>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
