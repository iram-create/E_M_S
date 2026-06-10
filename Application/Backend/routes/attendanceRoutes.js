import express from "express";
import {
  markAttendance,
  getAttendance,
  getAttendanceById,
  updateAttendance,
  deleteAttendance,
} from "../controllers/attendanceController.js";

const router = express.Router();

// CREATE
router.post("/", markAttendance);

// READ
router.get("/", getAttendance);
router.get("/:id", getAttendanceById);

// UPDATE
router.put("/:id", updateAttendance);

// DELETE
router.delete("/:id", deleteAttendance);

export default router;
