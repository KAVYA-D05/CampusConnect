
import { useEffect, useState } from "react";
import API from "./services/api";
import "./App.css";

const initialForm = {
  companyName: "",
  role: "",
  location: "",
  salary: "",
  jobType: "Internship",
  status: "Applied",
  applicationDate: new Date().toISOString().slice(0, 10),
  deadline: "",
  notes: ""
};

function App() {
  const [applications, setApplications] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Fetch applications when page loads
  useEffect(() => {
    fetchApplications();
  }, []);

  // GET all applications
  const fetchApplications = async () => {
    try {
      const response = await API.get("/applications");
      setApplications(response.data.data);
      setError("");
    } catch (err) {
      setError("Unable to fetch applications. Check your backend.");
    } finally {
      setLoading(false);
    }
  };

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      ...initialForm,
      applicationDate: new Date().toISOString().slice(0, 10)
    });

    setEditingId(null);
  };

  // CREATE or UPDATE application
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const data = {
        ...formData,
        salary: Number(formData.salary || 0),
        deadline: formData.deadline || null
      };

      if (editingId) {
        await API.put(`/applications/${editingId}`, data);
        setMessage("Application updated successfully!");
      } else {
        await API.post("/applications", data);
        setMessage("Application added successfully!");
      }

      resetForm();
      await fetchApplications();

    } catch (err) {
      setMessage(
        err.response?.data?.message || "Operation failed."
      );
    }
  };

  // Load application details into form for editing
  const handleEdit = (application) => {
    setEditingId(application._id);

    setFormData({
      companyName: application.companyName || "",
      role: application.role || "",
      location: application.location || "",
      salary: application.salary ?? "",
      jobType: application.jobType || "Internship",
      status: application.status || "Applied",

      applicationDate: application.applicationDate
        ? new Date(application.applicationDate)
            .toISOString()
            .slice(0, 10)
        : "",

      deadline: application.deadline
        ? new Date(application.deadline)
            .toISOString()
            .slice(0, 10)
        : "",

      notes: application.notes || ""
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // DELETE application
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/applications/${id}`);

      setMessage("Application deleted successfully!");

      if (editingId === id) {
        resetForm();
      }

      await fetchApplications();

    } catch (err) {
      setMessage("Failed to delete application.");
    }
  };

  // Dashboard statistics
  const totalApplications = applications.length;

  const interviewCount = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const selectedCount = applications.filter(
    (app) => app.status === "Selected"
  ).length;

  const pendingCount = applications.filter(
    (app) =>
      app.status === "Applied" ||
      app.status === "Shortlisted"
  ).length;

  const rejectedCount = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  // Search and status filtering
  const filteredApplications = applications.filter((app) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      app.companyName.toLowerCase().includes(search) ||
      app.role.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" ||
      app.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="container">

      {/* Header */}
      <header className="header">
        <h1>CampusConnect</h1>
        <p>Placement & Internship Tracker</p>
      </header>

      {/* Dashboard Statistics */}
      <section className="dashboard-stats">

        <div className="stat-card">
          <h3>Total Applications</h3>
          <h2>{totalApplications}</h2>
        </div>

        <div className="stat-card">
          <h3>Interviews</h3>
          <h2>{interviewCount}</h2>
        </div>

        <div className="stat-card">
          <h3>Selected</h3>
          <h2>{selectedCount}</h2>
        </div>

        <div className="stat-card">
          <h3>Pending</h3>
          <h2>{pendingCount}</h2>
        </div>

      </section>

      {/* Add / Edit Application Form */}
      <section className="form-section">

        <h2>
          {editingId ? "Edit Application" : "Add New Application"}
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="companyName"
            placeholder="Company Name"
            value={formData.companyName}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="role"
            placeholder="Job Role"
            value={formData.role}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
          />

          <input
            type="number"
            name="salary"
            min="0"
            placeholder="Salary"
            value={formData.salary}
            onChange={handleChange}
          />

          <select
            name="jobType"
            value={formData.jobType}
            onChange={handleChange}
          >
            <option value="Internship">Internship</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
          </select>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Applied">Applied</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>

          <label>Application Date</label>

          <input
            type="date"
            name="applicationDate"
            value={formData.applicationDate}
            onChange={handleChange}
          />

          <label>Deadline</label>

          <input
            type="date"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
          />

          <textarea
            name="notes"
            placeholder="Additional Notes"
            value={formData.notes}
            onChange={handleChange}
          />

          <div className="form-buttons">

            <button type="submit" className="primary-button">
              {editingId ? "Update Application" : "Add Application"}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel-button"
                onClick={resetForm}
              >
                Cancel Edit
              </button>
            )}

          </div>

        </form>

        {message && (
          <p className="success-message">{message}</p>
        )}

        {error && (
          <p className="error-message">{error}</p>
        )}

      </section>

      {/* Applications List */}
      <section className="applications-section">

        <h2>My Applications ({filteredApplications.length})</h2>

        {/* Search and Filter */}
        <div className="filter-section">

          <input
            type="text"
            placeholder="Search company or job role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Applied">Applied</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>

        </div>

        {loading && <p>Loading applications...</p>}

        {!loading && !error && filteredApplications.length === 0 && (
          <p className="empty-message">
            No applications found.
          </p>
        )}

        {/* Application Cards */}
        <div className="application-list">

          {filteredApplications.map((application) => (

            <div
              className="application-card"
              key={application._id}
            >

              <h3>{application.companyName}</h3>

              <span className={`status-badge ${application.status.toLowerCase()}`}>
                {application.status}
              </span>

              <p>
                <strong>Role:</strong> {application.role}
              </p>

              <p>
                <strong>Location:</strong> {application.location || "Not specified"}
              </p>

              <p>
                <strong>Job Type:</strong> {application.jobType}
              </p>

              <p>
                <strong>Salary:</strong> ₹{application.salary || 0}
              </p>

              <p>
                <strong>Application Date:</strong>{" "}
                {application.applicationDate
                  ? new Date(application.applicationDate).toLocaleDateString("en-IN")
                  : "Not specified"}
              </p>

              {application.deadline && (
                <p>
                  <strong>Deadline:</strong>{" "}
                  {new Date(application.deadline).toLocaleDateString("en-IN")}
                </p>
              )}

              {application.notes && (
                <p>
                  <strong>Notes:</strong> {application.notes}
                </p>
              )}

              <div className="card-buttons">

                <button
                  className="edit-button"
                  onClick={() => handleEdit(application)}
                >
                  Edit
                </button>

                <button
                  className="delete-button"
                  onClick={() => handleDelete(application._id)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

      <footer>
        <p>CampusConnect © 2026 | Placement & Internship Tracker</p>
      </footer>

    </div>
  );
}

export default App;
