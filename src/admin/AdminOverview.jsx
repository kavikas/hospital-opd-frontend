import React, { useContext } from 'react';
import { AdminContext } from './AdminContext';

const AdminOverview = () => {
  const { analytics, departments } = useContext(AdminContext);

  const overviewCards = [
    { title: "Total Doctors", value: analytics.activeDoctorsCount, color: "var(--primary-blue)" },
    { title: "Total Patients", value: analytics.patientsToday, color: "var(--status-waiting)" },
    { title: "Completed Consults", value: analytics.consultationsDone, color: "var(--status-completed)" },
    { title: "Revenue Overview", value: analytics.totalRevenue, color: "var(--status-consultation)" },
  ];

  return (
    <div>
      <h2 className="section-title">Dashboard Overview</h2>
      <p className="section-subtitle">Real-time hospital operations summary.</p>

      <div className="dashboard-grid" style={{ marginTop: '20px' }}>
        {overviewCards.map((card, index) => (
          <div key={index} className="premium-card stat-card hover-lift">
            <div className="stat-icon-wrapper" style={{ background: `${card.color}20`, color: card.color }}>
              <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: card.color }} />
            </div>
            <div className="stat-info">
              <h3>{card.title}</h3>
              <div className="stat-value">{card.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-panel" style={{ padding: '20px', marginTop: '30px' }}>
        <h3 style={{ color: 'var(--dark-blue)', marginBottom: '15px' }}>Department Activity</h3>
        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Active Doctors</th>
                <th>Patients Waiting</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((dept) => (
                <tr key={dept.id}>
                  <td style={{ fontWeight: '600' }}>{dept.name}</td>
                  <td>{dept.doctorsCount}</td>
                  <td><span className="status-badge waiting">{dept.activePatients}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;
