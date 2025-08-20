import React, { useState } from "react";
import axios from "axios";
import { getBaseURL } from "../apiConfig";
import "./Register.scss";

function Register(props) {
  let [email, setEmail] = useState("");
  let [fname, setFname] = useState("");
  let [lname, setLname] = useState("");
  let [pass, setPass] = useState("");
  const [isAdmin, setAdmin] = useState("0");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleUserRegistration = (e) => {
    e.preventDefault();
    if (validateInputs()) {
      setIsLoading(true);
      const newUser = {
        email: email,
        password: pass,
        isAdmin: isAdmin,
        fname: fname,
        lname: lname,
      };

      let url = `${getBaseURL()}api/users/register`;
      console.log("url", url);
      axios
        .post(url, { ...newUser })
        .then((res) => {
          console.log("res", res);
          if (res.data != null) {
            sessionStorage.setItem("isUserAuthenticated", "true");
            console.log("User registered successfully");
            props.navigateToLoginPage();
          }
        })
        .catch((err) => {
          console.log("Sorry unable to add new user");
          setError("Registration failed. Please try again.");
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  };

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validatePassword = (password) => {
    return password.length >= 6;
  };

  const validateInputs = () => {
    if (!validateEmail(email)) {
      setError("Please provide a valid email address.");
      return false;
    } else if (fname.trim() === "") {
      setError("Please provide your first name.");
      return false;
    } else if (lname.trim() === "") {
      setError("Please provide your last name.");
      return false;
    } else if (!validatePassword(pass)) {
      setError("Password must be at least 6 characters long.");
      return false;
    }
    setError("");
    return true;
  };

  const updateAdmin = (adminValue) => {
    setAdmin(adminValue);
  };

  const clearError = () => {
    if (error) setError("");
  };

  return (
    <div className="register-container">
      <div className="register-header">
        <h2>Join BeiPasal! 🎉</h2>
        <p>Create your account and start shopping today</p>
      </div>
      
      <form onSubmit={handleUserRegistration} className="register-form">
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="fname">
              👤 First Name
            </label>
            <input
              id="fname"
              type="text"
              className="form-input"
              value={fname}
              onChange={(e) => { setFname(e.target.value); clearError(); }}
              placeholder="Enter your first name"
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label" htmlFor="lname">
              👤 Last Name
            </label>
            <input
              id="lname"
              type="text"
              className="form-input"
              value={lname}
              onChange={(e) => { setLname(e.target.value); clearError(); }}
              placeholder="Enter your last name"
              required
            />
          </div>
        </div>
        
        <div className="form-group">
          <label className="form-label" htmlFor="email">
            📧 Email Address
          </label>
          <input
            id="email"
            type="email"
            className="form-input"
            value={email}
            onChange={(e) => { setEmail(e.target.value); clearError(); }}
            placeholder="Enter your email address"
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
            value={pass}
            onChange={(e) => { setPass(e.target.value); clearError(); }}
            placeholder="Create a strong password"
            required
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">👑 Account Type</label>
          <div className="role-selector">
            <label className="role-option">
              <input
                type="radio"
                name="role"
                value="0"
                checked={isAdmin === "0"}
                onChange={() => updateAdmin("0")}
                className="role-radio"
              />
              <span className="role-label">
                <span className="role-icon">🛒</span>
                Customer
              </span>
            </label>
            
            <label className="role-option">
              <input
                type="radio"
                name="role"
                value="1"
                checked={isAdmin === "1"}
                onChange={() => updateAdmin("1")}
                className="role-radio"
              />
              <span className="role-label">
                <span className="role-icon">👑</span>
                Admin
              </span>
            </label>
          </div>
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <button 
          type="submit" 
          className={`submit-btn ${isLoading ? 'loading' : ''}`}
          disabled={isLoading}
        >
          {isLoading ? 'Creating Account...' : '🚀 Create Account'}
        </button>
      </form>
      
      <div className="register-footer">
        <div className="switch-link" onClick={() => props.navigateToLoginPage()}>
          🔐 Already have an account? Sign in here
        </div>
      </div>
    </div>
  );
}

export default Register;
