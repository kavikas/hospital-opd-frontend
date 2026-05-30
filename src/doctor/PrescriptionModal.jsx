import React, { useState, useContext } from "react";
import { FaTimes, FaSave } from "react-icons/fa";
import { DoctorContext } from "./DoctorContext";

const PrescriptionModal = ({ patient, onClose }) => {
  const { completeAppointment } = useContext(DoctorContext);

  const [prescription, setPrescription] = useState({
    diagnosis: "",
    medicines: "",
    dosage: "",
    notes: "",
    nextVisit: ""
  });

  if (!patient) return null;

  const handleChange = (e) => {
    setPrescription({ ...prescription, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if(!prescription.diagnosis || !prescription.medicines) {
      alert("Please enter at least Diagnosis and Medicines.");
      return;
    }
    completeAppointment(patient.id, prescription);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <div>
            <h3>Prescription</h3>
            <p style={{ margin: '0.25rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Patient: <strong>{patient.name}</strong> ({patient.token})
            </p>
          </div>
          <button className="close-btn" onClick={onClose}><FaTimes /></button>
        </div>
        
        <div className="modal-body">
          <div className="form-group">
            <label>Diagnosis</label>
            <input 
              type="text" 
              name="diagnosis" 
              className="form-input" 
              placeholder="e.g. Viral Fever" 
              value={prescription.diagnosis}
              onChange={handleChange}
            />
          </div>

          <div className="detail-grid">
            <div className="form-group">
              <label>Medicines</label>
              <textarea 
                name="medicines" 
                className="form-input" 
                placeholder="e.g. Paracetamol 500mg" 
                value={prescription.medicines}
                onChange={handleChange}
              ></textarea>
            </div>
            <div className="form-group">
              <label>Dosage Instructions</label>
              <textarea 
                name="dosage" 
                className="form-input" 
                placeholder="e.g. 1-0-1 after meals" 
                value={prescription.dosage}
                onChange={handleChange}
              ></textarea>
            </div>
          </div>

          <div className="form-group">
            <label>Additional Notes</label>
            <textarea 
              name="notes" 
              className="form-input" 
              placeholder="e.g. Drink plenty of water" 
              value={prescription.notes}
              onChange={handleChange}
              style={{ minHeight: '60px' }}
            ></textarea>
          </div>

          <div className="form-group">
            <label>Next Visit Date (Optional)</label>
            <input 
              type="date" 
              name="nextVisit" 
              className="form-input" 
              value={prescription.nextVisit}
              onChange={handleChange}
            />
          </div>
        </div>
        
        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>
            <FaSave /> Save & Complete
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrescriptionModal;
