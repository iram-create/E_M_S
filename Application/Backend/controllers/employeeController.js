import Employee from "../models/employee.js";

// ==========================
// ✅ CREATE (UPDATED)
// ==========================
export const createEmployee = async (req, res) => {
  try {
    const { email, phone, CNIC, designation } = req.body;

    // Check if employee already exists
    const exists = await Employee.findOne({
      $or: [{ email }, { phone }, { CNIC }],
      isDeleted: false,
    });

    if (exists) {
      return res.status(400).json({
        message: "Employee already exists (email/phone/CNIC)",
      });
    }

    const profileImageUrl = req.file ? req.file.path : "";

    // ✅ Direct ID use kar rahe hain jo frontend dropdown se aa rahi hai
    const employee = await Employee.create({
      ...req.body,
      designation: designation || null,
      profileImageUrl,
      isDeleted: false,
      isActive: true,
    });

    res.status(201).json({
      success: true,
      data: employee,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==========================
// ✅ GET ALL
// ==========================
export const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find({
      isDeleted: false,
    }).populate("designation");

    res.status(200).json({
      success: true,
      count: employees.length,
      data: employees,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==========================
// ✅ GET BY ID
// ==========================
export const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findOne({
      _id: req.params.id,
      isDeleted: false,
    }).populate("designation");

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    res.status(200).json({
      success: true,
      data: employee,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==========================
// ✅ UPDATE (UPDATED)
// ==========================
export const updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findOne({
      _id: req.params.id,
      isDeleted: false,
    });

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    // Profile image update logic
    if (req.file) {
      employee.profileImageUrl = req.file.path;
    }

    // ✅ req.body mein direct designation ID aa rahi hai, isliye complexity khatam
    Object.assign(employee, req.body);

    await employee.save();

    res.status(200).json({
      success: true,
      data: employee,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==========================
// ✅ SOFT DELETE
// ==========================
export const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findOne({
      _id: req.params.id,
      isDeleted: false,
    });

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    employee.isDeleted = true;
    employee.isActive = false;

    await employee.save();

    res.status(200).json({
      success: true,
      message: "Employee deleted (soft delete)",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
