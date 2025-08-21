export const createPatientTableQuery = `
    CREATE TABLE patient (
        id SERIAL PRIMARY KEY,
        name VARCHAR(50) NOT NULL,
        date_of_birth DATE NOT NULL,
        email VARCHAR(50) NOT NULL UNIQUE,
        phone VARCHAR(20) NOT NULL,
        gender VARCHAR(10) NOT NULL,
        blood_type VARCHAR(5) NOT NULL,
        address VARCHAR(50) NOT NULL,
        wallet_address text NOT NULL CHECK (wallet_address ~ '^[0-9a-zA-Z]+$'),
        password VARCHAR(255) NOT NULL
    );
`;

export const getAllPatientQuery = `
    SELECT * FROM patient
`;

export const createPatientQuery = `
    INSERT INTO patient(name, date_of_birth, email, phone, gender, blood_type, address, wallet_address, password)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    RETURNING *`;

export const getPatientQuery = `
    SELECT * FROM patient WHERE id = $1
`;

export const getPatientByEmailQuery = `
    SELECT * FROM patient WHERE email = $1
`;

export const deletePatientQuery = `
    DELETE FROM patient WHERE id = $1
`;

export const updatePatientQuery = `
    UPDATE patient
    SET
        name = COALESCE($1, name),
        date_of_birth = COALESCE($2, date_of_birth),
        email = COALESCE($3, email),
        phone = COALESCE($4, phone),
        gender = COALESCE($5, gender),
        blood_type = COALESCE($6, blood_type),
        address = COALESCE($7, address),
        wallet_address = COALESCE($8, wallet_address)
    WHERE id = $9
    RETURNING *`;