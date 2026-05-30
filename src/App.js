import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";

// Patient Pages
import PatientDashboard from "./patient/PatientDashboard";
import BookOPD from "./patient/BookOPD";
import QueueStatus from "./patient/QueueStatus";
import PatientHistory from "./patient/PatientHistory";
import { PatientProvider } from "./patient/PatientContext";
import DoctorDashboard from "./doctor/DoctorDashboard";
import { DoctorProvider } from "./doctor/DoctorContext";
import AdminDashboard from "./admin/AdminDashboard";
import { AdminProvider } from "./admin/AdminContext";

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth */}
        <Route path="/" element={<Signup />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Patient Flow */}
        <Route path="/patient-dashboard" element={<PatientProvider><PatientDashboard /></PatientProvider>} />
        <Route path="/book-opd" element={<PatientProvider><BookOPD /></PatientProvider>} />
        <Route path="/queue-status" element={<PatientProvider><QueueStatus /></PatientProvider>} />
        <Route path="/history" element={<PatientProvider><PatientHistory/></PatientProvider>}/>

        <Route path="/doctor-dashboard" element={<DoctorProvider><DoctorDashboard/></DoctorProvider>}/>
        <Route path="/admin-dashboard" element={<AdminProvider><AdminDashboard /></AdminProvider>} />
      </Routes>
    </Router>
  );
}

export default App;
