import React, {lazy, Suspense,} from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./components/theme-provider"; 

// Public Pages
const Home = lazy(() => import("./features/public/Home"));
const Login = lazy(() => import("./features/auth/pages/Login"));
const Register = lazy(() => import("./features/auth/pages/Register"));
const NotFound = lazy(() => import("./features/public/NotFound"));

// Admin Pages
const AdminDashboard = lazy(() => import("./features/admin/pages/Dashboard"));
const AdminBookingTable = lazy(() => import("./features/admin/pages/BookingTable"));

// User Pages
const UserDashboard = lazy(() => import("./features/user/pages/Dashboard"));
const BookClass = lazy(() => import("./features/user/pages/BookClass"));
const History = lazy(() => import("./features/user/pages/History"));

// Layouts & Guards
import PrivateRoute from "./components/shared/PrivateRoute";
import AdminLayout from "./layouts/AdminLayout";
import UserLayout from "./layouts/UserLayout";

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Suspense fallback={<div className="text-center p-4">Loading...</div>}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
                <PrivateRoute allowedRole="admin">
                  <AdminLayout />
                </PrivateRoute>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="bookings" element={<AdminBookingTable />} />
              <Route path="*" element={<NotFound />} />
            </Route>

            {/* User Routes */}
            <Route
              path="/dashboard"
              element={
                <PrivateRoute allowedRole="user">
                  <UserLayout />
                </PrivateRoute>
              }
            >
              <Route index element={<UserDashboard />} />
              <Route path="book" element={<BookClass />} />
              <Route path="history" element={<History />} />
              <Route path="*" element={<NotFound />} />
            </Route>

            {/* Fallback route for unmatched URLs */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Router>
    </ThemeProvider>
  );
}

export default App;

