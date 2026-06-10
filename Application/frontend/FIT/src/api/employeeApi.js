import axios from "axios";

const Base_Url = "http://localhost:5000/api/employees";

export const getEmployees = () => axios.get(Base_Url);
export const getEmployeeById = (_id) => axios.get(`${Base_Url}/${_id}`);
export const createEmployee = (data) =>
  axios.post(Base_Url, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const updateEmployee = (_id, data) =>
  axios.put(`${Base_Url}/${_id}`, data);
export const deleteEmployee = (_id) => axios.delete(`${Base_Url}/${_id}`);
