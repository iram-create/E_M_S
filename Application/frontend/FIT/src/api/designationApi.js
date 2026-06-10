import axios from "axios";

const Base_Url = "http://localhost:5000/api/designations"; // ✅ FIXED (singular match backend)

// ==========================
// GET ALL DESIGNATIONS
// ==========================
export const getDesignations = () => axios.get(Base_Url);

// ==========================
// GET BY ID
// ==========================
export const getDesignationById = (id) => axios.get(`${Base_Url}/${id}`);

// ==========================
// CREATE DESIGNATION
// ==========================
export const createDesignation = (data) => axios.post(Base_Url, data);

// ==========================
// UPDATE DESIGNATION
// ==========================
export const updateDesignation = (id, data) =>
  axios.put(`${Base_Url}/${id}`, data);

// ==========================
// DELETE DESIGNATION
// ==========================
export const deleteDesignation = (id) => axios.delete(`${Base_Url}/${id}`);
