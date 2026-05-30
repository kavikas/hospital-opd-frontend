import React, { useState } from "react";
import "../styles/patient.css";
import { FaPills, FaUserMd, FaProcedures, FaStethoscope, FaBone, FaHeartbeat, FaCheckCircle, FaCalendarAlt, FaUserClock, FaStar, FaChevronRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { PatientContext } from "./PatientContext";

const BookOPD = ({ embedded = false }) => {
  const navigate = useNavigate();
  const { addAppointment } = React.useContext(PatientContext);
  const [step, setStep] = useState(1);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookingDone, setBookingDone] = useState(false);
  const [departments, setDepartments] = useState([]);
  const [doctorsList, setDoctorsList] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState(null);

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const dRes = await fetch("http://localhost:5000/api/department");
        const docRes = await fetch("http://localhost:5000/api/admin/doctors");
        if(dRes.ok) setDepartments(await dRes.json());
        if(docRes.ok) {
          const docs = await docRes.json();
          setDoctorsList(docs.filter(d => d.isActive).map(doc => ({
            id: doc._id,
            name: doc.name,
            departmentId: doc.department ? doc.department._id : null,
            role: doc.department ? doc.department.name : "N/A",
            experience: "10 Years",
            rating: "4.8",
            booked: doc.todayCount || 0,
            slots: [
              { time: "09:00 AM", available: true },
              { time: "10:00 AM", available: true },
              { time: "11:00 AM", available: true },
              { time: "12:00 PM", available: true }
            ]
          })));
        }
      } catch (e) { console.error(e); }
    };
    fetchData();
  }, []);

  const [patientData, setPatientData] = useState({
    name: "",
    age: "",
    phone: "",
    gender: "",
    reason: "",
    symptoms: "",
    date: "",
  });



  return (
    <div className={embedded ? "bookopd-page embedded" : "bookopd-page"}>
      <div className="bookopd-app-card premium-card">
        <div className="bookopd-header">
          <h2 className="section-title">Book OPD Visit</h2>
          <p className="section-subtitle">Follow the simple steps below to schedule your appointment.</p>
        </div>

        <div className="step-progress">
          <div className={`step-indicator ${step >= 1 ? "active" : ""} ${step > 1 ? "completed" : ""}`} onClick={() => setStep(1)}>
            <div className="step-circle">{step > 1 ? <FaCheckCircle /> : 1}</div>
            <span className="step-label">Visit Type</span>
          </div>
          <div className={`step-line ${step > 1 ? "active" : ""}`}></div>
          
          <div className={`step-indicator ${step >= 2 ? "active" : ""} ${step > 2 ? "completed" : ""}`} onClick={() => setStep(2)}>
            <div className="step-circle">{step > 2 ? <FaCheckCircle /> : 2}</div>
            <span className="step-label">Department</span>
          </div>
          <div className={`step-line ${step > 2 ? "active" : ""}`}></div>
          
          <div className={`step-indicator ${step >= 3 ? "active" : ""} ${step > 3 ? "completed" : ""}`} onClick={() => setStep(3)}>
            <div className="step-circle">{step > 3 ? <FaCheckCircle /> : 3}</div>
            <span className="step-label">Doctor & Slot</span>
          </div>
          <div className={`step-line ${step > 3 ? "active" : ""}`}></div>

          <div className={`step-indicator ${step >= 4 ? "active" : ""} ${step > 4 ? "completed" : ""}`} onClick={() => { if(selectedSlot) setStep(4); }}>
            <div className="step-circle">{step > 4 ? <FaCheckCircle /> : 4}</div>
            <span className="step-label">Details</span>
          </div>
          <div className={`step-line ${step > 4 ? "active" : ""}`}></div>
          
          <div className={`step-indicator ${step >= 5 ? "active" : ""}`} onClick={() => { if(patientData.name) setStep(5); }}>
            <div className="step-circle">5</div>
            <span className="step-label">Confirm</span>
          </div>
        </div>

        <div className="step-content">
          {step === 1 && (
            <div className="option-grid">
              <div className="option-card interactive-card" onClick={() => setStep(2)}>
                <div className="option-icon-wrapper glass-icon">
                  <FaPills />
                </div>
                <h4>Tablet / Medicine</h4>
                <p>Collect prescribed medicines from pharmacy</p>
                <FaChevronRight className="card-arrow" />
              </div>

              <div className="option-card interactive-card" onClick={() => setStep(2)}>
                <div className="option-icon-wrapper glass-icon">
                  <FaUserMd />
                </div>
                <h4>Doctor Consultation</h4>
                <p>Schedule a routine or specialist checkup</p>
                <FaChevronRight className="card-arrow" />
              </div>

              <div className="option-card interactive-card" onClick={() => setStep(2)}>
                <div className="option-icon-wrapper glass-icon">
                  <FaProcedures />
                </div>
                <h4>Treatment / Procedure</h4>
                <p>Schedule treatments and minor procedures</p>
                <FaChevronRight className="card-arrow" />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="option-grid">
            <div className="option-grid">
              {departments.map((dept) => (
                <div key={dept._id} className="option-card interactive-card" onClick={() => { setSelectedDepartment(dept._id); setStep(3); }}>
                  <div className="option-icon-wrapper glass-icon">
                    <FaStethoscope />
                  </div>
                  <h4>{dept.name}</h4>
                  <p>Book a specialist</p>
                  <FaChevronRight className="card-arrow" />
                </div>
              ))}
            </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 className="step-title">Select a Doctor & Slot</h3>
              <div className="doctor-grid">
                {doctorsList.filter(d => d.departmentId === selectedDepartment).map(doc => (
                  <div key={doc.id} className={`doctor-profile-card ${selectedDoctor?.id === doc.id ? 'selected' : ''}`}>
                    <div className="doctor-header" onClick={() => setSelectedDoctor(doc)}>
                      <img src={`https://ui-avatars.com/api/?name=${doc.name.replace(' ', '+')}&background=eff6ff&color=2563eb&rounded=true&size=128`} alt={doc.name} className="doctor-avatar" />
                      <div className="doctor-info">
                        <h4>{doc.name}</h4>
                        <span className="doctor-specialty">{doc.role}</span>
                        <div className="doctor-meta">
                          <span className="rating"><FaStar className="star-icon"/> {doc.rating}</span>
                          <span className="exp">• {doc.experience}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="doctor-stats">
                      <div className="stat-item">
                        <span className="stat-label">Booked</span>
                        <span className="stat-value"><FaUserClock className="stat-icon warning"/> {doc.booked}</span>
                      </div>
                      <div className="stat-item">
                        <span className="stat-label">Available</span>
                        <span className="stat-value"><FaCalendarAlt className="stat-icon success"/> {doc.slots.filter(s => s.available).length}</span>
                      </div>
                    </div>

                    {selectedDoctor?.id === doc.id && (
                      <div className="slots-container">
                        <p className="slots-label">Available Slots</p>
                        <div className="slots-grid">
                          {doc.slots.map((slot, idx) => (
                            <button 
                              key={idx}
                              className={`slot-btn ${slot.available ? 'available' : 'booked'} ${selectedSlot === slot.time ? 'selected' : ''}`}
                              disabled={!slot.available}
                              onClick={() => setSelectedSlot(slot.time)}
                            >
                              {slot.time}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {!selectedDoctor || selectedDoctor.id !== doc.id ? (
                      <button className="btn-secondary full-width mt-1" onClick={() => setSelectedDoctor(doc)}>
                        View Slots
                      </button>
                    ) : (
                      <button 
                        className="btn-primary full-width mt-1" 
                        disabled={!selectedSlot}
                        onClick={() => setStep(4)}
                      >
                        Continue with {selectedSlot ? selectedSlot : 'Slot'}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="form-container">
              <h3 className="step-title">Patient Details</h3>
              
              <div className="form-grid">
                <div className="form-group full-width">
                  <label className="form-label">Appointment Details</label>
                  <div className="selected-info-box">
                    <div className="info-main">
                      <strong>{selectedDoctor?.name}</strong> • {selectedDoctor?.role}
                    </div>
                    <div className="info-sub">
                      Slot: <span className="highlight-text">{selectedSlot}</span>
                    </div>
                    <button className="link-btn" onClick={() => setStep(3)}>Change</button>
                  </div>
                </div>

                <div className="form-group full-width">
                  <label className="form-label">Patient Full Name</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Enter full name"
                    value={patientData.name}
                    onChange={(e) => setPatientData({ ...patientData, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Age</label>
                  <input
                    type="number"
                    className="form-input"
                    placeholder="e.g. 35"
                    value={patientData.age}
                    onChange={(e) => setPatientData({ ...patientData, age: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <select 
                    className="form-input custom-select"
                    value={patientData.gender}
                    onChange={(e) => setPatientData({ ...patientData, gender: e.target.value })}
                  >
                    <option value="" disabled>Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Enter 10-digit number"
                    value={patientData.phone}
                    onChange={(e) => setPatientData({ ...patientData, phone: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Preferred Date</label>
                  <input
                    type="date"
                    className="form-input"
                    value={patientData.date}
                    onChange={(e) => setPatientData({ ...patientData, date: e.target.value })}
                  />
                </div>

                <div className="form-group full-width">
                  <label className="form-label">Reason for Visit</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., General checkup, Fever"
                    value={patientData.reason}
                    onChange={(e) => setPatientData({ ...patientData, reason: e.target.value })}
                  />
                </div>

                <div className="form-group full-width">
                  <label className="form-label">Symptoms & Problem Description</label>
                  <textarea
                    className="form-input textarea"
                    placeholder="Briefly describe the symptoms..."
                    rows="3"
                    value={patientData.symptoms}
                    onChange={(e) => setPatientData({ ...patientData, symptoms: e.target.value })}
                  ></textarea>
                </div>
              </div>

              <div className="form-actions">
                <button className="btn-secondary" onClick={() => setStep(3)}>Back</button>
                <button className="btn-primary" onClick={() => setStep(5)} disabled={!patientData.name || !patientData.phone}>Review & Confirm</button>
              </div>
            </div>
          )}

          {step === 5 && !bookingDone && (
            <div className="booking-summary-card premium-card">
              <div className="summary-header">
                <div className="success-icon">
                  <FaCheckCircle />
                </div>
                <h3>Review Appointment</h3>
                <p>Please confirm your details before booking</p>
              </div>
              
              <div className="summary-body">
                <div className="summary-section">
                  <h4 className="summary-section-title">Appointment</h4>
                  <div className="summary-row">
                    <span className="summary-label">Doctor</span>
                    <span className="summary-value highlight">{selectedDoctor?.name}</span>
                  </div>
                  <div className="summary-row">
                    <span className="summary-label">Department</span>
                    <span className="summary-value">{selectedDoctor?.role}</span>
                  </div>
                  <div className="summary-row">
                    <span className="summary-label">Date & Time</span>
                    <span className="summary-value">{patientData.date || 'Today'} at {selectedSlot}</span>
                  </div>
                </div>

                <div className="summary-section">
                  <h4 className="summary-section-title">Patient Info</h4>
                  <div className="summary-row">
                    <span className="summary-label">Name</span>
                    <span className="summary-value">{patientData.name}</span>
                  </div>
                  <div className="summary-row">
                    <span className="summary-label">Age & Gender</span>
                    <span className="summary-value">{patientData.age} • {patientData.gender || 'N/A'}</span>
                  </div>
                  <div className="summary-row">
                    <span className="summary-label">Contact</span>
                    <span className="summary-value">{patientData.phone}</span>
                  </div>
                  <div className="summary-row">
                    <span className="summary-label">Reason</span>
                    <span className="summary-value">{patientData.reason || 'N/A'}</span>
                  </div>
                </div>

                <div className="form-actions">
                  <button className="btn-secondary" onClick={() => setStep(4)}>Edit Details</button>
                  <button
                    className="btn-primary glow-btn"
                    onClick={async () => {
                      const success = await addAppointment({
                        patientName: patientData.name,
                        patientPhone: patientData.phone,
                        age: patientData.age,
                        gender: patientData.gender,
                        departmentId: selectedDoctor?.departmentId,
                        doctorId: selectedDoctor?.id, // Sent just in case
                        symptoms: patientData.symptoms || patientData.reason,
                        slot: selectedSlot,
                        visitType: "Consultation"
                      });
                      
                      if (success) {
                        setBookingDone(true);
                        setTimeout(() => {
                           navigate("/patient-dashboard?tab=status");
                        }, 1500);
                      }
                    }}
                  >
                    Confirm Appointment
                  </button>
                </div>
              </div>
            </div>
          )}

          {bookingDone && (
             <div className="booking-summary-card premium-card" style={{textAlign: 'center', padding: '3rem 2rem'}}>
                <div className="success-icon" style={{margin: '0 auto 1.5rem', width: '80px', height: '80px', fontSize: '3rem'}}>
                  <FaCheckCircle />
                </div>
                <h2 style={{color: 'var(--status-completed)', marginBottom: '0.5rem'}}>Booking Confirmed!</h2>
                <p style={{color: 'var(--text-muted)'}}>Redirecting to Queue Status...</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookOPD;
