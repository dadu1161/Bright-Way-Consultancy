/** Full student journey timeline — maps backend status to visual progress */

export const TIMELINE_STEPS = [
  { id: "account", label: "Account Created", short: "Account" },
  { id: "uploaded", label: "Documents Uploaded", short: "Uploaded" },
  { id: "verified", label: "Documents Verified", short: "Verified" },
  { id: "university", label: "University Selection Finalized", short: "University" },
  { id: "submitted", label: "Application Submitted", short: "Submitted" },
  { id: "review", label: "Under University Review", short: "Review" },
  { id: "offer", label: "Offer Received", short: "Offer" },
  { id: "visa", label: "Visa Processing", short: "Visa" },
  { id: "visaApproved", label: "Visa Approved", short: "Visa OK" },
  { id: "predeparture", label: "Pre-Departure", short: "Pre-Departure" },
  { id: "completed", label: "Completed", short: "Done" },
];

const STATUS_TO_STEP = {
  Pending: 4,
  "Under Review": 5,
  "Interview Scheduled": 5,
  Approved: 6,
  Rejected: 5,
};

export function hasDocuments(app) {
  const passport = app?.passport && !String(app.passport).includes("mock_");
  const transcript = app?.transcript && !String(app.transcript).includes("mock_");
  return Boolean(passport && transcript);
}

export function getCurrentStepIndex(app) {
  if (!app) return 0;
  let step = STATUS_TO_STEP[app.status] ?? 4;

  if (hasDocuments(app)) step = Math.max(step, 1);
  if (app.status === "Under Review" || app.status === "Interview Scheduled") step = Math.max(step, 5);
  if (app.status === "Approved") step = Math.max(step, 6);
  if (app.statusDescription?.toLowerCase().includes("verified")) step = Math.max(step, 2);
  if (app.countryOfStudy && app.desiredLevelOfStudy) step = Math.max(step, 3);

  return Math.min(step, TIMELINE_STEPS.length - 1);
}

export function getActionRequired(app) {
  if (!app) return { title: "Start your application", detail: "Create your first study-abroad application.", cta: "Apply Now", href: "/apply" };
  if (!hasDocuments(app)) {
    return { title: "Upload missing documents", detail: "Passport and transcript are required for review.", cta: "Contact advisor", href: "/bookconsulting" };
  }
  if (app.status === "Pending") {
    return { title: "Awaiting document verification", detail: "Our team is reviewing your uploaded files. No action needed right now.", cta: null };
  }
  if (app.status === "Under Review") {
    return { title: "Application under university review", detail: "We'll notify you when there is an update.", cta: null };
  }
  if (app.status === "Interview Scheduled") {
    return { title: "Prepare for your interview", detail: app.statusDescription || "Check your email for interview details.", cta: "Book consulting", href: "/bookconsulting" };
  }
  if (app.status === "Approved") {
    return { title: "Congratulations — offer received!", detail: "Next: visa processing and pre-departure planning.", cta: "View services", href: "/#services" };
  }
  if (app.status === "Rejected") {
    return { title: "Application decision received", detail: app.statusDescription || "Speak with an advisor about alternative pathways.", cta: "Book consulting", href: "/bookconsulting" };
  }
  return { title: "Stay tuned", detail: "Check back for updates on your application.", cta: null };
}

export function getDocumentItems(app) {
  const items = [
    {
      id: "passport",
      label: "Passport / National ID",
      status: hasDocuments(app) && app?.passport ? "uploaded" : "missing",
      required: true,
    },
    {
      id: "transcript",
      label: "Academic Transcript",
      status: hasDocuments(app) && app?.transcript ? "uploaded" : "missing",
      required: true,
    },
    {
      id: "language",
      label: "IELTS / TOEFL Score",
      status: "optional",
      required: false,
    },
    {
      id: "recommendation",
      label: "Recommendation Letters",
      status: app?.status === "Under Review" || app?.status === "Approved" ? "pending_review" : "optional",
      required: false,
    },
  ];
  return items;
}

export function getProfileCompletion(apps, userEmail) {
  let score = userEmail ? 25 : 0;
  if (apps?.length > 0) score += 25;
  const latest = apps?.[0];
  if (latest?.fullName && latest?.phone) score += 20;
  if (hasDocuments(latest)) score += 30;
  return Math.min(100, score);
}

export function buildNotifications(apps) {
  const notifications = [];
  const now = Date.now();

  apps?.forEach((app) => {
    const label = `${app.desiredLevelOfStudy || "Application"} · ${app.countryOfStudy || "TBD"}`;

    if (!hasDocuments(app)) {
      notifications.push({
        id: `missing-${app._id}`,
        type: "warning",
        title: "Missing documents",
        message: `Upload passport and transcript for ${label}.`,
        time: app.updatedAt || app.createdAt,
        read: false,
      });
    }

    if (app.status === "Approved") {
      notifications.push({
        id: `offer-${app._id}`,
        type: "success",
        title: "University decision received",
        message: `Offer received for ${label}. Visa processing can begin.`,
        time: app.updatedAt || app.createdAt,
        read: false,
      });
    }

    if (app.status === "Rejected") {
      notifications.push({
        id: `rejected-${app._id}`,
        type: "info",
        title: "Application update",
        message: app.statusDescription || `Decision update for ${label}.`,
        time: app.updatedAt || app.createdAt,
        read: false,
      });
    }

    if (app.status === "Interview Scheduled") {
      notifications.push({
        id: `interview-${app._id}`,
        type: "info",
        title: "Interview scheduled",
        message: app.statusDescription || `Interview arranged for ${label}.`,
        time: app.updatedAt || app.createdAt,
        read: false,
      });
    }

    const created = new Date(app.createdAt).getTime();
    const daysSince = (now - created) / (1000 * 60 * 60 * 24);
    if (app.status === "Pending" && daysSince > 5) {
      notifications.push({
        id: `reminder-${app._id}`,
        type: "warning",
        title: "Document verification pending",
        message: `Your documents for ${label} are still being verified.`,
        time: app.updatedAt || app.createdAt,
        read: false,
      });
    }
  });

  return notifications.sort((a, b) => new Date(b.time) - new Date(a.time));
}

export function getUpcomingDeadlines(apps) {
  return (apps || []).map((app) => {
    const base = new Date(app.createdAt);
    const docDeadline = new Date(base);
    docDeadline.setDate(docDeadline.getDate() + 14);
    const appDeadline = new Date(base);
    appDeadline.setDate(appDeadline.getDate() + 45);

    return {
      appId: app._id,
      program: app.desiredLevelOfStudy,
      country: app.countryOfStudy,
      items: [
        { label: "Document verification", date: docDeadline, urgent: !hasDocuments(app) },
        { label: "University submission window", date: appDeadline, urgent: app.status === "Pending" },
      ],
    };
  });
}

export const SCHOLARSHIP_SUGGESTIONS = [
  { name: "DAAD Scholarships", country: "Germany", coverage: "Fully funded", href: "/#services" },
  { name: "Fulbright Program", country: "USA", coverage: "Fully funded", href: "/#services" },
  { name: "Lester B. Pearson", country: "Canada", coverage: "Full tuition", href: "/#services" },
];
