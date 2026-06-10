import axios from "axios";

const API = "http://localhost:5000/api/attendance";

// ✅ GET ALL
export const getAttendance = () => axios.get(API);

// ✅ CREATE
export const createAttendance = (data) => axios.post(API, data);

// ✅ UPDATE
export const updateAttendance = (id, data) => axios.put(`${API}/${id}`, data);

// ✅ DELETE
export const deleteAttendance = (id) => axios.delete(`${API}/${id}`);
