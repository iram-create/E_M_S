// frontend/src/App.jsx

import React, { useState, useContext } from "react";
import axios from "axios";
import { AuthContext, AuthProvider } from "./context/AuthContext";
import Sidebar from "./components/Sidebar";
import Login from "./components/Login";
import DashboardView from "./components/DashboardView";
import EmployeesCRUD from "./components/EmployeesCRUD";
import AttendanceCRUD from "./components/AttendanceCRUD";
import DepartmentsCRUD from "./components/DepartmentsCRUD";

function MainAppContent() {
  const { token } = useContext(AuthContext);
  const [currentView, setCurrentView] = useState("dashboard");

  // Secure Token Injector (Yeh safe tariqa hai)
  if (token) {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete axios.defaults.headers.common["Authorization"];
  }

  // Guard Clause
  if (!token) {
    return <Login />;
  }

  return (
    <div className='flex min-h-screen bg-[#f8fafc]'>
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <main className='flex-1 p-8 overflow-y-auto max-h-screen'>
        {currentView === "dashboard" && <DashboardView />}
        {currentView === "employees" && <EmployeesCRUD />}
        {currentView === "attendance" && <AttendanceCRUD />}
        {currentView === "departments" && <DepartmentsCRUD />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainAppContent />
    </AuthProvider>
  );
}
