import React from "react";
import "../styles/patient.css";
import { FaCalendarAlt, FaStethoscope, FaBriefcaseMedical, FaCheckCircle, FaTimesCircle, FaClock, FaTicketAlt } from "react-icons/fa";
import { PatientContext } from "./PatientContext";

const PatientHistory = () => {
  const { historyData } = React.useContext(PatientContext);

  const getInitials = (name) => {
    return name.replace('Dr. ', '').substring(0, 2).toUpperCase();
  };

  const getStatusBadge = (status) => {
    switch (status.toLowerCase()) {
      case 'completed': return <span className="status-badge status-completed"><FaCheckCircle/> Completed</span>;
      case 'cancelled': return <span className="status-badge status-cancelled"><FaTimesCircle/> Cancelled</span>;
      default: return <span className="status-badge status-waiting"><FaClock/> {status}</span>;
    }
  };

  return (
    <div className="history-page">
      <div className="history-container premium-card">
        <div className="history-header">
          <h2 className="section-title">Visit History</h2>
          <p className="section-subtitle">A record of all your past appointments</p>
        </div>

        <div className="table-responsive">
          <table className="modern-table">
            <thead>
              <tr>
                <th><div className="th-content"><FaCalendarAlt className="th-icon"/> Date</div></th>
                <th><div className="th-content"><FaStethoscope className="th-icon"/> Doctor & Dept</div></th>
                <th><div className="th-content"><FaBriefcaseMedical className="th-icon"/> Visit Type</div></th>
                <th><div className="th-content"><FaTicketAlt className="th-icon"/> Token</div></th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {historyData.map((item) => (
                <tr key={item.id} className="table-row-hover">
                  <td className="font-semibold">{item.date}</td>
                  <td>
                    <div className="history-doctor-cell">
                      <div className="history-avatar">
                        {getInitials(item.doctor)}
                      </div>
                      <div className="doctor-info-sm">
                        <span className="doc-name">{item.doctor}</span>
                        <span className="doc-dept">{item.department}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="visit-type-tag">{item.visitType}</span>
                  </td>
                  <td>
                    <span style={{ fontWeight: "600", color: "var(--dark-blue)" }}>{item.token}</span>
                  </td>
                  <td>
                    {getStatusBadge(item.status)}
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

export default PatientHistory;
