import React, { createContext, useState, useEffect } from 'react';

export const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [queues, setQueues] = useState([]);
  const [analytics, setAnalytics] = useState({
    totalRevenue: "₹0",
    patientsToday: 0,
    consultationsDone: 0,
    activeDoctorsCount: 0
  });

  const fetchAnalytics = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/admin/stats");
      if (res.ok) {
        const data = await res.json();
        setAnalytics(data);
      }
    } catch (e) { console.error(e); }
  };

  const fetchDoctors = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/admin/doctors");
      if (res.ok) {
        const data = await res.json();
        setDoctors(data.map(d => ({
          id: d._id,
          name: d.name,
          department: d.department ? d.department.name : "N/A",
          departmentId: d.department ? d.department._id : null,
          experience: "10 Years",
          status: d.isActive ? "Active" : "Inactive",
          fee: "₹1000",
          patientsAssigned: d.todayCount || 0
        })));
      }
    } catch (e) { console.error(e); }
  };

  const fetchPatients = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/admin/patients");
      if (res.ok) {
        const data = await res.json();
        setPatients(data.map(p => ({
          id: p._id,
          name: p.name,
          age: p.age,
          gender: p.gender,
          department: "General",
          lastVisit: new Date(p.updatedAt).toLocaleDateString('en-GB'),
          status: "Active"
        })));
      }
    } catch (e) { console.error(e); }
  };

  const fetchAppointments = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/admin/appointments");
      if (res.ok) {
        const data = await res.json();
        setAppointments(data.map(a => ({
          id: a._id,
          token: a.tokenNumber,
          patient: a.patientName,
          doctor: a.doctor ? a.doctor.name : "N/A",
          date: new Date(a.appointmentDate).toLocaleDateString('en-GB'),
          status: a.status
        })));
      }
    } catch (e) { console.error(e); }
  };

  const fetchDepartments = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/department");
      if (res.ok) {
        const data = await res.json();
        setDepartments(data.map(d => ({
          id: d._id,
          name: d.name,
          doctorsCount: d.maxDoctors,
          activePatients: d.dailyPatientLimit
        })));
      }
    } catch (e) { console.error(e); }
  };

  useEffect(() => {
    fetchAnalytics();
    fetchDoctors();
    fetchPatients();
    fetchAppointments();
    fetchDepartments();
  }, []);

  const addDoctor = async (newDoctor) => {
    try {
      const res = await fetch("http://localhost:5000/api/admin/doctors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newDoctor)
      });
      if (res.ok) {
        fetchDoctors();
        fetchAnalytics();
        return true;
      }
    } catch (e) { console.error(e); }
    return false;
  };

  const addDepartment = async (dept) => {
    try {
      const res = await fetch("http://localhost:5000/api/department", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dept)
      });
      if (res.ok) {
        fetchDepartments();
        return true;
      }
    } catch (e) { console.error(e); }
    return false;
  };

  const removeDoctor = (doctorId) => {};
  const approveAppointment = (appointmentId) => {};
  const updateQueue = (doctorId, changeAmount) => {};

  return (
    <AdminContext.Provider value={{
      doctors, patients, appointments, departments, queues, analytics,
      addDoctor, addDepartment, removeDoctor, approveAppointment, updateQueue,
      fetchDepartments, fetchDoctors
    }}>
      {children}
    </AdminContext.Provider>
  );
};
