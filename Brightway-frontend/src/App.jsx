import { Route, Routes } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import RequireAuth from "./auth/RequireAuth";
import HomePage from "./pages/HomePage";
import ProgramsPage from "./pages/ProgramsPage";
import RequestCallPage from "./pages/RequestCallPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ApplyPage from "./pages/ApplyPage";
import DashboardPage from "./pages/DashboardPage";
import LegalPage from "./pages/LegalPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/legal" element={<LegalPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route element={<AppLayout portal />}>
        <Route path="/programs" element={<ProgramsPage />} />
        <Route path="/request-call" element={<RequestCallPage />} />
        <Route path="/dashboard" element={<RequireAuth><DashboardPage /></RequireAuth>} />
        <Route path="/apply" element={<RequireAuth><ApplyPage /></RequireAuth>} />
      </Route>
    </Routes>
  );
}
