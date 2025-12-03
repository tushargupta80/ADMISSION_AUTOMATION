import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [message, setMessage] = useState("");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    if (!user || user.role !== "student") {
      navigate("/login");
      return;
    }
    const fetchCourses = async () => {
      try {
        const res = await api.get("/courses");
        setCourses(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCourses();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applyCourse = async (courseId) => {
    setMessage("");
    try {
      await api.post("/applications", { courseId });
      setMessage("✅ Applied successfully");
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to apply");
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Welcome, {user?.name}</h1>
        <p className="page-subtitle">
          Browse available programmes and submit your admission applications.
        </p>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Available Courses</h2>
            <p className="card-subtitle">
              Click <strong>Apply</strong> to create an application for that course.
            </p>
          </div>
        </div>

        {message && <p className="muted">{message}</p>}

        {courses.length === 0 ? (
          <p className="muted">No active courses have been published yet.</p>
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
                  <th></th>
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
                    <td>
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => applyCourse(c._id)}
                      >
                        Apply
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
