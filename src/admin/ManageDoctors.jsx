import React, { useContext, useState } from 'react';
import { AdminContext } from './AdminContext';

const ManageDoctors = () => {
  const { doctors, removeDoctor, addDoctor, departments } = useContext(AdminContext);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', departmentId: '' });

  const toggleModal = () => {
    setShowAddModal(!showAddModal);
  };

  const handleRemove = (id) => {
    removeDoctor(id);
  };

  const handleSave = async () => {
    if(!formData.name || !formData.email || !formData.password || !formData.departmentId) {
      alert("Please fill all fields");
      return;
    }
    const success = await addDoctor(formData);
    if(success) {
      toggleModal();
      setFormData({ name: '', email: '', password: '', departmentId: '' });
    } else {
      alert("Failed to add doctor (email might be in use)");
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 className="section-title">Doctor Management</h2>
          <p className="section-subtitle">Add, edit, or remove hospital doctors.</p>
        </div>
        <button className="btn-primary" onClick={toggleModal}>+ Add Doctor</button>
      </div>

      <div className="glass-panel" style={{ padding: '20px' }}>
        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Department</th>
                <th>Experience</th>
                <th>Fee</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map((doc) => (
                <tr key={doc.id}>
                  <td style={{ fontWeight: '600', color: 'var(--primary-blue)' }}>{doc.name}</td>
                  <td>{doc.department}</td>
                  <td>{doc.experience}</td>
                  <td>{doc.fee}</td>
                  <td>
                    <span className={`status-badge ${doc.status === 'Active' ? 'completed' : 'cancelled'}`}>
                      {doc.status}
                    </span>
                  </td>
                  <td style={{ display: 'flex', gap: '10px' }}>
                    <button className="btn-outline hover-lift" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>Edit</button>
                    <button 
                      className="btn-outline hover-lift" 
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', borderColor: 'var(--status-cancelled)', color: 'var(--status-cancelled)' }}
                      onClick={() => handleRemove(doc.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showAddModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100 }}>
          <div className="premium-card" style={{ width: '400px', padding: '20px' }}>
            <h3 style={{ marginTop: 0 }}>Add New Doctor</h3>
            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label>Doctor Name (e.g., Dr. Smith)</label>
              <input type="text" className="opd-input" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Dr. John Doe" />
            </div>
            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label>Email (for login)</label>
              <input type="email" className="opd-input" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="doctor@hospital.com" />
            </div>
            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label>Password</label>
              <input type="password" className="opd-input" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} placeholder="******" />
            </div>
            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label>Department</label>
              <select className="opd-input" value={formData.departmentId} onChange={e => setFormData({...formData, departmentId: e.target.value})}>
                <option value="">Select Department</option>
                {departments.map(d => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
              <button className="btn-outline" onClick={toggleModal}>Cancel</button>
              <button className="btn-primary" onClick={handleSave}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageDoctors;
