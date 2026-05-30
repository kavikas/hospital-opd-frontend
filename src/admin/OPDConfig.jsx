import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/admin.css";

const OPDConfig = () => {
  const navigate = useNavigate();

  const [opdTime, setOpdTime] = useState({
    start: "09:00",
    end: "16:00",
  });

  const [dailyLimit, setDailyLimit] = useState(120);

  const [visitTypes, setVisitTypes] = useState({
    consultation: true,
    treatment: true,
    tablet: true,
  });

  return (
    <div className="admin-page">
      {/* Header */}
      <header className="admin-header">
        <h2>OPD Configuration</h2>
        <nav className="admin-nav">
          <span onClick={() => navigate("/admin")}>Dashboard</span>
          <span onClick={() => navigate(-1)}>Back</span>
        </nav>
      </header>

      <div className="admin-content">
        {/* OPD Time */}
        <h2 className="section-title">OPD Timings</h2>
        <div className="config-box">
          <label>Opening Time</label>
          <input
            type="time"
            value={opdTime.start}
            onChange={(e) =>
              setOpdTime({ ...opdTime, start: e.target.value })
            }
          />

          <label>Closing Time</label>
          <input
            type="time"
            value={opdTime.end}
            onChange={(e) =>
              setOpdTime({ ...opdTime, end: e.target.value })
            }
          />
        </div>

        {/* Daily Limit */}
        <h2 className="section-title">Daily Patient Limit</h2>
        <div className="config-box">
          <input
            type="number"
            value={dailyLimit}
            onChange={(e) => setDailyLimit(e.target.value)}
          />
        </div>

        {/* Visit Types */}
        <h2 className="section-title">Allowed Visit Types</h2>
        <div className="config-box checkbox-box">
          <label>
            <input
              type="checkbox"
              checked={visitTypes.consultation}
              onChange={() =>
                setVisitTypes({
                  ...visitTypes,
                  consultation: !visitTypes.consultation,
                })
              }
            />
            Doctor Consultation
          </label>

          <label>
            <input
              type="checkbox"
              checked={visitTypes.treatment}
              onChange={() =>
                setVisitTypes({
                  ...visitTypes,
                  treatment: !visitTypes.treatment,
                })
              }
            />
            Treatment / Procedure
          </label>

          <label>
            <input
              type="checkbox"
              checked={visitTypes.tablet}
              onChange={() =>
                setVisitTypes({
                  ...visitTypes,
                  tablet: !visitTypes.tablet,
                })
              }
            />
            Tablet / Medicine
          </label>

          <button className="admin-btn primary">Save Configuration</button>
        </div>
      </div>
    </div>
  );
};

export default OPDConfig;
