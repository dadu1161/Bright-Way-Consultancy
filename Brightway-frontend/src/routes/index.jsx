/* eslint-disable react-refresh/only-export-components */
import { Suspense, lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import Spinner from "../components/Spinner";
import ErrorPage from "../pages/ErrorPage";

const Index = lazy(() => import("../pages/Index"));
const ApplyPage = lazy(() => import("../pages/ApplyPage"));
const AboutAs = lazy(() => import("../pages/AboutAs"));
const AgreementsPage = lazy(() => import("../pages/AgreementsPage"));
const ContactsPage = lazy(() => import("../pages/ContactsPage"));
const ProgramsPage = lazy(() => import("../pages/ProgramsPage"));
const ServicesPage = lazy(() => import("../pages/ServicesPage"));
const DestinationPage = lazy(() => import("../pages/DestinationPage"));
const BookConsulting = lazy(() => import("../pages/BookMeeting"));
const Blogs = lazy(() => import("../pages/BlogsPage"));
const BlogDetail = lazy(() => import("../pages/BlogDetail"));
const ServiceDetail = lazy(() => import("../pages/ServicesDetail"));
const ApplicationStatus = lazy(() => import("../pages/ApplicationStatus"));
const LandingPage = lazy(() => import("../pages/LandingPage"));

const withSuspense = (Component) => (
  <Suspense fallback={<Spinner />}>
    <Component />
  </Suspense>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: withSuspense(Index),
    errorElement: <ErrorPage />,
    children: [
      { path: "", element: withSuspense(LandingPage) },
      { path: "about", element: withSuspense(AboutAs) },
      { path: "blog", element: withSuspense(Blogs) },
      { path: "blog/:id", element: withSuspense(BlogDetail) },
      { path: "agreement", element: withSuspense(AgreementsPage) },
      { path: "contact", element: withSuspense(ContactsPage) },
      { path: "programs", element: withSuspense(ProgramsPage) },
      { path: "services", element: withSuspense(ServicesPage) },
      { path: "services/:id", element: withSuspense(ServiceDetail) },
      { path: "destination/:id", element: withSuspense(DestinationPage) },
      { path: "bookconsulting", element: withSuspense(BookConsulting) },
    ],
  },
  { path: "apply", element: withSuspense(ApplyPage), errorElement: <ErrorPage /> },
  {
    path: "applicationStatus",
    element: withSuspense(ApplicationStatus),
    errorElement: <ErrorPage />,
  },
]);

export default router;
