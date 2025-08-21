import {query} from "../utils/connectToDB.js";
import {createDoctorTableQuery, getAllDoctorQuery, createDoctorQuery, getDoctorQuery, getDoctorByEmailQuery, deleteDoctorQuery, updateDoctorQuery} from "../utils/doctorQuery.js";
import {createError} from "../utils/error.js";
import {response} from "express";
import bcrypt from "bcryptjs";

export async function getallDoctor(req, res, next) {
    try{
        const response = await query(`
            SELECT to_regclass('doctor');
            `);
        console.log(response);
        if(!response.rows[0].to_regclass){
            await query(createDoctorTableQuery);
        }
        const { rows } = await query(getAllDoctorQuery);
        res.status(200).json(rows);
    } catch (error){
        console.log(error.message);
        return next(createError(400, "Tidak dapat mengambil data dokter!"));
    } 
}

export async function createDoctor(req, res, next) {
    try {
        const {name, date_of_birth, email, phone, gender, license_number, blood_type, specialization, department, wallet_address, password} = req.body;
        if(!name || !date_of_birth ||!name || !email || !phone || !gender || !license_number || !blood_type || !specialization || !department || !wallet_address || !password){
            return res.status(400).json({error:"Semua kolom harus diisi!"})
        };
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const data = await query(createDoctorQuery, [name, date_of_birth,email, phone, gender, license_number, blood_type, specialization, department, wallet_address, hashedPassword]);
        res.status(201).json(data.rows[0]);
    } catch (error) {
        console.log(error.message);
        return next(createError(400, error.message));
    }
}

export async function getDoctor(req, res, next) {
    const id = req.params.id;
    const data = await query(getDoctorQuery, [id]);
    console.log(data);
    if (!data.rows.length) {
        return next(createError(400, "Dokter tidak ditemukan!"));
    }
    const { password: doctorPassword, ...doctorData } = data.rows[0];
    res.status(200).json(doctorData);
}

export async function deleteDoctor(req, res, next) {
    const id = req.params.id;
    const data = await query(deleteDoctorQuery, [id]);
    console.log(data);
    if (!data.rowCount) {
        return next(createError(400, "Dokter tidak ditemukan!"));
    }
    res.status(200).json({message:"Dokter berhasil dihapus!"});
}

export async function updateDoctor(req, res, next) {
    try{
        const id = req.params.id;
        const {name, date_of_birth, email, phone, gender, license_number, blood_type, specialization, department, wallet_address} = req.body;
        const result = await query(updateDoctorQuery, [name, date_of_birth, email, phone, gender, license_number, blood_type, specialization, department, wallet_address, id]);
        if (result.rowCount === 0) {
            return res.status(400).json({error:"Dokter tidak ditemukan!"})
        }
        res.status(200).json(result.rows[0]);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
}

export async function loginDoctor(req, res, next) {
    try {
        const { email, password } = req.body;
        const { rows } = await query(getDoctorByEmailQuery, [email]);
        
        if (rows.length === 0) {
            return next(createError(401, "Email atau kata sandi salah."));
        }
        
        const doctor = rows[0];
        const isPasswordCorrect = await bcrypt.compare(password, doctor.password);
        
        if (!isPasswordCorrect) {
            return next(createError(401, "Email atau kata sandi salah."));
        }

        const { password: doctorPassword, ...doctorData } = doctor;
        res.status(200).json(doctorData);
    } catch (error) {
        return next(createError(500, error.message));
    }
}