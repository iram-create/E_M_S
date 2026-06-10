import { useState, useEffect } from "react";
import EmployeeServices from "../services/employeeServices";
import axios from "axios";
import Layout from "../layout/Layout";
const Employee = () => {
  const { employee, storeemployee, updateemployee, removeemployee } =
    EmployeeServices();

  const [isEdit, setIsEdit] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [designations, setDesignations] = useState([]);
  const [search, setSearch] = useState("");
  // ✅ 1. 'image' ko 'profileImage' kar diya backend route se match karne ke liye
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    CNIC: "",
    address: "",
    designation: "",
    salary: "",
    hireDate: "",
    profileImage: null,
    city: "",
    state: "",
    country: "Pakistan",
    emergencyContactName: "",
    emergencyContactPhone: "",
  });

  useEffect(() => {
    const fetchDesignations = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/designations");
        setDesignations(res.data.data || res.data);
      } catch (err) {
        console.log("Error fetching designations:", err);
      }
    };
    fetchDesignations();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "profileImage") {
      setForm((prev) => ({ ...prev, profileImage: files[0] }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value || "" }));
    }
  };

  const handleAdd = () => {
    setIsEdit(false);
    setCurrentId(null);
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      CNIC: "",
      address: "",
      designation: "",
      salary: "",
      hireDate: "",
      profileImage: null,
      city: "",
      state: "",
      country: "Pakistan",
      emergencyContactName: "",
      emergencyContactPhone: "",
    });
  };

  const handleEdit = (item) => {
    setIsEdit(true);
    setCurrentId(item._id);
    setForm({
      ...item,
      designation: item.designation?._id || item.designation || "",
      hireDate: item.hireDate ? item.hireDate.slice(0, 10) : "",
      profileImage: null,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();

      Object.keys(form).forEach((key) => {
        // ✅ 2. Multer ko 'profileImage' field hi chahiye
        if (key === "profileImage") {
          if (form[key]) {
            data.append("profileImage", form[key]);
          }
        } else if (form[key] !== null && form[key] !== undefined) {
          data.append(key, form[key]);
        }
      });

      if (isEdit) {
        await updateemployee(currentId, data);
      } else {
        await storeemployee(data);
      }

      handleAdd();
      document.getElementById("closeModalBtn").click();
    } catch (err) {
      console.log("Backend Error Details:", err.response?.data || err.message);
    }
  };
  const filteredEmployees = employee?.filter((item) =>
    `${item.firstName} ${item.lastName}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  return (
    <Layout>
      {" "}
      <>
        <div className='page-content'>
          <div className='w-100'>
            {/* Button ko right align karne ke liye div wrap karein */}
            <div className='d-flex justify-content-end mb-3'>
              <input
                type='text'
                className='form-control'
                placeholder='Search employee...'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ marginRight: "10px", width: "250px" }}
              />{" "}
              <button
                className='btn btn-primary'
                data-bs-toggle='modal'
                data-bs-target='#employeeModal'
                onClick={handleAdd}
              >
                Add Employee
              </button>
            </div>

            <div className='card  shadow-sm'>
              <div className='card-header'>
                <h4>Employee Table</h4>
              </div>
              <div className='card-body'>
                <div className='table-responsive  w-100'>
                  <table className='table table-bordered table-hover table-striped'>
                    <thead>
                      <tr>
                        <th>Photo</th>
                        <th>Name</th>
                        {/* <th>Email</th> */}
                        <th>Phone</th>
                        <th>Designation</th>
                        <th>CNIC</th>

                        <th>Salary</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredEmployees?.map((item) => (
                        <tr key={item._id}>
                          <td>
                            {/* ✅ 3. Backend schema field 'profileImageUrl' se image dikhayein */}
                            {item.profileImageUrl ? (
                              <img
                                src={`http://localhost:5000/${item.profileImageUrl}`}
                                width='40'
                                height='40'
                                style={{
                                  borderRadius: "50%",
                                  objectFit: "cover",
                                }}
                                alt='emp'
                              />
                            ) : (
                              <div
                                style={{
                                  width: 40,
                                  height: 40,
                                  borderRadius: "50%",
                                  background: "#eee",
                                }}
                              ></div>
                            )}
                          </td>
                          <td>
                            {item.firstName} {item.lastName}
                          </td>
                          {/* <td>{item.email}</td> */}
                          <td>{item.phone}</td>
                          <td>
                            {item.designation?.name || item.designation?.title}
                          </td>
                          <td>{item.CNIC}</td>

                          <td>{item.salary}</td>
                          <td>
                            <div style={{ display: "flex", gap: "8px" }}>
                              {" "}
                              <button
                                className='btn btn-warning btn-sm me-2'
                                data-bs-toggle='modal'
                                data-bs-target='#employeeModal'
                                onClick={() => handleEdit(item)}
                              >
                                Edit
                              </button>
                              <button
                                className='btn btn-danger btn-sm'
                                onClick={() => removeemployee(item._id)}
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

        {/* Modal */}
        <div className='modal fade' id='employeeModal' tabIndex='-1'>
          <div className='modal-dialog modal-lg'>
            <div className='modal-content'>
              <div className='modal-header'>
                <h5 className='modal-title'>
                  {isEdit ? "Update Employee" : "Add Employee"}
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
                    <div className='col-md-6 mb-2'>
                      <label>First Name *</label>
                      <input
                        className='form-control'
                        name='firstName'
                        value={form.firstName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className='col-md-6 mb-2'>
                      <label>Last Name *</label>
                      <input
                        className='form-control'
                        name='lastName'
                        value={form.lastName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className='col-md-6 mb-2'>
                      <label>Email *</label>
                      <input
                        type='email'
                        className='form-control'
                        name='email'
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className='col-md-6 mb-2'>
                      <label>Phone *</label>
                      <input
                        className='form-control'
                        name='phone'
                        value={form.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className='col-md-6 mb-2'>
                      <label>CNIC</label>
                      <input
                        className='form-control'
                        name='CNIC'
                        value={form.CNIC}
                        onChange={handleChange}
                      />
                    </div>
                    <div className='col-md-6 mb-2'>
                      <label>Profile Image</label>
                      {/* ✅ 4. Name match kar diya 'profileImage' se */}
                      <input
                        type='file'
                        className='form-control'
                        name='profileImage'
                        onChange={handleChange}
                      />
                    </div>
                    <div className='col-md-6 mb-2'>
                      <label>Designation *</label>
                      <select
                        className='form-select'
                        name='designation'
                        value={form.designation}
                        onChange={handleChange}
                        required
                      >
                        <option value=''>Select Designation</option>
                        {designations.map((d) => (
                          <option key={d._id} value={d._id}>
                            {d.name || d.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className='col-md-3 mb-2'>
                      <label>Salary *</label>
                      <input
                        type='number'
                        className='form-control'
                        name='salary'
                        value={form.salary}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className='col-md-3 mb-2'>
                      <label>Hire Date *</label>
                      <input
                        type='date'
                        className='form-control'
                        name='hireDate'
                        value={form.hireDate}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className='col-md-12 mb-2'>
                      <label>Address</label>
                      <textarea
                        className='form-control'
                        name='address'
                        value={form.address}
                        onChange={handleChange}
                      ></textarea>
                    </div>
                    <div className='col-md-4 mb-2'>
                      <label>City</label>
                      <input
                        className='form-control'
                        name='city'
                        value={form.city}
                        onChange={handleChange}
                      />
                    </div>
                    <div className='col-md-4 mb-2'>
                      <label>State</label>
                      <input
                        className='form-control'
                        name='state'
                        value={form.state}
                        onChange={handleChange}
                      />
                    </div>
                    <div className='col-md-4 mb-2'>
                      <label>Country</label>
                      <input
                        className='form-control'
                        name='country'
                        value={form.country}
                        onChange={handleChange}
                      />
                    </div>
                    <div className='col-md-6 mb-2'>
                      <label>Emergency Contact Name *</label>
                      <input
                        className='form-control'
                        name='emergencyContactName'
                        value={form.emergencyContactName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className='col-md-6 mb-2'>
                      <label>Emergency Contact Phone *</label>
                      <input
                        className='form-control'
                        name='emergencyContactPhone'
                        value={form.emergencyContactPhone}
                        onChange={handleChange}
                        required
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

export default Employee;
