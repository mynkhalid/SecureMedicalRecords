import express from "express";
import {
  createDiagnostic,
  // deleteDiagnostic,
  getDiagnosticsByPatient,
  getDiagnosticsByDoctor
  // getDiagnostics,
  // updateDiagnostic,
} from "../controllers/diagnostics.js";

const router = express.Router();

// CREATE
router.post("/", createDiagnostic);

// UPDATE
// router.put("/:id", updateDiagnostic);

// DELETE
// router.delete("/:id", deleteDiagnostic);

// GET
router.get("/by-patient/:patientId", getDiagnosticsByPatient);
router.get("/by-doctor/:doctorId", getDiagnosticsByDoctor);

// GET ALL
// router.get("/", getDiagnostics);

export default router;