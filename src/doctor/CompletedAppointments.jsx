import React, { useContext, useState } from "react";
import { DoctorContext } from "./DoctorContext";
import { FaSearch, FaCheckCircle, FaFileMedical } from "react-icons/fa";

const CompletedAppointments = () => {
  const { completed } = useContext(DoctorContext);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAppointments = completed.filter(app => 
    app.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    app.token.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dashboard-page">
      <div className="queue-header-actions">
        <h2 style={{ fontSize: "1.5rem", margin: 0, color: "var(--secondary)" }}>Completed Appointments</h2>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--bg-card)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-pill)', border: '1px solid var(--border)' }}>
          <FaSearch color="var(--text-muted)" />
          <input 
            type="text" 
            placeholder="Search name or token..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ border: 'none', outline: 'none', background: 'transparent', width: '200px' }}
          />
        </div>
      </div>

      {filteredAppointments.length === 0 ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)" }}>
          <h3>No completed appointments found.</h3>
        </div>
      ) : (
        <table className="modern-table">
          <thead>
            <tr>
              <th>Token</th>
              <th>Patient Name</th>
              <th>Date & Time</th>
              <th>Prescription</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredAppointments.map(app => (
              <tr key={app.id}>
                <td>
                  <span style={{ fontWeight: 700, color: "var(--primary)" }}>{app.token}</span>
                </td>
                <td>{app.name}</td>
                <td>{app.date} <span style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginLeft: "0.5rem" }}>{app.time}</span></td>
                <td>
                  {app.prescription ? (
                    <span className="status-badge badge-progress" style={{ background: 'var(--primary-light)' }}>
                      <FaFileMedical /> Added
                    </span>
                  ) : (
                    <span style={{ color: 'var(--text-muted)' }}>None</span>
                  )}
                </td>
                <td>
                  <span className="status-badge badge-completed"><FaCheckCircle /> Completed</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CompletedAppointments;
