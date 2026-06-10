// import mongoose from "mongoose";

// const designationSchema = new mongoose.Schema(
//   {
//     // 🏷️ Designation Title
//     title: {
//       type: String,
//       required: true,
//       unique: true,
//       trim: true,
//     },

//     // 📝 Description
//     description: {
//       type: String,
//       default: "",
//     },

//     // 🧠 CREATED BY
//     createdBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//     },

//     // 🧠 UPDATED BY
//     updatedBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//     },

//     // 🗑 SOFT DELETE
//     isDeleted: {
//       type: Boolean,
//       default: false,
//     },
//     isActive: {
//       type: Boolean,
//       default: true,
//     },
//   },
//   { timestamps: true },
// );

// export default mongoose.model("Designation", designationSchema);
const mongoose = require("mongoose");

const DepartmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    code: { type: String, required: true, unique: true },
    manager: { type: String, default: "Unassigned" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Department", DepartmentSchema);
