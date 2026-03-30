import { Navigate, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import StudentDashboard from "../pages/Student/StudentDashboard";
import CompanyDashboard from "../pages/Company/CompanyDashboard";
import AdminDashboard from "../pages/Admin/AdminDashboard";
import ManageDrives from "../pages/Admin/ManageDrives";
import ManageStudents from "../pages/Admin/ManageStudents";
import ManageCompanies from "../pages/Admin/ManageCompanies";
import ProtectedRoute from "./ProtectedRoute";

function HomeRedirect() {
  const user = useSelector((state) => state.auth.user);
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === "student") return <Navigate to="/student" replace />;
  if (user.role === "company") return <Navigate to="/company" replace />;
  return <Navigate to="/admin" replace />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/student"
        element={
          <ProtectedRoute role="student">
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/company"
        element={
          <ProtectedRoute role="company">
            <CompanyDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/drives"
        element={
          <ProtectedRoute role="admin">
            <ManageDrives />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/students"
        element={
          <ProtectedRoute role="admin">
            <ManageStudents />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/companies"
        element={
          <ProtectedRoute role="admin">
            <ManageCompanies />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
