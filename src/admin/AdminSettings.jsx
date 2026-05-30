import React from 'react';

const AdminSettings = () => {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 className="section-title">System Settings</h2>
          <p className="section-subtitle">Configure hospital profile and administration preferences.</p>
        </div>
        <button className="btn-primary">Save Changes</button>
      </div>

      <div className="dashboard-grid">
        <div className="glass-panel hover-lift" style={{ padding: '25px' }}>
          <h3 style={{ marginBottom: '20px', color: 'var(--dark-blue)', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
            Hospital Information
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '500' }}>Hospital Name</label>
              <input type="text" defaultValue="CityCare General Hospital" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', boxSizing: 'border-box' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '500' }}>OPD Timings</label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input type="time" defaultValue="09:00" style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }} />
                <input type="time" defaultValue="17:00" style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="glass-panel hover-lift" style={{ padding: '25px' }}>
          <h3 style={{ marginBottom: '20px', color: 'var(--dark-blue)', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
            Account Settings
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '500' }}>Admin Name</label>
              <input type="text" defaultValue="Admin Kavika" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', boxSizing: 'border-box' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '500' }}>Email Address</label>
              <input type="email" defaultValue="kavika.admin@citycare.com" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', boxSizing: 'border-box' }} />
            </div>
            <button className="btn-outline" style={{ marginTop: '10px', alignSelf: 'flex-start' }}>Change Password</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
