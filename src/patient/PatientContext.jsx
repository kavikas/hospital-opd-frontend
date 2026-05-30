import React, { createContext, useState, useEffect } from 'react';

export const PatientContext = createContext();

export const PatientProvider = ({ children }) => {
  const [queueData, setQueueData] = useState([]);
  const [historyData, setHistoryData] = useState([]);

  const getUser = () => {
    try {
      const userStr = localStorage.getItem("user");
      if (userStr) return JSON.parse(userStr);
    } catch (e) {
      return null;
    }
    return null;
  };

  const fetchQueue = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/patient/queue");
      const data = await res.json();
      if (res.ok && Array.isArray(data)) {
        const formatted = data.map((appt, idx) => ({
          id: appt._id,
          name: appt.patientName,
          token: appt.tokenNumber,
          slot: appt.slot || "Walk-in",
          status: appt.status === "WAITING" ? "Waiting" : (appt.status === "IN_PROGRESS" ? "In Consultation" : appt.status),
          doctor: appt.doctor ? appt.doctor.name : "Unknown",
          position: idx
        }));
        setQueueData(formatted);
      }
    } catch (error) {
      console.error("Queue fetch error", error);
    }
  };

  const fetchHistory = async () => {
    const user = getUser();
    if (!user) return;
    try {
      const res = await fetch(`http://localhost:5000/api/patient/history/${user._id}`);
      const data = await res.json();
      if (res.ok && Array.isArray(data)) {
        const formatted = data.map((appt) => ({
          id: appt._id,
          date: new Date(appt.appointmentDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
          doctor: appt.doctor ? appt.doctor.name : "Unknown",
          department: appt.department ? appt.department.name : "Unknown",
          visitType: appt.visitType || "Consultation",
          token: appt.tokenNumber,
          status: appt.status
        }));
        setHistoryData(formatted);
      }
    } catch (error) {
      console.error("History fetch error", error);
    }
  };

  useEffect(() => {
    fetchQueue();
    fetchHistory();

    // Auto-refresh live queue every 3 seconds
    const intervalId = setInterval(() => {
      fetchQueue();
    }, 3000);

    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addAppointment = async (appointmentData) => {
    const user = getUser();
    if (!user) {
      alert("Please login first");
      return false;
    }
    
    const payload = { ...appointmentData, patientId: user._id };
    
    try {
      const res = await fetch("http://localhost:5000/api/patient/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok) {
        fetchQueue();
        fetchHistory();
        return true;
      } else {
        alert("Booking failed: " + data.message);
        return false;
      }
    } catch (error) {
      console.error("Booking error", error);
      alert("Connection error");
      return false;
    }
  };

  const cancelAppointment = (id) => {
    setQueueData(queueData.filter(item => item.id !== id));
  };

  return (
    <PatientContext.Provider value={{ queueData, historyData, addAppointment, cancelAppointment, fetchQueue, fetchHistory }}>
      {children}
    </PatientContext.Provider>
  );
};
