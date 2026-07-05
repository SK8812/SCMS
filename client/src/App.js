import { BrowserRouter, Routes, Route } from "react-router-dom";

// ==============================
// Public Pages
// ==============================

import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import AdminLogin from "./pages/AdminLogin/AdminLogin";

// ==============================
// User Pages
// ==============================

import UserDashboard from "./pages/user/Dashboard";
import ComplaintForm from "./pages/complaints/ComplaintForm";
import ComplaintList from "./pages/complaints/ComplaintList";
import ComplaintDetails from "./pages/complaints/ComplaintDetails";

// ==============================
// Admin Pages
// ==============================

import AdminDashboard from "./pages/admin/Dashboard";

// ==============================
// Protected Route
// ==============================

import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ======================================
            Public Routes
        ======================================= */}

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/admin/login" element={<AdminLogin />} />

        {/* ======================================
            User Routes
        ======================================= */}

        <Route
          path="/user/dashboard"
          element={
            <ProtectedRoute role="user">
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/create"
          element={
            <ProtectedRoute role="user">
              <ComplaintForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/complaints"
          element={
            <ProtectedRoute role="user">
              <ComplaintList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/complaints/:id"
          element={
            <ProtectedRoute role="user">
              <ComplaintDetails />
            </ProtectedRoute>
          }
        />

        {/* ======================================
            Admin Routes
        ======================================= */}

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* ======================================
            404 Page
        ======================================= */}

        <Route
          path="*"
          element={
            <div
              style={{
                textAlign: "center",
                marginTop: "80px",
              }}
            >
              <h1>404</h1>
              <h3>Page Not Found</h3>
            </div>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;