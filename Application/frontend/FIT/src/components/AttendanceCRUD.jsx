import React, { useState, useEffect } from "react";
import axios from "axios";

export default function AttendanceCRUD() {
  const [employees, setEmployees] = useState([]);
  const [logs, setLogs] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/employees")
      .then((res) => setEmployees(res.data));
    axios
      .get("http://localhost:5000/api/attendance")
      .then((res) => setLogs(res.data));
  }, [date]);

  const markStatus = (employeeId, status) => {
    axios
      .post("http://localhost:5000/api/attendance", {
        employeeId,
        date,
        status,
      })
      .then(() =>
        axios
          .get("http://localhost:5000/api/attendance")
          .then((res) => setLogs(res.data)),
      );
  };

  return (
    <div className='bg-white rounded-2xl border border-slate-100 shadow-sm p-6'>
      <div className='flex justify-between items-center mb-6'>
        <h2 className='text-xl font-bold text-slate-800'>
          Attendance Logger Ledger
        </h2>
        <input
          type='date'
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className='border p-2 rounded-xl outline-none text-sm shadow-sm'
        />
      </div>
      <table className='w-full text-left text-sm border-collapse'>
        <thead>
          <tr className='bg-slate-50 text-slate-500 uppercase text-xs font-semibold border-b'>
            <th className='p-4'>Employee</th>
            <th className='p-4'>Department</th>
            <th className='p-4'>Current Status</th>
            <th className='p-4 text-center'>Quick Action Toggle</th>
          </tr>
        </thead>
        <tbody className='divide-y'>
          {employees.map((emp) => {
            const currentLog = logs.find(
              (l) =>
                l.employeeId?._id === emp._id &&
                new Date(l.date).toISOString().split("T")[0] === date,
            );
            return (
              <tr key={emp._id} className='hover:bg-slate-50/50'>
                <td className='p-4 font-medium'>{emp.fullName}</td>
                <td className='p-4 text-slate-500'>
                  {emp.department?.name || "General"}
                </td>
                <td className='p-4'>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${currentLog?.status === "Present" ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}
                  >
                    {currentLog?.status || "Not Marked"}
                  </span>
                </td>
                <td className='p-4 text-center space-x-2'>
                  <button
                    onClick={() => markStatus(emp._id, "Present")}
                    className='px-3 py-1 bg-green-600 text-white rounded text-xs font-semibold hover:bg-green-700'
                  >
                    Present
                  </button>
                  <button
                    onClick={() => markStatus(emp._id, "On Leave")}
                    className='px-3 py-1 bg-amber-500 text-white rounded text-xs font-semibold hover:bg-amber-600'
                  >
                    Leave
                  </button>
                  <button
                    onClick={() => markStatus(emp._id, "Absent")}
                    className='px-3 py-1 bg-red-600 text-white rounded text-xs font-semibold hover:bg-red-700'
                  >
                    Absent
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
