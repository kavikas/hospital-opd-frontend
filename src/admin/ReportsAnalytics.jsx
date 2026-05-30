import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const ReportsAnalytics = () => {
  // Sample data for charts
  const patientData = [
    { name: 'Mon', patients: 120 }, { name: 'Tue', patients: 150 },
    { name: 'Wed', patients: 180 }, { name: 'Thu', patients: 140 },
    { name: 'Fri', patients: 200 }, { name: 'Sat', patients: 250 },
  ];

  const revenueData = [
    { name: 'Cardio', val: 85 }, { name: 'Ortho', val: 95 },
    { name: 'Pedia', val: 60 }, { name: 'Gen Med', val: 110 },
  ];

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <h2 className="section-title">Reports & Analytics</h2>
        <p className="section-subtitle">Visual overview of patient flow and revenue.</p>
      </div>

      <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))' }}>
        
        {/* Weekly Patient Footfall Chart */}
        <div className="glass-panel hover-lift" style={{ padding: '20px', height: '350px' }}>
          <h3 style={{ marginBottom: '20px', color: 'var(--dark-blue)' }}>Weekly Patient Footfall</h3>
          <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={patientData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary-blue)" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="var(--primary-blue)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'var(--text-muted)'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: 'var(--text-muted)'}} />
              <Tooltip cursor={{stroke: 'var(--border-color)', strokeWidth: 1}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }} />
              <Area type="monotone" dataKey="patients" stroke="var(--primary-blue)" strokeWidth={3} fillOpacity={1} fill="url(#colorPv)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Department Revenue Chart */}
        <div className="glass-panel hover-lift" style={{ padding: '20px', height: '350px' }}>
          <h3 style={{ marginBottom: '20px', color: 'var(--dark-blue)' }}>Department Revenue Load</h3>
          <ResponsiveContainer width="100%" height="80%">
            <BarChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'var(--text-muted)'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: 'var(--text-muted)'}} />
              <Tooltip cursor={{fill: 'var(--primary-blue-alpha)'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }} />
              <Bar dataKey="val" fill="var(--primary-blue)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
};

export default ReportsAnalytics;
