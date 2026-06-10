import Employee from "../models/employee.js";
import Attendance from "../models/Attendance.js";
import Designation from "../models/department.js";

// GET DASHBOARD DATA
export const getDashboardData = async (req, res) => {
  try {
    const totalEmployees = await Employee.countDocuments();

    // ✅ using Designation properly
    const totalDesignations = await Designation.countDocuments();

    const today = new Date().toISOString().split("T")[0];

    const presentToday = await Attendance.countDocuments({
      date: today,
      status: "Present",
    });

    const absentToday = await Attendance.countDocuments({
      date: today,
      status: "Absent",
    });

    const recentEmployees = await Employee.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      totalEmployees,
      totalDesignations,
      presentToday,
      absentToday,
      recentEmployees,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};
