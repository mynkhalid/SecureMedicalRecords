export const createDoctorTableQuery = `
    CREATE TABLE doctor (
        id SERIAL PRIMARY KEY,
        name VARCHAR(50) NOT NULL,
        date_of_birth DATE NOT NULL,
        email VARCHAR(50) NOT NULL UNIQUE,
        phone VARCHAR(20) NOT NULL,
        gender VARCHAR(10) NOT NULL,
        license_number VARCHAR(50) NOT NULL,
        blood_type VARCHAR(5) NOT NULL,
        specialization VARCHAR(20) NOT NULL,
        department VARCHAR(20) NOT NULL,
        wallet_address TEXT NOT NULL CHECK (wallet_address ~ '^[0-9a-zA-Z]+$'),
        password TEXT NOT NULL
    );
`;

export const getAllDoctorQuery = `
    SELECT * FROM doctor
`;

export const createDoctorQuery = `
    INSERT INTO doctor(name, date_of_birth, email, phone, gender, license_number, blood_type, specialization, department, wallet_address, password)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
    RETURNING *`;

export const getDoctorQuery = `
    SELECT * FROM doctor WHERE id = $1
`;

export const getDoctorByEmailQuery = `
    SELECT * FROM doctor WHERE email = $1
`;

export const deleteDoctorQuery = `
    DELETE FROM doctor WHERE id = $1
`;

export const updateDoctorQuery = `
    UPDATE doctor
    SET
        name = COALESCE($1, name),
        date_of_birth = COALESCE($2, date_of_birth),
        email = COALESCE($3, email),
        phone = COALESCE($4, phone),
        gender = COALESCE($5, gender),
        license_number = COALESCE($6, license_number),
        blood_type = COALESCE($7, blood_type),
        specialization = COALESCE($8, specialization),
        department = COALESCE($9, department),
        wallet_address = COALESCE($10, wallet_address)
    WHERE id = $11
    RETURNING *`;