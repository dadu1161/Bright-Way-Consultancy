import { Link, useRouteError, isRouteErrorResponse } from "react-router-dom";
import logo from "../assets/brightway_consultancy.svg";

export default function ErrorPage() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? error.statusText || error.data?.message
    : error?.message || "Something went wrong.";

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center px-6 py-16">
      <Link to="/" className="mb-10">
        <img src={logo} alt="Brightway Consultancy" className="h-12 w-auto" />
      </Link>
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-10 sm:p-14 max-w-lg w-full text-center">
        <p className="text-6xl font-black text-[#F48E20]/30 mb-4">404</p>
        <h1 className="text-2xl font-extrabold text-[#2C3F63] mb-3">Page not found</h1>
        <p className="text-gray-500 text-sm mb-8 leading-relaxed">
          {message || "The page you're looking for doesn't exist or has been moved."}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="px-6 py-3 rounded-xl bg-[#2C3F63] text-white font-bold text-sm hover:bg-[#1a2744] transition-colors"
          >
            Back to Home
          </Link>
          <Link
            to="/dashboard"
            className="px-6 py-3 rounded-xl border border-gray-200 text-[#2C3F63] font-bold text-sm hover:bg-gray-50 transition-colors"
          >
            My Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
