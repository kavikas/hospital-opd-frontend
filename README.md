# 🏥 Hospital OPD Management System (MERN Stack)

A full-stack Hospital Outpatient Department (OPD) Management System designed to streamline hospital workflows including patient registration, doctor management, appointment booking, and real-time queue tracking.

The system provides separate dashboards for **Admin, Doctor, and Patient roles**, ensuring smooth coordination and efficient hospital operations with real-time updates using **Socket.IO**.

---

## 🚀 Features

### 👨‍⚕️ Patient Module
- User registration and login
- Profile management
- Book OPD appointments
- Department and doctor selection
- Live queue/token tracking
- Appointment history
- Real-time status updates

### 🩺 Doctor Module
- Secure doctor login
- Dashboard with patient queue
- Manage consultation workflow
- Update appointment status (WAITING → IN_PROGRESS → COMPLETED)
- Add prescription details
- View completed consultations

### 🧑‍💼 Admin Module
- Admin dashboard with analytics
- Manage doctors and departments
- View all appointments and users
- Monitor hospital operations in real-time

---

## ⚙️ Tech Stack

**Frontend:**
- React.js
- Context API / Hooks
- Axios
- CSS (Custom Healthcare UI)
- Socket.IO Client

**Backend:**
- Node.js
- Express.js
- MongoDB (Mongoose)
- Socket.IO
- bcryptjs

---

## 🔄 Real-Time Features
- Live patient queue updates
- Instant appointment status changes
- Real-time doctor-patient synchronization

---

## 🗄️ Database Models
- User (Admin / Doctor / Patient)
- Doctor
- Patient
- Department
- Appointment
- Queue

---

## 🧠 System Highlights
- Role-based access control
- Load-balanced doctor assignment
- Token-based queue system
- Modular MVC backend architecture
- REST API design



## 🎯 Objective
To digitize hospital OPD operations by reducing manual workload, improving patient management, and enabling real-time hospital workflow tracking.

---

## 🚀 Future Improvements
- JWT authentication with refresh tokens
- Email/SMS notifications
- Payment integration
- Cloud deployment (Vercel + Render)
- AI-based doctor recommendation system

---

## 👨‍💻 Author
Developed as a MERN stack placement project focused on real-world hospital workflow simulation.

---

## ⭐ Show Your Support
If you like this project, consider giving it a star ⭐ on GitHub.
