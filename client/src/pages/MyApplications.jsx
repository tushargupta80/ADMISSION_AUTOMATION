import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const MyApplications = () => {
  const navigate = useNavigate();
  const [apps, setApps] = useState([]);
  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    if (!user || user.role !== "student") {
      navigate("/login");
      return;
    }
    const fetchApps = async () => {
      try {
        const res = await api.get("/applications/my");
        setApps(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchApps();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <h2>My Applications</h2>
      {apps.length === 0 && <p>No applications yet.</p>}
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Application No.</th>
            <th>Course</th>
            <th>Status</th>
            <th>Remarks</th>
          </tr>
        </thead>
        <tbody>
          {apps.map((a) => (
            <tr key={a._id}>
              <td>{a.applicationNumber}</td>
              <td>{a.course?.courseName}</td>
              <td>{a.status}</td>
              <td>{a.remarks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyApplications;
