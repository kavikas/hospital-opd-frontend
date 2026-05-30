import React, { useContext } from 'react';
import { AdminContext } from './AdminContext';

const ManagePatients = () => {
  const { patients } = useContext(AdminContext);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 className="section-title">Patient Records</h2>
          <p className="section-subtitle">View and manage patient profiles.</p>
        </div>
        <input 
          type="text" 
          placeholder="Search patients..." 
          style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', width: '250px' }}
        />
      </div>

      <div className="glass-panel" style={{ padding: '20px' }}>
        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age/Gender</th>
                <th>Department</th>
                <th>Last Visit</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id}>
                  <td style={{ fontWeight: 'bold' }}>{patient.id}</td>
                  <td style={{ fontWeight: '600', color: 'var(--primary-blue)' }}>{patient.name}</td>
                  <td>{patient.age} Yrs / {patient.gender}</td>
                  <td>{patient.department}</td>
                  <td>{patient.lastVisit}</td>
                  <td><span className="status-badge completed">{patient.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManagePatients;
