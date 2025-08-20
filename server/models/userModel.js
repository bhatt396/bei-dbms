// userModel.js

const pool = require("../database/connection");
const bcrypt = require('bcryptjs');
const { generateAccessAndRefreshToken, refreshToken } = require('../utils/token'); 


exports.register = async (email, password, isAdmin, fname, lname) => {
  try {
    console.log("email", email);
    // First, check if the user with the provided email already exists
    const [results] = await pool.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );
    
    console.log("results", results);
    console.log("no similar emails");
    
    if (results.length > 0) {
      // User with this email already exists
      throw new Error("User already exists");
    } else {
      // User does not exist, proceed with registration
      // Hash the password before storing it
      const hashedPassword = await bcrypt.hash(password, 10);
      
      // Truncate hashed password to fit into VARCHAR(15) column
      // const truncatedHashedPassword = hashedPassword.substring(0, 15);
      const [result] = await pool.query(
        "INSERT INTO users (email, password, isAdmin, fname, lname) VALUES (?,?,?,?,?);",
        [email, hashedPassword, isAdmin, fname, lname]
      );
      
      return result;
    }
  } catch (error) {
    throw error;
  }
};


exports.login = async (email, password) => {
  try {
    const [result] = await pool.query(
      "SELECT userId, password, isAdmin FROM users WHERE email = ?;",
      [email]
    );
    
    if (result.length === 0) {
      // No user found with the provided email
      throw new Error("Invalid email or password");
    } else {
      const storedHashedPassword = result[0].password;
      // Compare the provided password with the stored hashed password
      const isMatch = await bcrypt.compare(password, storedHashedPassword);
      
      if (!isMatch) {
        // Passwords do not match
        throw new Error("Invalid email or password");
      } else {
        // Passwords match, authenticate the user
        let userData = {
          userId: result[0].userId,
          isAdmin: result[0].isAdmin,
        }
        const {token, refreshToken} = generateAccessAndRefreshToken(userData);
        userData.token = token;
        // if refresh token gives cros error avoid passing refresh token in cookies & pass as nrml param
        userData.refreshToken = refreshToken;

        // res.cookie('jwt', refreshToken, {
        //     httpOnly: true,
        //     sameSite: 'None', secure: true,
        //     maxAge: 24 * 60 * 60 * 1000
        // });

        let response = [userData]
        return response;
      }
    }
  } catch (error) {
    throw error;
  }
};


