import { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../layout/Layout";

const Designation = () => {
  const [designations, setDesignations] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
  });

  // ==========================
  // FETCH DESIGNATIONS
  // ==========================
  useEffect(() => {
    fetchDesignations();
  }, []);

  const fetchDesignations = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/designations");
      console.log("API RESPONSE:", res.data); // debug

      // ✅ SAFE FIX (avoid crash)
      setDesignations(res.data.data || []);
    } catch (err) {
      console.log("Fetch Error:", err);
      setDesignations([]); // extra safety
    }
  };

  // ==========================
  // INPUT HANDLE
  // ==========================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================
  // ADD MODE
  // ==========================
  const handleAdd = () => {
    setIsEdit(false);
    setCurrentId(null);

    setForm({
      title: "",
      description: "",
    });
  };

  // ==========================
  // EDIT MODE
  // ==========================
  const handleEdit = (item) => {
    setIsEdit(true);
    setCurrentId(item._id);

    setForm({
      title: item.title || "",
      description: item.description || "",
    });
  };

  // ==========================
  // SUBMIT
  // ==========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEdit) {
        await axios.put(
          `http://localhost:5000/api/designations/${currentId}`,
          form,
        );
      } else {
        await axios.post("http://localhost:5000/api/designations", form);
      }

      fetchDesignations();
      handleAdd();

      // ✅ SAFE MODAL CLOSE FIX
      document.getElementById("closeModalBtn")?.click();
      document.activeElement?.blur();
    } catch (err) {
      console.log("Submit Error:", err.response?.data || err.message);
    }
  };

  // ==========================
  // DELETE
  // ==========================
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/designations/${id}`);

      fetchDesignations();
    } catch (err) {
      console.log("Delete Error:", err);
    }
  };
  const filteredDesignations = designations?.filter((item) =>
    `${item.title}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <Layout>
      <>
        {" "}
        <div className='page-content'>
          <div className='container-fluid'>
            <div className='d-flex justify-content-end mb-3 '>
              {/* SEARCH BOX */}
              <input
                type='text'
                className='form-control'
                placeholder='Search designation...'
                style={{ marginRight: "10px", width: "250px" }}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {/* ADD BUTTON */}
              <button
                className='btn btn-primary'
                data-bs-toggle='modal'
                data-bs-target='#designationModal'
                onClick={handleAdd}
              >
                Add Designation
              </button>
            </div>

            {/* TABLE */}
            <div className='card'>
              <div className='card-body'>
                <div className='card-header'>
                  <h4>Designation Table</h4>
                </div>
                <table className='table table-bordered table-hover table-striped'>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Description</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredDesignations?.map((item) => (
                      <tr key={item._id}>
                        <td>{item.title}</td>
                        <td>{item.description}</td>

                        <td>
                          <div style={{ display: "flex", gap: "8px" }}>
                            {" "}
                            <button
                              className='btn btn-warning btn-sm me-2'
                              data-bs-toggle='modal'
                              data-bs-target='#designationModal'
                              onClick={() => handleEdit(item)}
                            >
                              Edit
                            </button>
                            <button
                              className='btn btn-danger btn-sm'
                              onClick={() => handleDelete(item._id)}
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
        {/* MODAL */}
        <div className='modal fade' id='designationModal'>
          <div className='modal-dialog'>
            <div className='modal-content'>
              <form onSubmit={handleSubmit}>
                <div className='modal-header'>
                  <h5>{isEdit ? "Update Designation" : "Add Designation"}</h5>

                  <button
                    type='button'
                    className='btn-close'
                    data-bs-dismiss='modal'
                    id='closeModalBtn'
                  ></button>
                </div>

                <div className='modal-body'>
                  <div className='mb-3'>
                    <label>Title</label>
                    <input
                      className='form-control'
                      name='title'
                      value={form.title}
                      onChange={handleChange}
                    />
                  </div>

                  <div className='mb-3'>
                    <label>Description</label>
                    <textarea
                      className='form-control'
                      name='description'
                      value={form.description}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className='modal-footer'>
                  <button className='btn btn-primary' type='submit'>
                    {isEdit ? "Update" : "Save"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </>
    </Layout>
  );
};

export default Designation;
