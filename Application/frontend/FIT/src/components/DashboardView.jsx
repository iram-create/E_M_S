import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Search, Bell, PlusCircle, ShieldAlert, UserPlus } from "lucide-react";
import { AuthContext } from "../context/AuthContext"; // Auth State mangwane ke liye

export default function DashboardView() {
  const { user } = useContext(AuthContext); // Current login user ki details (Role)
  const [data, setData] = useState({
    metrics: {},
    recentEmployees: [],
    chartData: [],
  });
  const [depts, setDepts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Right side form panel toggle: 'employee' ya 'user'
  const [activeFormTab, setActiveFormTab] = useState("employee");

  // Form 1: Employee Form State
  const [employeeForm, setEmployeeForm] = useState({
    fullName: "",
    email: "",
    position: "",
    department: "",
    phoneNumber: "",
    dateOfJoining: "",
  });

  // Form 2: System User Account (Auth) Form State
  const [userAuthForm, setUserAuthForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "Manager", // Default role Manager hoga
  });

  useEffect(() => {
    fetchDashboard();
    axios
      .get("http://localhost:5000/api/departments")
      .then((res) => setDepts(res.data))
      .catch((err) => console.log("Error fetching departments"));
  }, []);

  const fetchDashboard = () => {
    axios
      .get("http://localhost:5000/api/dashboard")
      .then((res) => setData(res.data))
      .catch((err) => console.log("Error fetching dashboard"));
  };

  // Employee Save Matrix
  const handleEmployeeSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:5000/api/employees", employeeForm)
      .then(() => {
        alert("Employee Saved Successfully!");
        setEmployeeForm({
          fullName: "",
          email: "",
          position: "",
          department: "",
          phoneNumber: "",
          dateOfJoining: "",
        });
        fetchDashboard();
      })
      .catch((err) =>
        alert(err.response?.data?.error || "Error saving employee"),
      );
  };

  // System User Login Creation Matrix (Only for Admin Access)
  const handleUserRegisterSubmit = (e) => {
    e.preventDefault();
    if (user?.role !== "Admin") {
      alert("Unauthorized! Sirf Admin hi naye users bana sakta hai.");
      return;
    }

    axios
      .post("http://localhost:5000/api/auth/register", userAuthForm)
      .then(() => {
        alert(
          `Account created successfully for ${userAuthForm.name} as ${userAuthForm.role}!`,
        );
        setUserAuthForm({
          name: "",
          email: "",
          password: "",
          role: "Manager",
        });
      })
      .catch((err) =>
        alert(err.response?.data?.error || "Error registering system user"),
      );
  };

  return (
    <div>
      {/* Top Navbar */}
      <header className='flex justify-between items-center mb-8'>
        <div>
          <h1 className='text-2xl font-bold text-slate-900'>Dashboard 👋</h1>
          <p className='text-sm text-slate-500'>
            Welcome back,{" "}
            <span className='text-blue-600 font-semibold'>
              {user?.name || "User"}
            </span>
          </p>
        </div>
        <div className='flex items-center gap-6'>
          <div className='relative'>
            <Search
              className='absolute left-3 top-2.5 text-slate-400'
              size={18}
            />
            <input
              type='text'
              placeholder='Search by name or position...'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className='pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl outline-none w-64 shadow-sm text-sm text-slate-700 focus:border-blue-500'
            />
          </div>
          <div className='relative bg-white p-2.5 rounded-xl border border-slate-200 shadow-sm'>
            <Bell size={20} className='text-slate-600' />
            <span className='absolute top-1 right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center'>
              3
            </span>
          </div>
          <div className='flex items-center gap-2'>
            <div className='text-right'>
              <p className='text-xs font-bold text-slate-800 leading-none'>
                {user?.name}
              </p>
              <span className='text-[9px] text-blue-500 font-bold uppercase tracking-wider'>
                {user?.role}
              </span>
            </div>
            <img
              src='https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
              alt=''
              className='w-10 h-10 rounded-full border border-slate-200 shadow-sm'
            />
          </div>
        </div>
      </header>

      {/* Metrics Counters Grid */}
      <section className='grid grid-cols-4 gap-6 mb-8'>
        {[
          {
            label: "Total Employees",
            val: data.metrics?.totalEmployees || 0,
            style: "bg-blue-50 text-blue-600",
            sub: "Active members",
          },
          {
            label: "Present Today",
            val: data.metrics?.presentToday || 0,
            style: "bg-green-50 text-green-600",
            sub: "Live checklist",
          },
          {
            label: "Departments",
            val: data.metrics?.totalDepartments || 0,
            style: "bg-purple-50 text-purple-600",
            sub: "Work categories",
          },
          {
            label: "Total Leaves",
            val: data.metrics?.totalLeaves || 0,
            style: "bg-orange-50 text-orange-600",
            sub: "Approved slots",
          },
        ].map((card, i) => (
          <div
            key={i}
            className='bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4'
          >
            <div
              className={`text-2xl font-bold px-4 py-3 rounded-xl ${card.style}`}
            >
              {card.val}
            </div>
            <div>
              <p className='text-sm text-slate-500 font-medium'>{card.label}</p>
              <p className='text-xs text-slate-400 mt-0.5'>{card.sub}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Main Structural Grid */}
      <div className='grid grid-cols-3 gap-6'>
        {/* Left Section: Chart & Recent Employees Table */}
        <div className='col-span-2 space-y-6'>
          <div className='bg-white p-6 rounded-2xl border border-slate-100 shadow-sm'>
            <h3 className='font-bold text-slate-800 mb-6'>
              Employee Growth Overview
            </h3>
            <div className='h-64'>
              <ResponsiveContainer width='100%' height='100%'>
                <AreaChart data={data.chartData}>
                  <XAxis
                    dataKey='name'
                    stroke='#94a3b8'
                    fontSize={12}
                    tickLine={false}
                  />
                  <YAxis stroke='#94a3b8' fontSize={12} tickLine={false} />
                  <Tooltip />
                  <Area
                    type='monotone'
                    dataKey='Employees'
                    stroke='#2563eb'
                    fillOpacity={0.1}
                    fill='#3b82f6'
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Table List Card */}
          <div className='bg-white p-6 rounded-2xl border border-slate-100 shadow-sm'>
            <h3 className='font-bold text-slate-800 mb-4'>
              Recent Personnel Activity
            </h3>
            <div className='divide-y divide-slate-100'>
              {data.recentEmployees &&
                data.recentEmployees
                  .filter(
                    (emp) =>
                      emp.fullName
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()) ||
                      emp.position
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()),
                  )
                  .map((emp) => (
                    <div
                      key={emp._id}
                      className='flex items-center justify-between py-3'
                    >
                      <div className='flex items-center gap-3'>
                        <img
                          src={emp.avatar || "https://via.placeholder.com/150"}
                          alt=''
                          className='w-9 h-9 rounded-full object-cover'
                        />
                        <div>
                          <h4 className='text-sm font-semibold text-slate-800'>
                            {emp.fullName}
                          </h4>
                          <p className='text-xs text-slate-400'>
                            {emp.position}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-medium ${emp.status === "Present" ? "bg-green-50 text-green-600" : "bg-amber-50 text-amber-600"}`}
                      >
                        {emp.status}
                      </span>
                    </div>
                  ))}
            </div>
          </div>
        </div>

        {/* Right Section: Tabbed Double Action Form Panel */}
        <div className='bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-fit'>
          {/* Tabs Controller */}
          <div className='flex border-b border-slate-100 mb-4 text-xs font-semibold'>
            <button
              onClick={() => setActiveFormTab("employee")}
              className={`flex-1 pb-2.5 text-center transition border-b-2 ${activeFormTab === "employee" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-400"}`}
            >
              + Employee
            </button>
            <button
              onClick={() => setActiveFormTab("user")}
              className={`flex-1 pb-2.5 text-center transition border-b-2 ${activeFormTab === "user" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-400"}`}
            >
              + Register User
            </button>
          </div>

          {/* Form 1 Trigger: Add Employee */}
          {activeFormTab === "employee" && (
            <form onSubmit={handleEmployeeSubmit} className='space-y-3 text-xs'>
              <h4 className='font-bold text-slate-700 flex items-center gap-2 mb-2'>
                <PlusCircle size={16} className='text-blue-600' /> Add Staff
                Record
              </h4>
              <input
                type='text'
                placeholder='Full Name'
                required
                value={employeeForm.fullName}
                onChange={(e) =>
                  setEmployeeForm({ ...employeeForm, fullName: e.target.value })
                }
                className='w-full p-2.5 border rounded-lg outline-none focus:border-blue-500'
              />
              <input
                type='email'
                placeholder='Email Address'
                required
                value={employeeForm.email}
                onChange={(e) =>
                  setEmployeeForm({ ...employeeForm, email: e.target.value })
                }
                className='w-full p-2.5 border rounded-lg outline-none focus:border-blue-500'
              />
              <input
                type='text'
                placeholder='Position / Role'
                required
                value={employeeForm.position}
                onChange={(e) =>
                  setEmployeeForm({ ...employeeForm, position: e.target.value })
                }
                className='w-full p-2.5 border rounded-lg outline-none focus:border-blue-500'
              />
              <select
                required
                value={employeeForm.department}
                onChange={(e) =>
                  setEmployeeForm({
                    ...employeeForm,
                    department: e.target.value,
                  })
                }
                className='w-full p-2.5 border bg-white rounded-lg outline-none focus:border-blue-500'
              >
                <option value=''>Select Department</option>
                {depts.map((d) => (
                  <option key={d._id} value={d._id}>
                    {d.name}
                  </option>
                ))}
              </select>
              <input
                type='date'
                required
                value={employeeForm.dateOfJoining}
                onChange={(e) =>
                  setEmployeeForm({
                    ...employeeForm,
                    dateOfJoining: e.target.value,
                  })
                }
                className='w-full p-2.5 border rounded-lg outline-none'
              />
              <input
                type='text'
                placeholder='Phone Number'
                required
                value={employeeForm.phoneNumber}
                onChange={(e) =>
                  setEmployeeForm({
                    ...employeeForm,
                    phoneNumber: e.target.value,
                  })
                }
                className='w-full p-2.5 border rounded-lg outline-none'
              />
              <button
                type='submit'
                className='w-full py-2.5 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 transition'
              >
                Save Employee
              </button>
            </form>
          )}

          {/* Form 2 Trigger: Register User Account (Role Guard Applied) */}
          {activeFormTab === "user" &&
            (user?.role === "Admin" ? (
              <form
                onSubmit={handleUserRegisterSubmit}
                className='space-y-3 text-xs'
              >
                <h4 className='font-bold text-slate-700 flex items-center gap-2 mb-2'>
                  <UserPlus size={16} className='text-emerald-600' /> Create
                  Login Credentials
                </h4>
                <input
                  type='text'
                  placeholder='User Name (e.g., Ali Khan)'
                  required
                  value={userAuthForm.name}
                  onChange={(e) =>
                    setUserAuthForm({ ...userAuthForm, name: e.target.value })
                  }
                  className='w-full p-2.5 border rounded-lg outline-none focus:border-emerald-500'
                />
                <input
                  type='email'
                  placeholder='Login Email Address'
                  required
                  value={userAuthForm.email}
                  onChange={(e) =>
                    setUserAuthForm({ ...userAuthForm, email: e.target.value })
                  }
                  className='w-full p-2.5 border rounded-lg outline-none focus:border-emerald-500'
                />
                <input
                  type='password'
                  placeholder='Create Strong Password'
                  required
                  value={userAuthForm.password}
                  onChange={(e) =>
                    setUserAuthForm({
                      ...userAuthForm,
                      password: e.target.value,
                    })
                  }
                  className='w-full p-2.5 border rounded-lg outline-none focus:border-emerald-500'
                />

                <div>
                  <label className='block text-[10px] text-slate-400 font-bold mb-1 uppercase'>
                    Assign Access Level / Role
                  </label>
                  <select
                    value={userAuthForm.role}
                    onChange={(e) =>
                      setUserAuthForm({ ...userAuthForm, role: e.target.value })
                    }
                    className='w-full p-2.5 border bg-white rounded-lg outline-none focus:border-emerald-500'
                  >
                    <option value='Manager'>Manager (Restricted Access)</option>
                    <option value='Admin'>Admin (Full System Access)</option>
                  </select>
                </div>

                <button
                  type='submit'
                  className='w-full py-2.5 bg-emerald-600 text-white font-bold rounded-lg shadow-md hover:bg-emerald-700 transition'
                >
                  Create Account
                </button>
              </form>
            ) : (
              /* Security Fallback Warning for non-admins */
              <div className='p-4 bg-red-50 border border-red-100 rounded-xl text-center space-y-2'>
                <ShieldAlert size={32} className='text-red-500 mx-auto' />
                <h5 className='font-bold text-red-800'>Access Restricted</h5>
                <p className='text-[11px] text-red-600 leading-normal'>
                  Apka account access level 'Manager' hai. Naye users ko
                  register karne ka ikhtiyar sirf 'Admin' ke paas hota hai.
                </p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
