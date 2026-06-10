import { useState, useEffect } from "react";
import AttendanceServices from "../services/attendanceServices";
import axios from "axios";
import Layout from "../layout/Layout";
const Attendance = () => {
  const { attendance, storeAttendance, editAttendance, removeAttendance } =
    AttendanceServices();

  const [employees, setEmployees] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [search, setSearch] = useState("");
  const [dateSearch, setDateSearch] = useState("");
  const [form, setForm] = useState({
    employeeId: "",
    date: "",
    slabStartTime: "09:00",
    slabEndTime: "18:00",
    checkIn: "",
    checkOut: "",
  });

  // FETCH EMPLOYEES
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/employees");
        setEmployees(res.data.data || res.data);
      } catch (err) {
        console.log("Error fetching employees:", err);
      }
    };
    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    setIsEdit(false);
    setCurrentId(null);
    setForm({
      employeeId: "",
      date: "",
      slabStartTime: "09:00",
      slabEndTime: "18:00",
      checkIn: "",
      checkOut: "",
    });
  };

  const handleEdit = (item) => {
    setIsEdit(true);
    setCurrentId(item._id);
    setForm({
      employeeId: item.employeeId?._id || "",
      date: item.date ? item.date.slice(0, 10) : "",
      slabStartTime: item.slabStartTime || "",
      slabEndTime: item.slabEndTime || "",
      checkIn: item.checkIn || "",
      checkOut: item.checkOut || "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await editAttendance(currentId, form);
      } else {
        await storeAttendance(form);
      }
      handleAdd();
      document.getElementById("closeModalBtn").click();
    } catch (err) {
      console.log("Error saving attendance:", err);
    }
  };
  const filteredAttendance = attendance?.filter((item) => {
    // NAME FILTER
    const fullName =
      `${item.employeeId?.firstName} ${item.employeeId?.lastName}`.toLowerCase();

    const matchName = fullName.includes(search.toLowerCase());

    // DATE FILTER
    const itemDate = item.date?.slice(0, 10);

    let matchDate = true;

    if (dateSearch.includes("to")) {
      // RANGE FILTER
      const [startDate, endDate] = dateSearch.split("to").map((d) => d.trim());

      matchDate = itemDate >= startDate && itemDate <= endDate;
    } else if (dateSearch) {
      // SINGLE DATE
      matchDate = itemDate === dateSearch;
    }

    return matchName && matchDate;
  });
  return (
    <Layout>
      <>
        <div className='page-content'>
          <div className='container-fluid'>
            {/* Header Action Button */}
            <div className='d-flex justify-content-end mb-3'>
              <input
                type='text'
                className='form-control'
                placeholder='Search employee...'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ width: "220px" }}
              />
              {/* START DATE */}
              <input
                type='Date'
                className='form-control'
                placeholder='YYYY-MM-DD or YYYY-MM-DD to YYYY-MM-DD'
                value={dateSearch}
                onChange={(e) => setDateSearch(e.target.value)}
                style={{ width: "300px" }}
              />
              <button
                className='btn btn-primary'
                data-bs-toggle='modal'
                data-bs-target='#attendanceModal'
                onClick={handleAdd}
              >
                Mark Attendance
              </button>
            </div>

            {/* Table Card */}
            <div className='card'>
              <div className='card-header'>
                <h4>Attendance Table</h4>
              </div>
              <div className='card-body'>
                <div className='table-responsive'>
                  <table className='table table-bordered table-hover table-striped'>
                    <thead>
                      <tr>
                        <th>Employee</th>
                        <th>Date</th>
                        <th>Check In</th>
                        <th>Check Out</th>
                        <th>Status</th>
                        <th>Hours</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredAttendance?.map((item) => (
                        <tr key={item._id}>
                          <td>
                            {item.employeeId?.firstName}{" "}
                            {item.employeeId?.lastName}
                          </td>
                          <td>{item.date}</td>
                          <td>{item.checkIn}</td>
                          <td>{item.checkOut}</td>
                          <td>
                            <span className={item.status}>{item.status}</span>
                          </td>
                          <td>{item.workingHours}</td>
                          <td>
                            <div style={{ display: "flex", gap: "8px" }}>
                              {" "}
                              <button
                                className='btn btn-warning btn-sm me-2'
                                data-bs-toggle='modal'
                                data-bs-target='#attendanceModal'
                                onClick={() => handleEdit(item)}
                              >
                                Edit
                              </button>
                              <button
                                className='btn btn-danger btn-sm'
                                onClick={() => removeAttendance(item._id)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Attendance Modal (Employee Layout Style) */}
        <div className='modal fade' id='attendanceModal' tabIndex='-1'>
          <div className='modal-dialog modal-lg'>
            <div className='modal-content'>
              <div className='modal-header'>
                <h5 className='modal-title'>
                  {isEdit ? "Update Attendance" : "Mark Attendance"}
                </h5>
                <button
                  type='button'
                  className='btn-close'
                  data-bs-dismiss='modal'
                  id='closeModalBtn'
                ></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className='modal-body'>
                  <div className='row'>
                    {/* Employee Selection */}
                    <div className='col-md-6 mb-2'>
                      <label>Select Employee *</label>
                      <select
                        className='form-select'
                        name='employeeId'
                        value={form.employeeId}
                        onChange={handleChange}
                        required
                      >
                        <option value=''>Choose...</option>
                        {employees.map((emp) => (
                          <option key={emp._id} value={emp._id}>
                            {emp.firstName} {emp.lastName}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Date Input */}
                    <div className='col-md-6 mb-2'>
                      <label>Date *</label>
                      <input
                        type='date'
                        className='form-control'
                        name='date'
                        value={form.date}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    {/* Check-In Time */}
                    <div className='col-md-6 mb-2'>
                      <label>Check In Time</label>
                      <input
                        type='time'
                        className='form-control'
                        name='checkIn'
                        value={form.checkIn}
                        onChange={handleChange}
                      />
                    </div>

                    {/* Check-Out Time */}
                    <div className='col-md-6 mb-2'>
                      <label>Check Out Time</label>
                      <input
                        type='time'
                        className='form-control'
                        name='checkOut'
                        value={form.checkOut}
                        onChange={handleChange}
                      />
                    </div>

                    {/* Slab Start Time (Optional) */}
                    <div className='col-md-6 mb-2'>
                      <label>Shift Start Time</label>
                      <input
                        type='time'
                        className='form-control'
                        name='slabStartTime'
                        value={form.slabStartTime}
                        onChange={handleChange}
                      />
                    </div>

                    {/* Slab End Time (Optional) */}
                    <div className='col-md-6 mb-2'>
                      <label>Shift End Time</label>
                      <input
                        type='time'
                        className='form-control'
                        name='slabEndTime'
                        value={form.slabEndTime}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </div>
                <div className='modal-footer'>
                  <button type='submit' className='btn btn-primary'>
                    {isEdit ? "Update" : "Save"}
                  </button>
                  <button
                    type='button'
                    className='btn btn-danger'
                    data-bs-dismiss='modal'
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        {/* ✅ CSS FIX (ONLY HERE, NO OTHER CHANGES) */}
        <style>{`

                /* TOPBAR FIX */
                #page-topbar {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 60px;
                    z-index: 1050;
                }

                /* SIDEBAR FIX */
                .sidebar {
                    position: fixed;
                    top: 60px;
                    left: 0;
                    height: calc(100vh - 60px);
                    z-index: 1040;
                }

                /* MAIN CONTENT FIX */
                .main-content {
                    margin-left: 260px;
                    margin-top: 60px;
                    transition: 0.3s;
                }

                /* COLLAPSED SIDEBAR SUPPORT */
                .sidebar.collapsed ~ .main-content {
                    margin-left: 80px;
                }

            `}</style>
      </>
    </Layout>
  );
};

export default Attendance;
