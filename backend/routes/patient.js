import express from "express";
import { 
    getallPatient, 
    createPatient,
    loginPatient, 
    getPatient, 
    deletePatient, 
    updatePatient
} from "../controllers/patient.js";


const router = express.Router();

router.get("/", getallPatient);

router.post("/", createPatient);

router.post("/login", loginPatient);

router.get("/:id", getPatient);

router.delete("/:id", deletePatient);

router.put("/:id", updatePatient);

export default router;