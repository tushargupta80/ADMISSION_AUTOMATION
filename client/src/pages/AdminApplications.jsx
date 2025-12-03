import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const statusClass = (status) => {
  if (status === "selected") return "badge badge-selected";
  if (status === "rejected") return "badge badge-rejected";
  return "badge badge-submitted";
};

const AdminApplications = () => {
  const navigate = useNavigate();
  const [apps, setApps] = useState([]);
  const [message, setMessage] = useState("");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const loadApplications = async () => {
    try {
      const res = await api.get("/applications");
      setApps(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/login");
      return;
    }
     
    loadApplications();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateStatus = async (id, status) => {
    setMessage("");
    try {
      await api.put(`/applications/${id}/status`, { status });
      setMessage("Status updated.");
      loadApplications();
    } catch (err) {
      setMessage(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">All Applications</h1>
        <p className="page-subtitle">
          Review, shortlist and finalize applications across all courses.
        </p>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Applications list</h2>
          <span className="card-subtitle">
            Total: <strong>{apps.length}</strong>
          </span>
        </div>

        {message && <p className="muted">{message}</p>}

        {apps.length === 0 ? (
          <p className="muted center-text">No applications available yet.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Application No.</th>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Status</th>
                  <th>Change Status</th>
                </tr>
              </thead>
              <tbody>
                {apps.map((a) => (
                  <tr key={a._id}>
                    <td>{a.applicationNumber}</td>
                    <td>{a.student?.name}</td>
                    <td>{a.course?.courseName}</td>
                    <td>
                      <span className={statusClass(a.status)}>{a.status}</span>
                    </td>
                    <td>
                      <select
                        value={a.status}
                        onChange={(e) => updateStatus(a._id, e.target.value)}
                        style={{ minWidth: "9rem" }}
                      >
                        <option value="submitted">submitted</option>
                        <option value="under_review">under_review</option>
                        <option value="shortlisted">shortlisted</option>
                        <option value="selected">selected</option>
                        <option value="rejected">rejected</option>
                      </select>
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

export default AdminApplications;
