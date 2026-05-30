import React, { useState } from "react";
import "../styles/patient.css";
import { FaClock, FaCheckCircle, FaTimesCircle, FaTrashAlt, FaUserMd, FaSpinner, FaMapMarkerAlt } from "react-icons/fa";
import { PatientContext } from "./PatientContext";

const QueueStatus = () => {
  const { queueData, cancelAppointment } = React.useContext(PatientContext);

  const handleRemove = (id) => {
    cancelAppointment(id);
  };

  const getStatusIcon = (status) => {
    switch(status.toLowerCase()) {
      case 'waiting': return <FaClock />;
      case 'in consultation': return <FaSpinner />;
      case 'completed': return <FaCheckCircle />;
      case 'cancelled': return <FaTimesCircle />;
      default: return <FaClock />;
    }
  };

  const getStatusClass = (status) => {
    switch(status.toLowerCase()) {
      case 'waiting': return 'status-waiting';
      case 'in consultation': return 'status-consultation';
      case 'completed': return 'status-completed';
      case 'cancelled': return 'status-cancelled';
      default: return 'status-waiting';
    }
  };

  return (
    <div className="queue-status-page">
      <div className="queue-header">
        <h2 className="section-title">Live Queue Status</h2>
        <p className="section-subtitle">Track your appointment and queue position</p>
      </div>

      <div className="queue-cards-container">
        {queueData.length === 0 ? (
          <div className="empty-state glass-panel">
            <FaClock className="empty-icon" />
            <h3>No Active Appointments</h3>
            <p>You don't have any upcoming appointments in the queue.</p>
          </div>
        ) : (
          queueData.map((item) => (
            <div className="queue-card premium-card" key={item.id}>
              <div className="queue-token-section">
                <div className="token-badge">{item.token}</div>
                <div className="queue-position">
                  {item.position === 0 ? (
                    <span className="pos-now">Your Turn</span>
                  ) : (
                    <span>Position: <strong>{item.position}</strong></span>
                  )}
                </div>
              </div>

              <div className="queue-info-main">
                <div className="queue-details">
                  <h4>{item.name}</h4>
                  <div className="queue-meta-info">
                    <span className="meta-item"><FaUserMd className="meta-icon" /> {item.doctor}</span>
                    <span className="meta-item"><FaClock className="meta-icon" /> {item.slot}</span>
                  </div>
                </div>
              </div>
              
              <div className="queue-actions">
                <span className={`status-badge ${getStatusClass(item.status)}`}>
                  {getStatusIcon(item.status)} {item.status}
                </span>
                
                {item.status !== 'In Consultation' && item.status !== 'Completed' && (
                  <button
                    className="btn-icon-danger"
                    title="Cancel Appointment"
                    onClick={() => handleRemove(item.id)}
                  >
                    <FaTrashAlt />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default QueueStatus;
