import { ethers } from "ethers";
import { createError } from "../utils/error.js";
import 'dotenv/config';
import contractArtifact from "../artifacts/contracts/diagnostics.sol/Diagnostic.json" with { type: "json" };

// --- Configuration ---
const DIAGNOSTIC_CONTRACT_ADDRESS = process.env.DIAGNOSTIC_CONTRACT_ADDRESS;
const DIAGNOSTIC_ABI = contractArtifact.abi;

// --- Connect to the Blockchain ---
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
const signer = await provider.getSigner();
const diagnosticContract = new ethers.Contract(DIAGNOSTIC_CONTRACT_ADDRESS, DIAGNOSTIC_ABI, signer);

// --- Controller Functions ---

export async function createDiagnostic(req, res) {
    try {
        // Correctly get the properties sent from the frontend
        const { patientId, doctorId, diagnosis, treatment, notes } = req.body;

        // --- Input Validation ---
        // Check if any of the required values are missing
        if (patientId === undefined || doctorId === undefined || !diagnosis || !treatment) {
            // Use a specific error for bad input
             return res.status(400).json({ message: "Missing required fields. Check patientId, doctorId, diagnosis, and treatment." });
        }

        console.log("Sending transaction with data:", { patientId, doctorId, diagnosis, treatment, notes });

        // Call the contract with the correct variable names and number of arguments (5)
        const tx = await diagnosticContract.createDiagnostic(
            patientId,
            doctorId,
            diagnosis,
            treatment,
            notes || "" // Use the 'notes' field and provide an empty string if it's missing
        );
        
        // Wait for the transaction to be mined
        await tx.wait();

        // Send a success response
        res.status(201).json({ message: "Diagnostic record created successfully!", transactionHash: tx.hash });

    } catch (error) {
        // Log the detailed error on the server for debugging
        console.error("Blockchain transaction failed:", error);
        
        // Send a generic but helpful error message to the client
        // The original `return next(...)` is also a good pattern, this is just another way
        res.status(500).json({ message: "Failed to create diagnostic record on the blockchain." });
    }
}


export async function getDiagnosticsByDoctor(req, res) {
    try {
        // Get the patientId from the URL parameters (e.g., /api/diagnostics/101)
        const { doctorId } = req.params;

        // --- Input Validation ---
        if (!doctorId) {
            return res.status(400).json({ message: "Patient ID is required in the URL." });
        }

        console.log(`Fetching diagnostics for doctorId: ${doctorId}`);

        // Call the correct contract function: getDiagnosticsByPatient
        const diagnostics = await diagnosticContract.getDiagnosticsByDoctor(doctorId);
        // Add this right after: const diagnostics = await diagnosticContract.getDiagnosticsByPatient(patientId);
        console.log('Raw diagnostics:', diagnostics);
        console.log('Diagnostics type:', typeof diagnostics);
        console.log('First diagnostic:', diagnostics[0]);
        console.log('First diagnostic types:', diagnostics[0] ? Object.keys(diagnostics[0]).map(key => `${key}: ${typeof diagnostics[0][key]}`) : 'No first element');

        // Handle empty results
        if (!diagnostics || diagnostics.length === 0) {
            return res.status(200).json([]);
        }

        // Convert the raw blockchain data immediately to avoid BigInt issues
        const formattedDiagnostics = [];
        
        for (let i = 0; i < diagnostics.length; i++) {
            const d = diagnostics[i];
            
            // Convert each field individually and immediately
            const diagnostic = {
                id: d.id.toString(),
                patientId: d.patientId.toString(), 
                doctorId: d.doctorId.toString(),
                diagnosis: d.diagnosis,
                treatment: d.treatment,
                notes: d.notes,
                // Convert timestamp: BigInt to number, then to milliseconds, then to ISO string
                timestamp: new Date(parseInt(d.timestamp.toString()) * 1000).toISOString()
            };
            
            formattedDiagnostics.push(diagnostic);
        }

        // Send the formatted data as a success response
        res.status(200).json(formattedDiagnostics);

    } catch (error) {
        console.error("Failed to retrieve diagnostics:", error);
        
        // Handle the BAD_DATA error (empty results)
        if (error.code === 'BAD_DATA' && error.value === '0x') {
            return res.status(200).json([]);
        }
        
        
        res.status(500).json({ message: "Failed to retrieve diagnostic records from the blockchain." });
    }
}

