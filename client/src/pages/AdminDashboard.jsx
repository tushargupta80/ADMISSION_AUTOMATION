import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalApps: 0 });
  const [courses, setCourses] = useState([]);

  const [form, setForm] = useState({
    courseName: "",
    courseCode: "",
    department: "",
    totalSeats: "",
    minPercentageRequired: "",
    applicationFee: "",
  });

  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const loadStats = async () => {
    try {
      const res = await api.get("/applications");
      setStats({ totalApps: res.data.length });
    } catch (err) {
      console.error(err);
    }
  };

  const loadCourses = async () => {
    try {
      const res = await api.get("/courses");
      setCourses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/login");
      return;
    }
     
    loadStats();
    loadCourses();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");

    try {
      await api.post("/courses", {
        ...form,
        totalSeats: Number(form.totalSeats || 0),
        minPercentageRequired: Number(form.minPercentageRequired || 0),
        applicationFee: Number(form.applicationFee || 0),
      });

      setMsg("✅ Course created successfully.");
      setForm({
        courseName: "",
        courseCode: "",
        department: "",
        totalSeats: "",
        minPercentageRequired: "",
        applicationFee: "",
      });

      loadCourses();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create course.");
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="page-subtitle">
          Monitor overall applications and manage the list of available courses.
        </p>
      </div>

      <div className="dashboard-grid">
        {/* Left: stats + add course */}
        <div>
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Overview</h2>
            </div>
            <p className="card-subtitle">
              Total applications: <strong>{stats.totalApps}</strong>
            </p>
            <p className="muted">
              Go to the <strong>Applications</strong> page to review and update
              individual applications.
            </p>
          </div>

          <div className="card" style={{ marginTop: "1.5rem" }}>
            <div className="card-header">
              <h2 className="card-title">Add New Course</h2>
              <p className="card-subtitle">Publish a programme for students to apply.</p>
            </div>

            {msg && <p className="muted">{msg}</p>}
            {error && <p className="muted" style={{ color: "#f97373" }}>{error}</p>}

            <form className="form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Course Name</label>
                <input
                  name="courseName"
                  value={form.courseName}
                  onChange={handleChange}
                  placeholder="B.Tech Computer Science"
                  required
                />
              </div>

              <div className="form-group">
                <label>Course Code</label>
                <input
                  name="courseCode"
                  value={form.courseCode}
                  onChange={handleChange}
                  placeholder="BTCS101"
                  required
                />
              </div>

              <div className="form-group">
                <label>Department</label>
                <input
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  placeholder="Computer Science & Engineering"
                  required
                />
              </div>

              <div className="form-group">
                <label>Total Seats</label>
                <input
                  type="number"
                  name="totalSeats"
                  value={form.totalSeats}
                  onChange={handleChange}
                  placeholder="60"
                  min="0"
                />
              </div>

              <div className="form-group">
                <label>Minimum Percentage Required</label>
                <input
                  type="number"
                  name="minPercentageRequired"
                  value={form.minPercentageRequired}
                  onChange={handleChange}
                  placeholder="60"
                  min="0"
                  max="100"
                />
              </div>

              <div className="form-group">
                <label>Application Fee (₹)</label>
                <input
                  type="number"
                  name="applicationFee"
                  value={form.applicationFee}
                  onChange={handleChange}
                  placeholder="1500"
                  min="0"
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: "0.5rem" }}>
                Add Course
              </button>
            </form>
          </div>
        </div>

        {/* Right: current courses */}
        <div>
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Published Courses</h2>
              <span className="card-subtitle">
                Active: <strong>{courses.length}</strong>
              </span>
            </div>

            {courses.length === 0 ? (
              <p className="muted">No courses added yet. Use the form to create one.</p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Course</th>
                      <th>Code</th>
                      <th>Department</th>
                      <th>Seats</th>
                      <th>Min %</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((c) => (
                      <tr key={c._id}>
                        <td>{c.courseName}</td>
                        <td>{c.courseCode}</td>
                        <td>{c.department}</td>
                        <td>{c.totalSeats}</td>
                        <td>{c.minPercentageRequired}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
