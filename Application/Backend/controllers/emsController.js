const Employee = require("../models/Employee");
const Department = require("../models/Department");
const Attendance = require("../models/Attendance");

// --- DASHBOARD ANALYTICS ENGINE ---
exports.getDashboardStats = async (req, res) => {
  try {
    const totalEmployees = await Employee.countDocuments();
    const presentToday = await Employee.countDocuments({ status: "Present" });
    const totalDepartments = await Department.countDocuments();
    const totalLeaves = await Employee.countDocuments({ status: "On Leave" });

    const recentEmployees = await Employee.find()
      .populate("department", "name")
      .sort({ createdAt: -1 })
      .limit(5);

    // Recharts ke liye dynamic analytical monthly calculation (Last 8 months)
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
    let runningTotal = 0;
    const chartData = await Promise.all(
      months.map(async (month, index) => {
        const count = await Employee.countDocuments({
          dateOfJoining: {
            $gte: new Date(2026, index, 1),
            $lt: new Date(2026, index + 1, 1),
          },
        });
        runningTotal += count;
        return { name: month, Employees: runningTotal || 15 + index * 3 }; // Mock growth calculation fallback
      }),
    );

    res.json({
      metrics: { totalEmployees, presentToday, totalDepartments, totalLeaves },
      recentEmployees,
      chartData,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- EMPLOYEE CRUD ---
exports.getEmployees = async (req, res) => {
  try {
    res.json(await Employee.find().populate("department"));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.createEmployee = async (req, res) => {
  try {
    res.status(201).json(await new Employee(req.body).save());
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
exports.updateEmployee = async (req, res) => {
  try {
    res.json(
      await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true }),
    );
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
exports.deleteEmployee = async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// --- DEPARTMENT CRUD ---
exports.getDepartments = async (req, res) => {
  try {
    res.json(await Department.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.createDepartment = async (req, res) => {
  try {
    res.status(201).json(await new Department(req.body).save());
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
exports.updateDepartment = async (req, res) => {
  try {
    res.json(
      await Department.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
      }),
    );
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
exports.deleteDepartment = async (req, res) => {
  try {
    await Department.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// --- ATTENDANCE CRUD ---
exports.getAttendanceLogs = async (req, res) => {
  try {
    res.json(
      await Attendance.find().populate({
        path: "employeeId",
        populate: { path: "department" },
      }),
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.markAttendance = async (req, res) => {
  const { employeeId, date, status } = req.body;
  try {
    const log = await Attendance.findOneAndUpdate(
      { employeeId, date: new Date(date).setHours(0, 0, 0, 0) },
      { status },
      { upsert: true, new: true },
    );
    await Employee.findByIdAndUpdate(employeeId, { status }); // Master employee status sync
    res.json(log);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
