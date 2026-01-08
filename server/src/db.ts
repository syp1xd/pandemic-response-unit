import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 100, // Increase pool size to handle more concurrent connections
});

export const getDbClient = async () => {
    return await pool.connect();
};
