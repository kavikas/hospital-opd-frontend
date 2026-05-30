import React from "react";
import "../styles/admin.css";

const QueueMonitor = () => {
  // TEMP data (later comes from DB)
  const doctors = [
    {
      id: 1,
      name: "Dr. Kumar",
      department: "General",
      patients: 12,
      avgWait: "18 mins",
      load: "High",
    },
    {
      id: 2,
      name: "Dr. Priya",
      department: "Pediatrics",
      patients: 5,
      avgWait: "8 mins",
      load: "Low",
    },
    {
      id: 3,
      name: "Dr. Arun",
      department: "Orthopedic",
      patients: 9,
      avgWait: "12 mins",
      load: "Medium",
    },
  ];

  return (
    <div className="admin-queue-container">
      <h2 className="section-title">Live Queue Monitoring</h2>

      <div className="queue-table">
        <div className="queue-header">
          <span>Doctor</span>
          <span>Department</span>
          <span>Patients</span>
          <span>Avg Wait</span>
          <span>Load</span>
        </div>

        {doctors.map((doc) => (
          <div className="queue-row" key={doc.id}>
            <span>{doc.name}</span>
            <span>{doc.department}</span>
            <span>{doc.patients}</span>
            <span>{doc.avgWait}</span>
            <span className={`load ${doc.load.toLowerCase()}`}>
              {doc.load}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QueueMonitor;
