const mysql2 = require("mysql2");
require("dotenv").config();

let connectionParams;

// Decide whether to use local or server DB
const useLocalhost = process.env.USE_LOCALHOST === "true";

if (useLocalhost) {
  console.log("Connecting to local MySQL...");
  connectionParams = {
    user: "bhaskar",
    host: "localhost",
    password: "password123",
    database: "bei_dbms",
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

// Create a pool
const pool = mysql2.createPool(connectionParams);

// Test connection
pool.getConnection((err, connection) => {
  if (err) {
    console.error("❌ DB Connection Failed:", err.message);
  } else {
    console.log("✅ DB Connection Successful!");
    connection.release();
  }
});

module.exports = pool.promise();
