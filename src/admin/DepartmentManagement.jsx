import React, { useContext, useState } from 'react';
import { AdminContext } from './AdminContext';

const DepartmentManagement = () => {
  const { departments, addDepartment } = useContext(AdminContext);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', maxDoctors: '', dailyPatientLimit: '' });

  const handleSave = async () => {
    if(!formData.name) {
      alert("Please enter a name");
      return;
    }
    const success = await addDepartment(formData);
    if(success) {
      setShowModal(false);
      setFormData({ name: '', maxDoctors: '', dailyPatientLimit: '' });
    } else {
      alert("Failed to add department");
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 className="section-title">Departments</h2>
          <p className="section-subtitle">Manage hospital units and active loads.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>+ Add Department</button>
      </div>

      <div className="dashboard-grid">
        {departments.map((dept) => (
          <div key={dept.id} className="premium-card hover-lift" style={{ padding: '20px' }}>
            <h3 style={{ margin: '0 0 15px 0', color: 'var(--primary-blue)' }}>{dept.name}</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '15px' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Max Doctors</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{dept.doctorsCount || 0}</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Patient Limit</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{dept.activePatients || 0}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100 }}>
          <div className="premium-card" style={{ width: '400px', padding: '20px' }}>
            <h3 style={{ marginTop: 0 }}>Add New Department</h3>
            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label>Department Name</label>
              <input type="text" className="opd-input" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g., Neurology" />
            </div>
            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label>Max Doctors Limit</label>
              <input type="number" className="opd-input" value={formData.maxDoctors} onChange={e => setFormData({...formData, maxDoctors: e.target.value})} placeholder="5" />
            </div>
            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label>Daily Patient Limit</label>
              <input type="number" className="opd-input" value={formData.dailyPatientLimit} onChange={e => setFormData({...formData, dailyPatientLimit: e.target.value})} placeholder="100" />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
              <button className="btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleSave}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DepartmentManagement;
