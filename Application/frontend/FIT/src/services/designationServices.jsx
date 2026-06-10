import { useEffect, useState } from "react";
import {
  getDesignations,
  createDesignation,
  updateDesignation,
  deleteDesignation,
} from "../api/designationApi.js";

const DesignationServices = () => {
  const [designations, setDesignations] = useState([]);

  // ==========================
  // FETCH ALL
  // ==========================
  const fetchDesignations = async () => {
    try {
      const res = await getDesignations();
      setDesignations(res.data.data || []);
    } catch (err) {
      console.log("Fetch Error:", err);
    }
  };

  useEffect(() => {
    fetchDesignations();
  }, []);

  // ==========================
  // CREATE
  // ==========================
  const storeDesignation = async (data) => {
    await createDesignation(data);
    fetchDesignations();
  };

  // ==========================
  // UPDATE
  // ==========================
  const updateDesignationService = async (id, data) => {
    await updateDesignation(id, data);
    fetchDesignations();
  };

  // ==========================
  // DELETE
  // ==========================
  const removeDesignation = async (id) => {
    await deleteDesignation(id);
    fetchDesignations();
  };

  return {
    designations,
    storeDesignation,
    updateDesignationService,
    removeDesignation,
  };
};

export default DesignationServices;
