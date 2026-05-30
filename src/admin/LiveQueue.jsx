import React, { useContext } from 'react';
import { AdminContext } from './AdminContext';

const LiveQueue = () => {
  const { queues, updateQueue } = useContext(AdminContext);

  const handleAddPatient = (doctorId) => {
    updateQueue(doctorId, 1);
  };

  const handleRemovePatient = (doctorId) => {
    updateQueue(doctorId, -1);
  };

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <h2 className="section-title">Live Queue Management</h2>
        <p className="section-subtitle">Monitor and rebalance real-time OPD traffic.</p>
      </div>

      <div className="dashboard-grid">
        {queues.map((queue) => (
          <div key={queue.doctorId} className="premium-card" style={{ padding: '20px', borderTop: `4px solid ${queue.status === 'High' ? 'var(--status-cancelled)' : 'var(--status-completed)'}` }}>
            <h3 style={{ margin: '0 0 15px 0', color: 'var(--primary-blue)' }}>{queue.doctorName}</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Current Token</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>{queue.currentToken}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Waiting</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: queue.status === 'High' ? 'var(--status-cancelled)' : 'var(--text-main)' }}>
                  {queue.waiting}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="btn-outline hover-lift" style={{ flex: 1 }} onClick={() => handleRemovePatient(queue.doctorId)}>-1 Patient</button>
              <button className="btn-primary hover-lift" style={{ flex: 1 }} onClick={() => handleAddPatient(queue.doctorId)}>+1 Patient</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveQueue;
