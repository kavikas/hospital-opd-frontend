import React, { useContext } from "react";
import { DoctorContext } from "./DoctorContext";
import { FaUsers, FaUserClock, FaCheckCircle, FaCalendarCheck } from "react-icons/fa";

const DashboardOverview = ({ setActiveTab }) => {
  const { profile, queue, completed, slots } = useContext(DoctorContext);

  const totalPatients = queue.length + completed.length;
  const waitingPatients = queue.filter(q => q.status === "Waiting").length;
  const availableSlots = slots.filter(s => !s.booked).length;

  const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const currentDate = new Date().toLocaleDateString('en-US', dateOptions);

  return (
    <div className="dashboard-page">
      <div style={{ marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "1.8rem", color: "var(--secondary)", margin: "0 0 0.5rem 0" }}>
          Welcome back, {profile.name}!
        </h2>
        <p style={{ color: "var(--text-muted)", margin: 0 }}>{currentDate}</p>
      </div>

      <div className="analytics-grid">
        <div className="stat-card blue" onClick={() => setActiveTab('queue')} style={{cursor: 'pointer'}}>
          <div className="stat-icon-wrapper">
            <FaUsers />
          </div>
          <div className="stat-info">
            <h3>{totalPatients}</h3>
            <p>Total Patients Today</p>
          </div>
        </div>

        <div className="stat-card orange" onClick={() => setActiveTab('queue')} style={{cursor: 'pointer'}}>
          <div className="stat-icon-wrapper">
            <FaUserClock />
          </div>
          <div className="stat-info">
            <h3>{waitingPatients}</h3>
            <p>Waiting Patients</p>
          </div>
        </div>

        <div className="stat-card green" onClick={() => setActiveTab('completed')} style={{cursor: 'pointer'}}>
          <div className="stat-icon-wrapper">
            <FaCheckCircle />
          </div>
          <div className="stat-info">
            <h3>{completed.length}</h3>
            <p>Completed Visits</p>
          </div>
        </div>

        <div className="stat-card purple" onClick={() => setActiveTab('slots')} style={{cursor: 'pointer'}}>
          <div className="stat-icon-wrapper">
            <FaCalendarCheck />
          </div>
          <div className="stat-info">
            <h3>{availableSlots}</h3>
            <p>Available Slots</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
