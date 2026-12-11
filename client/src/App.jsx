import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import About from "./components/About";
import Gallery from "./components/Gallery";
import News from "./components/News";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";
import Attendance from "./components/Attendance";
import AttendanceRecords from "./components/AttendanceRecords";
import Fees from "./components/Fees";
import BalanceSheet from "./components/BalanceSheet";
import Results from "./components/Results";
import Teachers from "./components/Teachers";
import TeacherLogin from "./components/TeacherLogin";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [teacher, setTeacher] = useState(null);

  const handleTeacherLogin = (teacherData) => {
    setTeacher(teacherData);
  };

  const isTeacherPortal =
    window.location.pathname === "/teacher";

  // Teacher portal
  if (isTeacherPortal) {
    // Teacher login ke baad sirf attendance
  if (teacher) {
  return (
    <div>
      <Attendance
        teacher={teacher}
        onLogout={() => setTeacher(null)}
      />
    </div>
  );
}

    // Login se pehle sirf Teacher Login
    return (
      <div className="teacher-portal-page">
        <TeacherLogin onLogin={handleTeacherLogin} />
      </div>
    );
  }

  // Normal school website
  return (
    <div>
      <Navbar />

      <Hero />
      <Features />
      <About />
      <Gallery />
      <News />

      <Login />

      <Dashboard />
      <AddStudent />
      <StudentList />
      <Attendance />
      <AttendanceRecords />
      <Fees />
      <BalanceSheet />
      <Results />
      <Teachers />

      <Contact />
      <Footer />
    </div>
  );
}

export default App;