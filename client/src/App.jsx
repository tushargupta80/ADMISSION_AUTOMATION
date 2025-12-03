import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Navbar from "./components/Navbar";
import MyApplications from "./pages/MyApplications";
import AdminApplications from "./pages/AdminApplications";

import "./App.css";

function App() {
  return (
    <div>
      <Navbar />
      <div style={{ padding: "1rem" }}>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/applications" element={<MyApplications />} />

          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/applications" element={<AdminApplications />} />

          <Route path="*" element={<div>404 - Not found</div>} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
