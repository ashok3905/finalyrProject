import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ErrorBoundary from "./components/common/ErrorBoundary";
import ProtectedRoute from "./components/common/ProtectedRoute";
import Landing from "./pages/Landing";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageStudents from "./pages/admin/ManageStudents";
import ManageInstructors from "./pages/admin/ManageInstructors";
import ManageVehicles from "./pages/admin/ManageVehicles";
import ManageSchedules from "./pages/admin/ManageSchedules";
import Payments from "./pages/admin/Payments";
import Reports from "./pages/admin/Reports";
import StudentDashboard from "./pages/student/StudentDashboard";
import BookSession from "./pages/student/BookSession";
import MyProgress from "./pages/student/MyProgress";
import MockTest from "./pages/student/MockTest";
import TrafficSigns from "./pages/student/TrafficSigns";
import LiveTracking from "./pages/student/LiveTracking";
import StudentChat from "./pages/student/Chat";
import PaymentPage from "./pages/student/PaymentPage";
import InstructorDashboard from "./pages/instructor/InstructorDashboard";
import MySessions from "./pages/instructor/MySessions";
import StudentFeedback from "./pages/instructor/StudentFeedback";
import InstructorChat from "./pages/instructor/Chat";

export default function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Register />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute roles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/students"
            element={
              <ProtectedRoute roles={["admin"]}>
                <ManageStudents />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/instructors"
            element={
              <ProtectedRoute roles={["admin"]}>
                <ManageInstructors />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/vehicles"
            element={
              <ProtectedRoute roles={["admin"]}>
                <ManageVehicles />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/schedules"
            element={
              <ProtectedRoute roles={["admin"]}>
                <ManageSchedules />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/payments"
            element={
              <ProtectedRoute roles={["admin"]}>
                <Payments />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/reports"
            element={
              <ProtectedRoute roles={["admin"]}>
                <Reports />
              </ProtectedRoute>
            }
          />

          <Route
            path="/student"
            element={
              <ProtectedRoute roles={["student"]}>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/book"
            element={
              <ProtectedRoute roles={["student"]}>
                <BookSession />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/progress"
            element={
              <ProtectedRoute roles={["student"]}>
                <MyProgress />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/mock-test"
            element={
              <ProtectedRoute roles={["student"]}>
                <MockTest />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/signs"
            element={
              <ProtectedRoute roles={["student"]}>
                <TrafficSigns />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/tracking"
            element={
              <ProtectedRoute roles={["student"]}>
                <LiveTracking />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/chat"
            element={
              <ProtectedRoute roles={["student"]}>
                <StudentChat />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/payment"
            element={
              <ProtectedRoute roles={["student"]}>
                <PaymentPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/instructor"
            element={
              <ProtectedRoute roles={["instructor"]}>
                <InstructorDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/instructor/sessions"
            element={
              <ProtectedRoute roles={["instructor"]}>
                <MySessions />
              </ProtectedRoute>
            }
          />
          <Route
            path="/instructor/feedback"
            element={
              <ProtectedRoute roles={["instructor"]}>
                <StudentFeedback />
              </ProtectedRoute>
            }
          />
          <Route
            path="/instructor/chat"
            element={
              <ProtectedRoute roles={["instructor"]}>
                <InstructorChat />
              </ProtectedRoute>
            }
          />

          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}
