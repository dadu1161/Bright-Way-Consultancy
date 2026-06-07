/* eslint-disable react-refresh/only-export-components */
import { Suspense, lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import Spinner from "../components/Spinner";
import ErrorPage from "../pages/ErrorPage";

const Index = lazy(() => import("../pages/Index"));
const ApplyPage = lazy(() => import("../pages/ApplyPage"));
const AgreementsPage = lazy(() => import("../pages/AgreementsPage"));
const ProgramsPage = lazy(() => import("../pages/ProgramsPage"));
const DestinationPage = lazy(() => import("../pages/DestinationPage"));
const BookConsulting = lazy(() => import("../pages/BookMeeting"));
const Blogs = lazy(() => import("../pages/BlogsPage"));
const BlogDetail = lazy(() => import("../pages/BlogDetail"));
const ServiceDetail = lazy(() => import("../pages/ServicesDetail"));
const LandingPage = lazy(() => import("../pages/LandingPage"));

// Auth Pages
const LoginPage = lazy(() => import("../pages/LoginPage"));
const RegisterPage = lazy(() => import("../pages/RegisterPage"));
const DashboardPage = lazy(() => import("../pages/DashboardPage"));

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
      { path: "blog", element: withSuspense(Blogs) },
      { path: "blog/:id", element: withSuspense(BlogDetail) },
      { path: "agreement", element: withSuspense(AgreementsPage) },
      { path: "programs", element: withSuspense(ProgramsPage) },
      { path: "services/:id", element: withSuspense(ServiceDetail) },
      { path: "destination/:id", element: withSuspense(DestinationPage) },
      { path: "bookconsulting", element: withSuspense(BookConsulting) },
    ],
  },
  { path: "apply", element: withSuspense(ApplyPage), errorElement: <ErrorPage /> },
  { path: "login", element: withSuspense(LoginPage), errorElement: <ErrorPage /> },
  { path: "register", element: withSuspense(RegisterPage), errorElement: <ErrorPage /> },
  { path: "dashboard", element: withSuspense(DashboardPage), errorElement: <ErrorPage /> },
  { path: "applicationStatus", element: withSuspense(DashboardPage), errorElement: <ErrorPage /> },
]);

export default router;

