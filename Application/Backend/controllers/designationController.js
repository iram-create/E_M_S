import Designation from "../models/department.js";

// ==========================
// ✅ CREATE
// ==========================
export const createDesignation = async (req, res) => {
  try {
    const { title } = req.body;

    // duplicate check (only active)
    const exists = await Designation.findOne({
      title,
      isDeleted: false,
    });

    if (exists) {
      return res.status(400).json({
        message: "Designation already exists",
      });
    }

    const designation = await Designation.create({
      ...req.body,
      isDeleted: false,
      isActive: true,
    });

    res.status(201).json({
      success: true,
      data: designation,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==========================
// ✅ GET ALL (only active)
// ==========================
export const getDesignations = async (req, res) => {
  try {
    const designations = await Designation.find({
      isDeleted: false,
    });

    res.status(200).json({
      success: true,
      count: designations.length,
      data: designations,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==========================
// ✅ GET BY ID (only active)
// ==========================
export const getDesignationById = async (req, res) => {
  try {
    const designation = await Designation.findOne({
      _id: req.params.id,
      isDeleted: false,
    });

    if (!designation) {
      return res.status(404).json({
        message: "Designation not found",
      });
    }

    res.status(200).json({
      success: true,
      data: designation,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==========================
// ✅ UPDATE (only active)
// ==========================
export const updateDesignation = async (req, res) => {
  try {
    const designation = await Designation.findOne({
      _id: req.params.id,
      isDeleted: false,
    });

    if (!designation) {
      return res.status(404).json({
        message: "Designation not found",
      });
    }

    const updated = await Designation.findByIdAndUpdate(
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
export const deleteDesignation = async (req, res) => {
  try {
    const designation = await Designation.findOne({
      _id: req.params.id,
      isDeleted: false,
    });

    if (!designation) {
      return res.status(404).json({
        message: "Designation not found",
      });
    }

    designation.isDeleted = true;
    designation.isActive = false;

    await designation.save();

    res.status(200).json({
      success: true,
      message: "Designation deleted (soft delete)",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
