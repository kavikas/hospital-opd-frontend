import React, { useContext, useState } from "react";
import { DoctorContext } from "./DoctorContext";
import { FaPlay, FaCheck, FaTimes, FaEye, FaUserClock, FaNotesMedical, FaPhoneAlt } from "react-icons/fa";

// Modals to be created
import PatientDetailsModal from "./PatientDetailsModal";
import PrescriptionModal from "./PrescriptionModal";

const PatientQueue = () => {
  const { queue, startConsultation, cancelAppointment } = useContext(DoctorContext);
  
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isDetailsModalOpen, setDetailsModalOpen] = useState(false);
  const [isPrescriptionModalOpen, setPrescriptionModalOpen] = useState(false);

  const handleViewDetails = (patient) => {
    setSelectedPatient(patient);
    setDetailsModalOpen(true);
  };

  const handleComplete = (patient) => {
    setSelectedPatient(patient);
    setPrescriptionModalOpen(true);
  };

  return (
    <div className="dashboard-page">
      <div className="queue-header-actions">
        <h2 style={{ fontSize: "1.5rem", margin: 0, color: "var(--secondary)" }}>Active Queue</h2>
        <span className="status-badge badge-waiting">{queue.length} Patients Waiting</span>
      </div>

      <div className="queue-grid">
        {queue.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)" }}>
            <h3>No patients in the queue.</h3>
          </div>
        ) : (
          queue.map((patient) => (
            <div 
              key={patient.id} 
              className={`queue-card ${patient.status === 'In Progress' ? 'in-progress' : ''}`}
            >
              <div className="queue-main">
                <div className="queue-token">{patient.token}</div>
                <div className="queue-details">
                  <h4>{patient.name} <span style={{fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 400}}>({patient.age}y, {patient.gender})</span></h4>
                  
                  <div className="queue-meta">
                    <span><FaUserClock color="var(--primary)" /> {patient.slot}</span>
                    <span><FaNotesMedical color="var(--primary)" /> {patient.visitType}</span>
                    <span><FaPhoneAlt color="var(--primary)" /> {patient.phone}</span>
                  </div>
                </div>
              </div>

              <div className="queue-actions">
                <span className={`status-badge ${patient.status === 'Waiting' ? 'badge-waiting' : 'badge-progress'}`} style={{marginRight: '1rem'}}>
                  {patient.status}
                </span>

                <button 
                  className="btn-icon" 
                  title="View Details"
                  onClick={() => handleViewDetails(patient)}
                >
                  <FaEye />
                </button>

                {patient.status === 'Waiting' && (
                  <button 
                    className="btn btn-primary" 
                    onClick={() => startConsultation(patient.id)}
                  >
                    <FaPlay /> Start
                  </button>
                )}

                {patient.status === 'In Progress' && (
                  <button 
                    className="btn btn-success" 
                    onClick={() => handleComplete(patient)}
                  >
                    <FaCheck /> Complete
                  </button>
                )}

                <button 
                  className="btn-icon danger" 
                  title="Cancel Appointment"
                  onClick={() => cancelAppointment(patient.id)}
                >
                  <FaTimes />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {isDetailsModalOpen && (
        <PatientDetailsModal 
          patient={selectedPatient} 
          onClose={() => setDetailsModalOpen(false)} 
        />
      )}

      {isPrescriptionModalOpen && (
        <PrescriptionModal 
          patient={selectedPatient} 
          onClose={() => setPrescriptionModalOpen(false)} 
        />
      )}
    </div>
  );
};

export default PatientQueue;
