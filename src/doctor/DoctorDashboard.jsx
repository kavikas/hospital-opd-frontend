import React, { useState, useContext } from "react";
import "../styles/doctor.css";
import { FaUserMd, FaUsers, FaCalendarAlt, FaCheckSquare, FaChartPie, FaStethoscope, FaBars, FaTimes, FaCaretDown } from "react-icons/fa";
import { DoctorContext } from "./DoctorContext";

// Import Subcomponents
import DashboardOverview from "./DashboardOverview";
import PatientQueue from "./PatientQueue";
import SlotManagement from "./SlotManagement";
import CompletedAppointments from "./CompletedAppointments";
import DoctorProfile from "./DoctorProfile";

const DoctorDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { profile } = useContext(DoctorContext);

  const renderContent = () => {
    switch (activeTab) {
      case "overview": return <DashboardOverview setActiveTab={setActiveTab} />;
      case "queue": return <PatientQueue />;
      case "slots": return <SlotManagement />;
      case "completed": return <CompletedAppointments />;
      case "profile": return <DoctorProfile />;
      default: return <DashboardOverview setActiveTab={setActiveTab} />;
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="doctor-dashboard-layout fade-up">
      {/* Top Navigation Header */}
      <header className="doctor-header-nav">

        {/* Left: Logo */}
        <div className="header-logo">
          <FaStethoscope size={28} color="var(--primary)" />
          <h2>Hospital <span>OPD</span></h2>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className={`header-center-nav ${isMobileMenuOpen ? 'open' : ''}`}>
          <button className={`header-nav-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => handleTabChange('overview')}>
            Overview
          </button>
          <button className={`header-nav-item ${activeTab === 'queue' ? 'active' : ''}`} onClick={() => handleTabChange('queue')}>
            Patient Queue
          </button>
          <button className={`header-nav-item ${activeTab === 'slots' ? 'active' : ''}`} onClick={() => handleTabChange('slots')}>
            Slot Management
          </button>
          <button className={`header-nav-item ${activeTab === 'completed' ? 'active' : ''}`} onClick={() => handleTabChange('completed')}>
            Completed
          </button>
          <button className={`header-nav-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => handleTabChange('profile')}>
            Doctor Profile
          </button>
        </nav>

        {/* Right: Profile Menu & Mobile Toggle */}
        <div className="header-right">
          <div className="doctor-profile-menu">
            <div className="doc-avatar">
              {profile?.name ? profile.name.replace('Dr. ', '').charAt(0) : "D"}
            </div>
            <div className="doc-info">
              <span className="doc-name">{profile?.name || "Loading..."}</span>
              <span className="doc-spec">{profile?.specialization || ""}</span>
            </div>
            <FaCaretDown className="profile-dropdown-icon" color="var(--text-muted)" style={{ marginLeft: '0.5rem' }} />
          </div>

          <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="doctor-main-content">
        {/* Dynamic Content */}
        {renderContent()}
      </main>
    </div>
  );
};

export default DoctorDashboard;
