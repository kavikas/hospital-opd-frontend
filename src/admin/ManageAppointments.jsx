import React, { useContext } from 'react';
import { AdminContext } from './AdminContext';

const ManageAppointments = () => {
  const { appointments, approveAppointment } = useContext(AdminContext);

  const handleApprove = (id) => {
    approveAppointment(id);
  };

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <h2 className="section-title">Appointments</h2>
        <p className="section-subtitle">Manage today's bookings and approvals.</p>
      </div>

      <div className="glass-panel" style={{ padding: '20px' }}>
        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Token</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((apt) => (
                <tr key={apt.id}>
                  <td style={{ fontWeight: 'bold' }}>{apt.token}</td>
                  <td>{apt.patient}</td>
                  <td>{apt.doctor}</td>
                  <td>{apt.date}</td>
                  <td>
                    <span className={`status-badge ${
                      apt.status === 'Completed' ? 'completed' : 
                      apt.status === 'Waiting' ? 'waiting' : 'consultation'
                    }`}>
                      {apt.status}
                    </span>
                  </td>
                  <td>
                    {apt.status === 'Waiting' && (
                      <button 
                        className="btn-primary hover-lift" 
                        style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                        onClick={() => handleApprove(apt.id)}
                      >
                        Approve
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageAppointments;
