import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/admin.css";

const DoctorManagement = () => {
  const navigate = useNavigate();

  return (
    <div className="admin-page">
      {/* Header */}
      <header className="admin-header">
        <h2>Doctor Management</h2>
        <nav className="admin-nav">
          <span onClick={() => navigate("/admin")}>Dashboard</span>
          <span onClick={() => navigate(-1)}>Back</span>
        </nav>
      </header>

      <div className="admin-content">
        {/* Page Heading */}
        <h2 className="section-title">Doctors List</h2>

        {/* Doctor Table */}
        <table className="admin-table">
          <thead>
            <tr>
              <th>Doctor Name</th>
              <th>Department</th>
              <th>Role</th>
              <th>Status</th>
              <th>Availability</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Dr. Kumar</td>
              <td>Cardiology</td>
              <td>Consultant</td>
              <td className="green">Active</td>
              <td>Available</td>
              <td>
                <button className="admin-btn disable">Disable</button>
              </td>
            </tr>

            <tr>
              <td>Dr. Meena</td>
              <td>ENT</td>
              <td>Duty Doctor</td>
              <td className="yellow">On Break</td>
              <td>Busy</td>
              <td>
                <button className="admin-btn enable">Enable</button>
              </td>
            </tr>

            <tr>
              <td>Dr. Arun</td>
              <td>Orthopedics</td>
              <td>Treatment</td>
              <td className="red">Inactive</td>
              <td>Not Available</td>
              <td>
                <button className="admin-btn enable">Enable</button>
              </td>
            </tr>
          </tbody>
        </table>

        {/* Add Doctor (UI only) */}
        <h2 className="section-title">Add New Doctor</h2>

        <div className="config-box">
          <input type="text" placeholder="Doctor Name" />
          <input type="text" placeholder="Department" />
          <select>
            <option>Consultant</option>
            <option>Duty Doctor</option>
            <option>Treatment</option>
          </select>
          <button className="admin-btn primary">Add Doctor</button>
        </div>
      </div>
    </div>
  );
};

export default DoctorManagement;
