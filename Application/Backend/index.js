const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const emsCtrl = require("./controllers/emsController");
const authCtrl = require("./controllers/authController");
const verifyToken = require("./middleware/auth"); // Middleware

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/ems_master_db")
  .then(() => console.log("MongoDB Database Connected"))
  .catch((err) => console.log(err));

// Auth Endpoints
app.post("/api/auth/register", authCtrl.register);
app.post("/api/auth/login", authCtrl.login);

// Operational Protected Endpoints Matrix (verifyToken laga diya hai)
app.get("/api/dashboard", verifyToken, emsCtrl.getDashboardStats);
app.get("/api/employees", verifyToken, emsCtrl.getEmployees);
app.post("/api/employees", verifyToken, emsCtrl.createEmployee);
app.put("/api/employees/:id", verifyToken, emsCtrl.updateEmployee);
app.delete("/api/employees/:id", verifyToken, emsCtrl.deleteEmployee);

app.get("/api/departments", verifyToken, emsCtrl.getDepartments);
app.post("/api/departments", verifyToken, emsCtrl.createDepartment);
app.delete("/api/departments/:id", verifyToken, emsCtrl.deleteDepartment);

app.get("/api/attendance", verifyToken, emsCtrl.getAttendanceLogs);
app.post("/api/attendance", verifyToken, emsCtrl.markAttendance);

app.listen(5000, () => console.log("Secure Server running on port 5000"));
