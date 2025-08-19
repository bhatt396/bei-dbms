import React, { useState } from "react";
import axios from "axios";
import "./Login.scss";
import { getBaseURL } from "../apiConfig";
import TokenRefresher from "../Utils/token"; 

function Login(props) {
  let [uname, setUname] = useState("");
  let [password, setPass] = useState("");
  let [error, setError] = useState("");
  let [isLoading, setIsLoading] = useState(false);

  // Adding click handler
  function handleClick() {
    if (validateInputs()) {
      setIsLoading(true);
      const user = {
        email: uname,
        password: password,
      };
      let url = `${getBaseURL()}api/users/login`;
      axios
        .post(url, { ...user })
        .then((res) => {
          console.log(res);
          if (res.data.length > 0) {
            console.log("Logged in successfully");
            sessionStorage.setItem("isUserAuthenticated", true);
            const user = res.data[0].isAdmin;
            sessionStorage.setItem("customerId", res.data[0].userId);
            sessionStorage.setItem("isAdmin", user ? true : false);
            sessionStorage.setItem("jwt_token", res.data[0].token);
            sessionStorage.setItem("jwt_refresh_token", res.data[0].refreshToken);
            TokenRefresher(res.data[0].refreshToken);
            props.setUserAuthenticatedStatus(user ? true : false, res.data[0].userId);
          } else {
            console.log("User not available");
            setError("Invalid credentials. Please try again.");
          }
        })
        .catch((err) => {
          console.log(err);
          console.log("error");
          setError("Login failed. Please check your credentials and try again.");
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  }

  // Function to validate email format
  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  // Function to validate password length
  function validatePassword(password) {
    return password.length >= 6;
  }

  // Function to validate inputs
  function validateInputs() {
    if (!validateEmail(uname)) {
      setError("Please provide a valid email address.");
      return false;
    } else if (!validatePassword(password)) {
      setError("Password must be at least 6 characters long.");
      return false;
    }
    setError("");
    return true;
  }

  // Function to handle changes in email input
  function changeName(event) {
    setUname(event.target.value);
    if (error) setError(""); // Clear error when user types
  }

  // Function to handle changes in password input
  function changePass(event) {
    setPass(event.target.value);
    if (error) setError(""); // Clear error when user types
  }

  return (
    <div className="login-container">
      <div className="login-header">
        <h2>Welcome Back! 👋</h2>
        <p>Sign in to your account to continue shopping</p>
      </div>
      
      <form onSubmit={(e) => { e.preventDefault(); handleClick(); }} className="login-form">
        <div className="form-group">
          <label className="form-label" htmlFor="email">
            📧 Email Address
          </label>
          <input
            id="email"
            type="email"
            className="form-input"
            value={uname}
            onChange={changeName}
            placeholder="Enter your email"
            required
          />
        </div>
        
        <div className="form-group">
          <label className="form-label" htmlFor="password">
            🔒 Password
          </label>
          <input
            id="password"
            type="password"
            className="form-input"
            value={password}
            onChange={changePass}
            placeholder="Enter your password"
            required
          />
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <button 
          type="submit" 
          className={`submit-btn ${isLoading ? 'loading' : ''}`}
          disabled={isLoading}
        >
          {isLoading ? 'Signing In...' : '🚀 Sign In'}
        </button>
      </form>
      
      <div className="login-footer">
        <div className="switch-link" onClick={() => props.navigateToRegisterPage()}>
          🆕 New to BeiPasal? Create an account
        </div>
      </div>
    </div>
  );
}

export default Login;