export async function getDiagnosticsByPatient(req, res) {
    try {
        // Get the patientId from the URL parameters (e.g., /api/diagnostics/101)
        const { patientId } = req.params;

        // --- Input Validation ---
        if (!patientId) {
            return res.status(400).json({ message: "Patient ID is required in the URL." });
        }

        console.log(`Fetching diagnostics for patientId: ${patientId}`);

        // Call the correct contract function: getDiagnosticsByPatient
        const diagnostics = await diagnosticContract.getDiagnosticsByPatient(patientId);
        // Add this right after: const diagnostics = await diagnosticContract.getDiagnosticsByPatient(patientId);
        console.log('Raw diagnostics:', diagnostics);
        console.log('Diagnostics type:', typeof diagnostics);
        console.log('First diagnostic:', diagnostics[0]);
        console.log('First diagnostic types:', diagnostics[0] ? Object.keys(diagnostics[0]).map(key => `${key}: ${typeof diagnostics[0][key]}`) : 'No first element');

        // Handle empty results
        if (!diagnostics || diagnostics.length === 0) {
            return res.status(200).json([]);
        }

        // Convert the raw blockchain data immediately to avoid BigInt issues
        const formattedDiagnostics = [];
        
        for (let i = 0; i < diagnostics.length; i++) {
            const d = diagnostics[i];
            
            // Convert each field individually and immediately
            const diagnostic = {
                id: d.id.toString(),
                patientId: d.patientId.toString(), 
                doctorId: d.doctorId.toString(),
                diagnosis: d.diagnosis,
                treatment: d.treatment,
                notes: d.notes,
                // Convert timestamp: BigInt to number, then to milliseconds, then to ISO string
                timestamp: new Date(parseInt(d.timestamp.toString()) * 1000).toISOString()
            };
            
            formattedDiagnostics.push(diagnostic);
        }

        // Send the formatted data as a success response
        res.status(200).json(formattedDiagnostics);

    } catch (error) {
        console.error("Failed to retrieve diagnostics:", error);
        
        // Handle the BAD_DATA error (empty results)
        if (error.code === 'BAD_DATA' && error.value === '0x') {
            return res.status(200).json([]);
        }
        
        
        res.status(500).json({ message: "Failed to retrieve diagnostic records from the blockchain." });
    }
}
/*
// Implement updateDiagnostic and deleteDiagnostic here...
export async function updateDiagnostic(req, res, next) {
    try {
        const { id } = req.params;
        const { patient_id, doctor_id, complaints, diagnosis, treatment, advice } = req.body;
        
        // Call the 'updateDiagnostic' function on the smart contract
        const tx = await diagnosticContract.updateDiagnostic(
            id,
            patient_id,
            doctor_id,
            complaints,
            diagnosis,
            treatment,
            advice
        );
        
        // Wait for the transaction to be confirmed
        await tx.wait();

        res.status(200).json({ message: `Diagnostic record with ID ${id} updated successfully!`, transactionHash: tx.hash });
    } catch (error) {
        console.error("Blockchain transaction failed:", error);
        return next(createError(500, "Failed to update diagnostic record on the blockchain."));
    }
}

export async function deleteDiagnostic(req, res, next) {
    try {
        const { id } = req.params;

        // Call the 'deleteDiagnostic' function on the smart contract
        const tx = await diagnosticContract.deleteDiagnostic(id);
        
        // Wait for the transaction to be confirmed
        await tx.wait();

        res.status(200).json({ message: `Diagnostic record with ID ${id} deleted successfully!`, transactionHash: tx.hash });
    } catch (error) {
        console.error("Blockchain transaction failed:", error);
        return next(createError(500, "Failed to delete diagnostic record on the blockchain."));
    }
}
    */