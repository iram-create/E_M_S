// import mongoose from "mongoose";

// const employeeSchema = new mongoose.Schema(
//   {
//     firstName: {
//       type: String,
//       required: [true, "First name is required"],
//       trim: true,
//       minlength: 2,
//       maxlength: 50,
//     },

//     lastName: {
//       type: String,
//       required: [true, "Last name is required"],
//       trim: true,
//       minlength: 2,
//       maxlength: 50,
//     },

//     profileImageUrl: {
//       type: String,
//       default: "",
//       trim: true,
//     },

//     email: {
//       type: String,
//       required: [true, "Email is required"],
//       unique: true,
//       lowercase: true,
//       trim: true,
//       maxlength: 100,
//     },

//     phone: {
//       type: String,
//       required: [true, "Phone number is required"],
//       unique: true,
//       trim: true,
//     },

//     CNIC: {
//       type: String,
//       unique: true,
//       trim: true,
//     },

//     salary: {
//       type: Number,
//       required: true,
//       min: 0,
//     },

//     // 🏷️ Designation (RELATION)
//     designation: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Designation",
//     },

//     isActive: {
//       type: Boolean,
//       default: true,
//     },

//     hireDate: {
//       type: Date,
//       required: true,
//     },

//     approveStatus: {
//       type: String,
//       default: "Pending",
//     },

//     address: {
//       type: String,
//       trim: true,
//       maxlength: [255, "Address cannot exceed 255 characters"],
//     },

//     city: {
//       type: String,
//       trim: true,
//       maxlength: [100, "City name cannot exceed 100 characters"],
//     },

//     state: {
//       type: String,
//       trim: true,
//       maxlength: [100, "State name cannot exceed 100 characters"],
//     },

//     country: {
//       type: String,
//       trim: true,
//       maxlength: [100, "Country name cannot exceed 100 characters"],
//       default: "Pakistan", // Aap default value bhi set kar sakti hain
//     },
//     emergencyContactName: {
//       type: String,
//       required: [true, "Emergency contact name is required"],
//       trim: true,
//       maxlength: [100, "Name cannot exceed 100 characters"],
//     },

//     emergencyContactPhone: {
//       type: String,
//       required: [true, "Emergency contact phone is required"],
//       trim: true,
//     },
//     createdBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//     },

//     updatedBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//     },

//     isDeleted: {
//       type: Boolean,
//       default: false,
//     },
//   },
//   {
//     timestamps: true,
//   },
// );

// const Employee = mongoose.model("Employee", employeeSchema);

// export default Employee;
const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    position: { type: String, required: true },
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },
    phoneNumber: { type: String, required: true },
    dateOfJoining: { type: Date, required: true },
    status: {
      type: String,
      enum: ["Present", "On Leave", "Absent"],
      default: "Present",
    },
    avatar: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Employee", EmployeeSchema);
