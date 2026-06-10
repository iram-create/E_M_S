import React, { useState, useEffect } from "react";
import axios from "axios";
import { Trash2, Plus } from "lucide-react";

export default function DepartmentsCRUD() {
  const [depts, setDepts] = useState([]);
  const [newDept, setNewDept] = useState({ name: "", code: "", manager: "" });

  useEffect(() => {
    load();
  }, []);
  const load = () =>
    axios
      .get("http://localhost:5000/api/departments")
      .then((res) => setDepts(res.data));

  const handleCreate = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/api/departments", newDept).then(() => {
      setNewDept({ name: "", code: "", manager: "" });
      load();
    });
  };

  const handleDelete = (id) => {
    if (confirm("Delete department?"))
      axios
        .delete(`http://localhost:5000/api/departments/${id}`)
        .then(() => load());
  };

  return (
    <div className='grid grid-cols-3 gap-6'>
      <div className='col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm'>
        <h2 className='text-xl font-bold text-slate-800 mb-4'>
          Organizational Corporate Departments
        </h2>
        <table className='w-full text-left text-sm'>
          <thead className='bg-slate-50 text-slate-500 uppercase text-xs border-b'>
            <tr>
              <th className='p-4'>Dept Name</th>
              <th className='p-4'>Code</th>
              <th className='p-4'>Lead Manager</th>
              <th className='p-4 text-right'>Action</th>
            </tr>
          </thead>
          <tbody className='divide-y'>
            {depts.map((d) => (
              <tr key={d._id}>
                <td className='p-4 font-medium'>{d.name}</td>
                <td className='p-4 text-slate-500'>{d.code}</td>
                <td className='p-4 text-slate-600'>{d.manager}</td>
                <td className='p-4 text-right'>
                  <button
                    onClick={() => handleDelete(d._id)}
                    className='p-1.5 text-red-600 hover:bg-red-50 rounded'
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className='bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-fit'>
        <h3 className='font-bold text-slate-800 mb-4 flex items-center gap-2'>
          <Plus size={18} className='text-blue-600' /> New Department
        </h3>
        <form onSubmit={handleCreate} className='space-y-3 text-xs'>
          <input
            type='text'
            placeholder='Department Name'
            required
            value={newDept.name}
            onChange={(e) => setNewDept({ ...newDept, name: e.target.value })}
            className='w-full p-2.5 border rounded-lg outline-none'
          />
          <input
            type='text'
            placeholder='Dept Code (e.g. ENG, HR)'
            required
            value={newDept.code}
            onChange={(e) => setNewDept({ ...newDept, code: e.target.value })}
            className='w-full p-2.5 border rounded-lg outline-none'
          />
          <input
            type='text'
            placeholder='Manager Name'
            required
            value={newDept.manager}
            onChange={(e) =>
              setNewDept({ ...newDept, manager: e.target.value })
            }
            className='w-full p-2.5 border rounded-lg outline-none'
          />
          <button
            type='submit'
            className='w-full py-2.5 bg-blue-600 text-white font-semibold rounded-lg shadow-md'
          >
            Add Department
          </button>
        </form>
      </div>
    </div>
  );
}
