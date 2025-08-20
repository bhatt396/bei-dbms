// database/connection.js
const mysql2 = require("mysql2");
require("dotenv").config();

let connectionParams;

// Decide whether to use local or server DB
const useLocalhost = process.env.USE_LOCALHOST === "true";

if (useLocalhost) {
  console.log("Connecting to local MySQL...");
  connectionParams = {
    user: "root",
    host: "localhost",
    password: "Sagar@12345",
    database: "e_commerce",
  };
} else {
  console.log("Connecting to remote MySQL...");
  connectionParams = {
    user: process.env.DB_SERVER_USER,
    host: process.env.DB_SERVER_HOST,
    password: process.env.DB_SERVER_PASSWORD,
    database: process.env.DB_SERVER_DATABASE,
  };
}

console.log(connectionParams);
// Create a pool (better than single connection for apps)
const pool = mysql2.createPool(connectionParams);

// Test connection
pool.getConnection((err, connection) => {
  if (err) {
    console.error("❌ DB Connection Failed:", err.message);
  } else {
    console.log("✅ DB Connection Successful!");
    connection.release(); // release back to pool
  }
});

module.exports = pool.promise(); 