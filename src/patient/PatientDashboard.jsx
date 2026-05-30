import React, { useState } from "react";
import "../styles/patient.css";
import BookOPD from "./BookOPD";
import QueueStatus from "./QueueStatus";
import PatientHistory from "./PatientHistory";
import { FaUserCircle, FaStethoscope, FaCaretDown, FaSignOutAlt, FaUserEdit, FaEnvelope, FaPhoneAlt, FaVenusMars, FaCalendarAlt } from "react-icons/fa";
import { useSearchParams, useNavigate } from "react-router-dom";

const PatientDashboard = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "book";
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const setActiveTab = (tab) => {
    setSearchParams({ tab });
  };

  const navigate = useNavigate();
  const [patient, setPatient] = useState({
    name: "User",
    email: "",
    phone: "N/A",
    gender: "N/A",
    age: "N/A"
  });

  React.useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      const userData = JSON.parse(userStr);
      setPatient(prev => ({
        ...prev,
        name: userData.name,
        email: userData.email
      }));

      // Fetch extended patient profile details
      fetch(`http://localhost:5000/api/patient/profile/${userData._id}`)
        .then(res => res.json())
        .then(data => {
          if (data && !data.message) {
            setPatient(prev => ({
              ...prev,
              phone: data.phone || "N/A",
              gender: data.gender || "N/A",
              age: data.age || "N/A"
            }));
          }
        })
        .catch(err => console.error("Failed to fetch profile", err));
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="patient-page">
      {/* Header */}
      <header className="patient-header glass-nav">
        <div className="logo">
          <h2><FaStethoscope className="logo-icon" />Hospital <span>OPD</span></h2>
        </div>

        <nav className="patient-nav">
          <button
            className={`nav-tab ${activeTab === "book" ? "active" : ""}`}
            onClick={() => setActiveTab("book")}
          >
            Book OPD
          </button>
          <button
            className={`nav-tab ${activeTab === "status" ? "active" : ""}`}
            onClick={() => setActiveTab("status")}
          >
            Queue Status
          </button>
          <button
            className={`nav-tab ${activeTab === "history" ? "active" : ""}`}
            onClick={() => setActiveTab("history")}
          >
            History
          </button>
        </nav>

        <div className="header-actions">
          <div className="profile-menu-container">
            <button 
              className="profile-dropdown-btn" 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <div className="profile-avatar-small">
                {patient.name.charAt(0)}
              </div>
              <span className="profile-name">{patient.name}</span>
              <FaCaretDown className={`dropdown-icon ${isDropdownOpen ? 'open' : ''}`} />
            </button>

            {isDropdownOpen && (
              <div className="profile-dropdown-menu glass-panel">
                <div className="dropdown-header">
                  <div className="profile-avatar-large">
                    {patient.name.charAt(0)}
                  </div>
                  <div className="dropdown-user-info">
                    <h4>{patient.name}</h4>
                    <p>{patient.email}</p>
                  </div>
                </div>
                
                <div className="dropdown-details">
                  <div className="detail-item">
                    <FaPhoneAlt className="detail-icon" />
                    <span>{patient.phone}</span>
                  </div>
                  <div className="detail-item">
                    <FaVenusMars className="detail-icon" />
                    <span>{patient.gender}</span>
                  </div>
                  <div className="detail-item">
                    <FaCalendarAlt className="detail-icon" />
                    <span>{patient.age} Years</span>
                  </div>
                </div>

                <div className="dropdown-actions">
                  <button className="dropdown-btn edit-btn">
                    <FaUserEdit /> Edit Profile
                  </button>
                  <button className="dropdown-btn logout-btn" onClick={handleLogout}>
                    <FaSignOutAlt /> Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="dashboard-content">
        {activeTab === "book" && <BookOPD embedded />}
        {activeTab === "status" && <QueueStatus />}
        {activeTab === "history" && <PatientHistory />}
      </main>
    </div>
  );
};

export default PatientDashboard;
