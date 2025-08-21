import express from "express";
import cors from "cors";
// No need to import the database config anymore!
import diagnosticRoutes from "./routes/diagnostics.js";

const app = express();
const PORT = process.env.PORT || 3002; // Run this service on a different port than your main backend

// --- Middleware ---
app.use(cors()); // Enable Cross-Origin Resource Sharing for all routes
app.use(express.json()); // To parse JSON request bodies

// --- Routes ---
// Mount the diagnostic routes under the /api/diagnostics path.
app.use("/api/diagnostics", diagnosticRoutes);

// A simple root route to confirm the server is running.
app.get("/", (req, res) => {
  res.send("Blockchain Diagnostics Service is running!");
});

app.listen(PORT, () => {
  console.log(`Blockchain service listening on port ${PORT}`);
});