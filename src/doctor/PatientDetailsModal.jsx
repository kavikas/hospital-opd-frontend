import React from "react";
import { FaTimes, FaPhoneAlt, FaVenusMars, FaCalendarAlt, FaNotesMedical, FaStethoscope } from "react-icons/fa";

const PatientDetailsModal = ({ patient, onClose }) => {
  if (!patient) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Patient Details</h3>
          <button className="close-btn" onClick={onClose}><FaTimes /></button>
        </div>
        
        <div className="modal-body">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
            <div className="profile-img" style={{ width: '80px', height: '80px', margin: 0, fontSize: '2rem', flexShrink: 0 }}>
              {patient.name.charAt(0)}
            </div>
            <div>
              <h2 style={{ margin: '0 0 0.25rem 0', color: 'var(--secondary)' }}>{patient.name}</h2>
              <span className="status-badge badge-waiting">{patient.status}</span>
            </div>
          </div>

          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label"><FaVenusMars/> Gender</span>
              <span className="detail-value">{patient.gender}</span>
            </div>
            
            <div className="detail-item">
              <span className="detail-label"><FaCalendarAlt/> Age</span>
              <span className="detail-value">{patient.age} Years</span>
            </div>

            <div className="detail-item">
              <span className="detail-label"><FaPhoneAlt/> Contact</span>
              <span className="detail-value">{patient.phone}</span>
            </div>

            <div className="detail-item">
              <span className="detail-label"><FaStethoscope/> Visit Type</span>
              <span className="detail-value">{patient.visitType}</span>
            </div>

            <div className="detail-item" style={{ gridColumn: '1 / -1' }}>
              <span className="detail-label"><FaNotesMedical/> Symptoms & Reason</span>
              <span className="detail-value" style={{ background: 'var(--bg-main)', padding: '1rem', borderRadius: 'var(--radius-md)', marginTop: '0.5rem', display: 'block' }}>
                {patient.symptoms || "No symptoms recorded."}
              </span>
            </div>
          </div>
        </div>
        
        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default PatientDetailsModal;
