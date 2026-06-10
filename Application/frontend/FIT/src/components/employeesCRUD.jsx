import React, { useState, useEffect } from "react";
import axios from "axios";
import { Edit2, Trash2, Check, X } from "lucide-react";

export default function EmployeesCRUD() {
  const [list, setList] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    load();
  }, []);
  const load = () =>
    axios
      .get("http://localhost:5000/api/employees")
      .then((res) => setList(res.data));

  const handleDelete = (id) => {
    if (confirm("Delete this employee?")) {
      axios
        .delete(`http://localhost:5000/api/employees/${id}`)
        .then(() => load());
    }
  };

  const saveEdit = () => {
    axios
      .put(`http://localhost:5000/api/employees/${editingId}`, editForm)
      .then(() => {
        setEditingId(null);
        load();
      });
  };

  return (
    <div className='bg-white rounded-2xl border border-slate-100 shadow-sm p-6'>
      <h2 className='text-xl font-bold text-slate-800 mb-4'>
        Employee Registry Workspace
      </h2>
      <table className='w-full text-left text-sm border-collapse'>
        <thead>
          <tr className='bg-slate-50 text-slate-500 uppercase text-xs font-semibold border-b'>
            <th className='p-4'>Name</th>
            <th className='p-4'>Email</th>
            <th className='p-4'>Position</th>
            <th className='p-4'>Status</th>
            <th className='p-4 text-right'>Actions</th>
          </tr>
        </thead>
        <tbody className='divide-y'>
          {list.map((emp) => (
            <tr key={emp._id} className='hover:bg-slate-50/50'>
              <td className='p-4 font-medium'>
                {editingId === emp._id ? (
                  <input
                    className='border p-1 rounded'
                    value={editForm.fullName}
                    onChange={(e) =>
                      setEditForm({ ...editForm, fullName: e.target.value })
                    }
                  />
                ) : (
                  emp.fullName
                )}
              </td>
              <td className='p-4 text-slate-600'>
                {editingId === emp._id ? (
                  <input
                    className='border p-1 rounded'
                    value={editForm.email}
                    onChange={(e) =>
                      setEditForm({ ...editForm, email: e.target.value })
                    }
                  />
                ) : (
                  emp.email
                )}
              </td>
              <td className='p-4 text-slate-600'>
                {editingId === emp._id ? (
                  <input
                    className='border p-1 rounded'
                    value={editForm.position}
                    onChange={(e) =>
                      setEditForm({ ...editForm, position: e.target.value })
                    }
                  />
                ) : (
                  emp.position
                )}
              </td>
              <td className='p-4'>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold ${emp.status === "Present" ? "bg-green-50 text-green-600" : "bg-amber-50 text-amber-600"}`}
                >
                  {emp.status}
                </span>
              </td>
              <td className='p-4 text-right space-x-2'>
                {editingId === emp._id ? (
                  <>
                    <button
                      onClick={saveEdit}
                      className='p-1 bg-green-50 text-green-600 rounded'
                    >
                      <Check size={16} />
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className='p-1 bg-slate-50 text-slate-600 rounded'
                    >
                      <X size={16} />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setEditingId(emp._id);
                        setEditForm(emp);
                      }}
                      className='p-1.5 text-blue-600 hover:bg-blue-50 rounded'
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(emp._id)}
                      className='p-1.5 text-red-600 hover:bg-red-50 rounded'
                    >
                      <Trash2 size={16} />
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
