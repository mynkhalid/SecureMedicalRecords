import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import patientRoute from "./routes/patient.js";
import doctorRoute from "./routes/doctor.js";


dotenv.config();

const app = express();
const PORT = 3000;

const corsOptions = {
    origin: "*"
}

app.use(cors(corsOptions));
app.use(bodyParser.json());



app.use("/api/patient", patientRoute); 
app.use("/api/doctor", doctorRoute); 

app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    return res.status(statusCode).json({ error: message });
});

app.listen(PORT, () => {
    console.log(`listening on port ${PORT}`);
});


