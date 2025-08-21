import { query } from "../utils/connectToDB.js";
import { createPatientTableQuery, getAllPatientQuery, createPatientQuery, getPatientQuery, deletePatientQuery, updatePatientQuery } from "../utils/patientQuery.js";
import { createError } from "../utils/error.js";
import { response } from "express";
import bcrypt from "bcryptjs";

export async function getallPatient(req, res, next) {
    try{
        const response = await query(`
            SELECT to_regclass('patient');
            `);
        console.log(response);
        if(!response.rows[0].to_regclass){
            await query(createPatientTableQuery);
        }
        const { rows } = await query(getAllPatientQuery);
        res.status(200).json(rows);
    } catch (error){
        console.log(error.message);
        return next(createError(400, "Tidak dapat mengambil data pasien!"));
    } 
}

export async function createPatient(req, res, next) {
    try {
        const {name, date_of_birth, email, phone, gender, blood_type, address, wallet_address, password} = req.body;
        if(!name || !date_of_birth ||!name || !email || !phone || !gender || !blood_type || !address || !wallet_address || !password){
            return res.status(400).json({error:"Semua kolom harus diisi!"})
        };
        const salt = await bcrypt.genSalt(10);
        const hashedpassword = await bcrypt.hash(password, salt);
        const data = await query(createPatientQuery, [name, date_of_birth,email, phone, gender, blood_type, address, wallet_address, hashedpassword]);
        res.status(201).json(data.rows[0]);
    } catch (error) {
        console.log(error.message);
        return next(createError(400, error.message));
    }
}

export async function getPatient(req, res, next) {
    const id = req.params.id;
    const data = await query(getPatientQuery, [id]);
    console.log(data);
    if (!data.rows.length) {
        return next(createError(400, "Pasien tidak ditemukan!"));
    }
    res.status(200).json(data.rows[0]);
}

export async function deletePatient(req, res, next) {
    const id = req.params.id;
    const data = await query(deletePatientQuery, [id]);
    console.log(data);
    if (!data.rowCount) {
        return next(createError(400, "Pasien tidak ditemukan!"));
    }
    res.status(200).json({message:"Pasien berhasil dihapus!"});
}

export async function updatePatient(req, res, next) {
    try{
        const id = req.params.id;
        const {name, date_of_birth, email, phone, gender, blood_type, address, wallet_address} = req.body;
        const result = await query(updatePatientQuery, [name, date_of_birth, email, phone, gender, blood_type, address, wallet_address, id]);
        if (result.rowCount === 0) {
            return res.status(400).json({error:"Pasien tidak ditemukan!"})
        }
        res.status(200).json(result.rows[0]);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
}

export async function loginPatient(req, res, next) {
    try {
        const { email, password } = req.body;
        const { rows } = await query('SELECT * FROM patient WHERE email = $1' , [email]);
        
        if (rows.length === 0) {
            return next(createError(401, "Email atau kata sandi salah."));
        }
        
        const patient = rows[0];
        const isPasswordCorrect = await bcrypt.compare(password, patient.password);
        
        if (!isPasswordCorrect) {
            return next(createError(401, "Email atau kata sandi salah."));
        }

        const { password: patientPassword, ...patientData } = patient;
        res.status(200).json(patientData);
    } catch (error) {
        return next(createError(500, error.message));
    }
}
