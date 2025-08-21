import express from "express";
import { 
    getallDoctor, 
    createDoctor, 
    loginDoctor,
    getDoctor, 
    deleteDoctor, 
    updateDoctor 
} from "../controllers/doctor.js";

const router = express.Router();

router.get("/", getallDoctor);

router.post("/", createDoctor);

router.post("/login", loginDoctor);

router.get("/:id", getDoctor);

router.delete("/:id", deleteDoctor);

router.put("/:id", updateDoctor);

export default router;