import pkg from "pg";
const { Pool } = pkg;

export const pool = new Pool({
    user:"<your_username",
    host:"localhost",
    database:"todo_app",
    password:"<your_passwd>",
    port:5432,      
});

pool.on("connect", () => {
    console.log("Connected to the database");});

pool.on("error", (err) => {
    console.error("Unexpected error on idle client", err);
    process.exit(-1);});