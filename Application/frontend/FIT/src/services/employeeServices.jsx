import { useEffect, useState } from "react";
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../api/employeeApi.js";

const EmployeeServices = () => {
  const [employee, setEmployee] = useState([]);

  const fetchEmployee = async () => {
    try {
      const res = await getEmployees();
      setEmployee(res.data.data || []);
    } catch (err) {
      console.log("Fetch Error:", err);
    }
  };

  useEffect(() => {
    fetchEmployee();
  }, []);

  const storeemployee = async (data) => {
    await createEmployee(data);
    fetchEmployee();
  };

  const updateemployee = async (id, data) => {
    await updateEmployee(id, data);
    fetchEmployee();
  };

  const removeemployee = async (id) => {
    await deleteEmployee(id);
    fetchEmployee();
  };

  return {
    employee,
    storeemployee,
    updateemployee,
    removeemployee,
  };
};

export default EmployeeServices;
