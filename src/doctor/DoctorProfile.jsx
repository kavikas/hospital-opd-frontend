import React, { useContext, useState } from "react";
import { DoctorContext } from "./DoctorContext";
import { FaEdit, FaSave, FaEnvelope, FaPhoneAlt, FaGraduationCap, FaBriefcaseMedical, FaClock } from "react-icons/fa";

const DoctorProfile = () => {
  const { profile, updateProfile } = useContext(DoctorContext);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(profile);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    updateProfile(formData);
    setIsEditing(false);
  };

  return (
    <div className="dashboard-page" style={{ display: 'flex', justifyContent: 'center' }}>
      <div className="profile-card" style={{ width: '100%', maxWidth: '700px', textAlign: 'left' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div className="profile-img" style={{ margin: 0, width: '100px', height: '100px', fontSize: '2.5rem' }}>
              {profile.name.replace('Dr. ', '').charAt(0)}
            </div>
            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>{profile.name}</h2>
              <span className="status-badge badge-progress" style={{ background: 'var(--primary-light)' }}>
                {profile.specialization}
              </span>
            </div>
          </div>
          
          <button 
            className="btn btn-outline" 
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          >
            {isEditing ? <><FaSave/> Save Profile</> : <><FaEdit/> Edit Profile</>}
          </button>
        </div>

        <div className="detail-grid" style={{ gridTemplateColumns: '1fr', gap: '1.5rem', marginTop: '2rem', borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
          
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label><FaGraduationCap color="var(--primary)"/> Qualification</label>
            {isEditing ? (
              <input type="text" name="qualification" className="form-input" value={formData.qualification} onChange={handleChange} />
            ) : (
              <div className="detail-value" style={{ padding: '0.5rem 0' }}>{profile.qualification}</div>
            )}
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label><FaBriefcaseMedical color="var(--primary)"/> Experience</label>
            {isEditing ? (
              <input type="text" name="experience" className="form-input" value={formData.experience} onChange={handleChange} />
            ) : (
              <div className="detail-value" style={{ padding: '0.5rem 0' }}>{profile.experience}</div>
            )}
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label><FaClock color="var(--primary)"/> Consultation Timings</label>
            {isEditing ? (
              <input type="text" name="timings" className="form-input" value={formData.timings} onChange={handleChange} />
            ) : (
              <div className="detail-value" style={{ padding: '0.5rem 0' }}>{profile.timings}</div>
            )}
          </div>

          <div className="detail-grid" style={{ marginTop: '1rem' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label><FaEnvelope color="var(--primary)"/> Email Address</label>
              {isEditing ? (
                <input type="email" name="email" className="form-input" value={formData.email} onChange={handleChange} />
              ) : (
                <div className="detail-value" style={{ padding: '0.5rem 0' }}>{profile.email}</div>
              )}
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label><FaPhoneAlt color="var(--primary)"/> Phone Number</label>
              {isEditing ? (
                <input type="text" name="phone" className="form-input" value={formData.phone} onChange={handleChange} />
              ) : (
                <div className="detail-value" style={{ padding: '0.5rem 0' }}>{profile.phone}</div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
