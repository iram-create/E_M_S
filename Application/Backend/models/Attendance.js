// import mongoose from "mongoose";

// const attendanceSchema = new mongoose.Schema(
//   {
//     // 👤 EMPLOYEE
//     employeeId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Employee",
//       required: true,
//     },

//     // 📅 DATE
//     date: {
//       type: String,
//       required: true,
//     },

//     // 🕒 SHIFT SLA TIMES
//     slabStartTime: {
//       type: String,
//       required: true,
//     },

//     slabEndTime: {
//       type: String,
//       required: true,
//     },

//     // 🕒 ACTUAL TIMES
//     checkIn: {
//       type: String,
//       default: null,
//     },

//     checkOut: {
//       type: String,
//       default: null,
//     },

//     // ⏱ CALCULATIONS
//     workingHours: {
//       type: Number,
//       default: 0,
//     },

//     // 📊 STATUS
//     status: {
//       type: String,
//       enum: ["Present", "Absent", "Late", "Half Day", "holidays"],
//       default: "Present",
//     },

//     // 🔒 FLAGS
//     isActive: {
//       type: Boolean,
//       default: true,
//     },

//     isDeleted: {
//       type: Boolean,
//       default: false,
//     },

//     // 👤 AUDIT
//     createdBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//     },

//     updatedBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//     },
//   },
//   {
//     timestamps: true,
//   },
// );

// // ⚡ INDEXES (ONLY HERE)
// attendanceSchema.index({ employeeId: 1, date: 1 }, { unique: true });
// attendanceSchema.index({ shiftId: 1 });
// attendanceSchema.index({ status: 1 });

// const Attendance = mongoose.model("Attendance", attendanceSchema);

// export default Attendance;
const mongoose = require("mongoose");

const AttendanceSchema = new mongoose.Schema(
  {
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },
    date: { type: Date, required: true },
    status: {
      type: String,
      enum: ["Present", "On Leave", "Absent"],
      required: true,
    },
  },
  { timestamps: true },
);

// Ek employee ki ek din me ek hi attendance entry ho sakti hai
AttendanceSchema.index({ employeeId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model("Attendance", AttendanceSchema);
