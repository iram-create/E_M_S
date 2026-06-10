import { useEffect, useState } from "react";
import {
  getAttendance,
  createAttendance,
  updateAttendance,
  deleteAttendance,
} from "../api/attendanceApi";

const AttendanceServices = () => {
  const [attendance, setAttendance] = useState([]);

  // 📥 FETCH
  const fetchAttendance = async () => {
    try {
      const res = await getAttendance();
      setAttendance(res.data.data); // backend structure
    } catch (error) {
      console.log("Fetch Error:", error);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  // ➕ CREATE
  const storeAttendance = async (data) => {
    try {
      await createAttendance(data);
      fetchAttendance();
    } catch (error) {
      console.log("Create Error:", error.response?.data || error.message);
    }
  };

  // ✏️ UPDATE
  const editAttendance = async (id, data) => {
    try {
      await updateAttendance(id, data);
      fetchAttendance();
    } catch (error) {
      console.log("Update Error:", error.response?.data || error.message);
    }
  };

  // ❌ DELETE
  const removeAttendance = async (id) => {
    try {
      await deleteAttendance(id);
      fetchAttendance();
    } catch (error) {
      console.log("Delete Error:", error.response?.data || error.message);
    }
  };

  return {
    attendance,
    storeAttendance,
    editAttendance,
    removeAttendance,
  };
};

export default AttendanceServices;
