import Attendance from "../models/Attendance.js";

// ==========================
// ✅ CREATE / MARK ATTENDANCE
// ==========================
export const markAttendance = async (req, res) => {
  try {
    const {
      employeeId,
      date,
      slabStartTime,
      slabEndTime,
      checkIn,
      checkOut,
      status: inputStatus,
      createdBy,
    } = req.body;

    // 🔁 Duplicate check (only active)
    const existing = await Attendance.findOne({
      employeeId,
      date,
      isDeleted: false,
    });

    if (existing) {
      return res.status(400).json({
        message: "Attendance already marked for this employee",
      });
    }

    // 🟡 HOLIDAY CASE
    if (inputStatus === "holidays") {
      const attendance = await Attendance.create({
        employeeId,
        date,
        slabStartTime,
        slabEndTime,
        checkIn: null,
        checkOut: null,
        workingHours: 0,
        status: "holidays",
        createdBy,
        isDeleted: false,
        isActive: true,
      });

      return res.status(201).json({
        success: true,
        data: attendance,
      });
    }

    // ⏱ Working hours
    let workingHours = 0;
    let start = null;
    let end = null;

    if (checkIn && checkOut && checkIn !== "00:00") {
      start = new Date(`1970-01-01T${checkIn}`);
      end = new Date(`1970-01-01T${checkOut}`);
      workingHours = (end - start) / (1000 * 60 * 60);
    }

    // ⏰ Slab start
    const slabStart = new Date(`1970-01-01T${slabStartTime}`);

    // 📊 STATUS LOGIC
    let status = "Present";

    if (!checkIn || checkIn === "00:00") {
      status = "Absent";
    } else if (workingHours > 0 && workingHours < 4) {
      status = "Half Day";
    } else if (start > slabStart) {
      status = "Late";
    }

    // 🆕 CREATE
    const attendance = await Attendance.create({
      employeeId,
      date,
      slabStartTime,
      slabEndTime,
      checkIn,
      checkOut,
      workingHours,
      status,
      createdBy,
      isDeleted: false,
      isActive: true,
    });

    res.status(201).json({
      success: true,
      data: attendance,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==========================
// ✅ GET ALL (only active)
// ==========================
export const getAttendance = async (req, res) => {
  try {
    const data = await Attendance.find({
      isDeleted: false,
    }).populate("employeeId");

    res.status(200).json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==========================
// ✅ GET BY ID (only active)
// ==========================
export const getAttendanceById = async (req, res) => {
  try {
    const attendance = await Attendance.findOne({
      _id: req.params.id,
      isDeleted: false,
    }).populate("employeeId");

    if (!attendance) {
      return res.status(404).json({
        message: "Attendance not found",
      });
    }

    res.status(200).json({
      success: true,
      data: attendance,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==========================
// ✅ UPDATE (only active)
// ==========================
export const updateAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.findOne({
      _id: req.params.id,
      isDeleted: false,
    });

    if (!attendance) {
      return res.status(404).json({
        message: "Attendance not found",
      });
    }

    const updated = await Attendance.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );

    res.status(200).json({
      success: true,
      data: updated,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==========================
// ✅ SOFT DELETE
// ==========================
export const deleteAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.findOne({
      _id: req.params.id,
      isDeleted: false,
    });

    if (!attendance) {
      return res.status(404).json({
        message: "Attendance not found",
      });
    }

    attendance.isDeleted = true;
    attendance.isActive = false;

    await attendance.save();

    res.status(200).json({
      success: true,
      message: "Attendance deleted (soft delete)",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
