//imports
import pg from "pg";
import dotenv from "dotenv";

//config dotenv
dotenv.config();

//store connectionString
const dbConnectionString = process.env.DATABASE_URL


export const db = new pg.Pool({
    connectionString : dbConnectionString
})