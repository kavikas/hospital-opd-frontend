import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaHospital, FaCaretDown, FaSignOutAlt, FaUserEdit, FaBell } from "react-icons/fa";
import "../styles/admin.css";

import AdminOverview from "./AdminOverview";
import ManageDoctors from "./ManageDoctors";
import ManagePatients from "./ManagePatients";
import ManageAppointments from "./ManageAppointments";
import LiveQueue from "./LiveQueue";
import DepartmentManagement from "./DepartmentManagement";
import ReportsAnalytics from "./ReportsAnalytics";
import AdminSettings from "./AdminSettings";

const AdminDashboard = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  // Get active tab from URL or default to overview
  const activeTab = searchParams.get("tab") || "overview";

  const handleTabChange = (tabName) => {
    setSearchParams({ tab: tabName });
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <div className="admin-page">
      {/* Header section */}
      <header className="admin-header glass-nav">
        <div className="logo">
          <h2><FaHospital className="logo-icon" />CityCare <span>Admin</span></h2>
        </div>

        {/* Navigation tabs */}
        <nav className="admin-nav">
          <button className={`nav-tab ${activeTab === "overview" ? "active" : ""}`} onClick={() => handleTabChange("overview")}>Overview</button>
          <button className={`nav-tab ${activeTab === "doctors" ? "active" : ""}`} onClick={() => handleTabChange("doctors")}>Doctors</button>
          <button className={`nav-tab ${activeTab === "patients" ? "active" : ""}`} onClick={() => handleTabChange("patients")}>Patients</button>
          <button className={`nav-tab ${activeTab === "appointments" ? "active" : ""}`} onClick={() => handleTabChange("appointments")}>Appointments</button>
          <button className={`nav-tab ${activeTab === "queue" ? "active" : ""}`} onClick={() => handleTabChange("queue")}>Queue</button>
          <button className={`nav-tab ${activeTab === "departments" ? "active" : ""}`} onClick={() => handleTabChange("departments")}>Departments</button>
          <button className={`nav-tab ${activeTab === "reports" ? "active" : ""}`} onClick={() => handleTabChange("reports")}>Reports</button>
          <button className={`nav-tab ${activeTab === "settings" ? "active" : ""}`} onClick={() => handleTabChange("settings")}>Settings</button>
        </nav>

        {/* Profile and notifications */}
        <div className="header-actions">
          <FaBell style={{ color: 'var(--text-muted)', fontSize: '1.2rem', cursor: 'pointer' }} />
          
          <div className="profile-menu-container">
            <button className="profile-dropdown-btn" onClick={toggleDropdown}>
              <div className="profile-avatar-small">A</div>
              <span className="profile-name">Admin Kavika</span>
              <FaCaretDown className={`dropdown-icon ${isDropdownOpen ? 'open' : ''}`} />
            </button>

            {isDropdownOpen && (
              <div className="profile-dropdown-menu glass-panel">
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', borderBottom: '1px solid var(--border-color)', paddingBottom: '15px', marginBottom: '15px' }}>
                  <div className="profile-avatar-small" style={{ width: '45px', height: '45px', fontSize: '1.2rem' }}>A</div>
                  <div>
                    <h4 style={{ margin: 0, color: 'var(--dark-blue)' }}>Admin Kavika</h4>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>Hospital Admin</p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <button className="btn-outline" style={{ width: '100%', justifyContent: 'center' }} onClick={() => {handleTabChange("settings"); setIsDropdownOpen(false);}}>
                    <FaUserEdit style={{ marginRight: '8px' }}/> Edit Profile
                  </button>
                  <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', background: 'var(--status-cancelled)' }}>
                    <FaSignOutAlt style={{ marginRight: '8px' }}/> Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main content rendering based on tab */}
      <main className="dashboard-content">
        {activeTab === "overview" && <AdminOverview />}
        {activeTab === "doctors" && <ManageDoctors />}
        {activeTab === "patients" && <ManagePatients />}
        {activeTab === "appointments" && <ManageAppointments />}
        {activeTab === "queue" && <LiveQueue />}
        {activeTab === "departments" && <DepartmentManagement />}
        {activeTab === "reports" && <ReportsAnalytics />}
        {activeTab === "settings" && <AdminSettings />}
      </main>
    </div>
  );
};

export default AdminDashboard;
