import React, { createContext, useState, useEffect } from 'react';

export const DoctorContext = createContext();

export const DoctorProvider = ({ children }) => {
  const [profile, setProfile] = useState({});
  const [queue, setQueue] = useState([]);
  const [completed, setCompleted] = useState([]);
  const [slots, setSlots] = useState([]);

  const getUser = () => {
    try {
      const userStr = localStorage.getItem("user");
      if (userStr) return JSON.parse(userStr);
    } catch (e) {
      return null;
    }
    return null;
  };

  const fetchProfile = async () => {
    const user = getUser();
    if (!user) return;
    try {
      const res = await fetch(`http://localhost:5000/api/doctor/${user._id}/profile`);
      const data = await res.json();
      if (res.ok && !data.message) {
        setProfile({
          name: data.name,
          specialization: data.department ? data.department.name : "General",
          qualification: "MBBS, MD", 
          experience: "10+ Years",
          email: user.email,
          phone: "N/A",
          timings: "09:00 AM - 05:00 PM"
        });
      }
    } catch (error) {
      console.error("Profile fetch error", error);
    }
  };

  const fetchQueue = async () => {
    const user = getUser();
    if (!user) return;
    try {
      const res = await fetch(`http://localhost:5000/api/doctor/${user._id}/queue`);
      const data = await res.json();
      if (res.ok && Array.isArray(data)) {
        const formatted = data.map((appt) => ({
          id: appt._id,
          token: appt.tokenNumber,
          name: appt.patientName,
          age: appt.age,
          gender: appt.gender,
          visitType: appt.visitType || "Consultation",
          slot: appt.slot || "Walk-in",
          status: appt.status === "WAITING" ? "Waiting" : "In Progress",
          symptoms: appt.symptoms,
          phone: appt.patientPhone
        }));
        setQueue(formatted);
      }
    } catch (error) {
      console.error("Queue fetch error", error);
    }
  };

  const fetchCompleted = async () => {
    const user = getUser();
    if (!user) return;
    try {
      const res = await fetch(`http://localhost:5000/api/doctor/${user._id}/completed`);
      const data = await res.json();
      if (res.ok && Array.isArray(data)) {
        const formatted = data.map((appt) => ({
          id: appt._id,
          token: appt.tokenNumber,
          name: appt.patientName,
          doctor: profile.name || "Doctor",
          date: new Date(appt.appointmentDate).toLocaleDateString('en-GB'),
          prescription: !!appt.prescriptionData,
          prescriptionData: appt.prescriptionData,
          time: new Date(appt.updatedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
        }));
        setCompleted(formatted);
      }
    } catch (error) {
      console.error("Completed fetch error", error);
    }
  };

  useEffect(() => {
    fetchProfile();
    fetchQueue();
    fetchCompleted();

    // Auto-refresh live queue every 3 seconds
    const intervalId = setInterval(() => {
      fetchQueue();
    }, 3000);

    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startConsultation = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/doctor/appointment/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "IN_PROGRESS" })
      });
      if (res.ok) fetchQueue();
    } catch (error) {
      console.error("Error starting consultation", error);
    }
  };

  const completeAppointment = async (id, prescriptionData) => {
    try {
      const res = await fetch(`http://localhost:5000/api/doctor/appointment/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "COMPLETED", prescriptionData })
      });
      if (res.ok) {
        fetchQueue();
        fetchCompleted();
      }
    } catch (error) {
      console.error("Error completing appointment", error);
    }
  };

  const cancelAppointment = (id) => {
    setQueue(queue.filter(item => item.id !== id));
  };

  const addSlot = (time) => {
    setSlots([...slots, { id: Date.now(), time, booked: false }].sort((a,b) => a.time.localeCompare(b.time)));
  };
  
  const removeSlot = (id) => {
    setSlots(slots.filter(s => s.id !== id));
  };
  
  const updateProfile = (newProfile) => {};

  return (
    <DoctorContext.Provider value={{
      profile, queue, completed, slots,
      startConsultation, completeAppointment, cancelAppointment, addSlot, removeSlot, updateProfile,
      fetchQueue, fetchCompleted
    }}>
      {children}
    </DoctorContext.Provider>
  );
};
