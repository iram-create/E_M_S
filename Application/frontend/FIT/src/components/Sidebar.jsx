import React, { useContext } from "react";
import {
  LayoutDashboard,
  Users,
  Calendar,
  Building2,
  LogOut,
} from "lucide-react";
import { AuthContext } from "../context/AuthContext";

export default function Sidebar({ currentView, setCurrentView }) {
  const { user, logoutUser } = useContext(AuthContext);

  const menus = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "employees", label: "Employees", icon: Users },
    { id: "attendance", label: "Attendance", icon: Calendar },
    { id: "departments", label: "Departments", icon: Building2 },
  ];

  return (
    <aside className='w-64 bg-[#0b192c] text-slate-400 p-6 flex flex-col justify-between shadow-xl min-h-screen'>
      <div>
        <div className='flex items-center gap-3 mb-10 text-white'>
          <div className='bg-blue-600 p-2 rounded-xl text-white font-bold text-xl'>
            EMS
          </div>
          <div>
            <h1 className='font-bold text-sm leading-none'>
              {user?.name || "Gor Laxmi"}
            </h1>
            <span className='text-[10px] text-blue-400 font-semibold tracking-wider uppercase'>
              {user?.role || "Admin"}
            </span>
          </div>
        </div>
        <nav className='space-y-2'>
          {menus.map((menu) => (
            <button
              key={menu.id}
              onClick={() => setCurrentView(menu.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition text-xs font-medium ${currentView === menu.id ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" : "hover:bg-slate-800 hover:text-slate-200"}`}
            >
              <menu.icon size={16} /> {menu.label}
            </button>
          ))}
        </nav>
      </div>
      <button
        onClick={logoutUser}
        className='flex items-center gap-4 px-4 py-3 rounded-xl text-xs text-red-400 font-semibold hover:bg-red-950/20 transition'
      >
        <LogOut size={16} /> Secure Logout
      </button>
    </aside>
  );
}
