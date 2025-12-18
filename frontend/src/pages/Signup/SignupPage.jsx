import { useState } from "react";
import { useNavigate } from "react-router-dom";
import eye from "../assets/eye.png";
import hidden from "../assets/hidden.png";
import { signup } from "../../services/authentication";
import "./SignupPage.css";

export function SignupPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await signup(firstName,lastName,email, password, confirmPassword);
      navigate("/login"); 
    } catch (err) {
      console.error(err);
      navigate("/signup");
    }
  }

  
  function handleFirstName(event){
    setFirstName(event.target.value)
  }

  function handleLastName(event){
    setLastName(event.target.value)
  }

  function handleEmailChange(event) {
    setEmail(event.target.value);
  }

  function handlePasswordChange(event) {
    setPassword(event.target.value);
  }

  function handleConfirmPassword(event){
    setConfirmPassword(event.target.value)
  }
  

  return (
    <>
      <h1 className="title">FAJITA</h1>
      <div className="signupContainer">
          <h3 className="signupHeader">Create Account</h3>
          <form onSubmit={handleSubmit}>



          <div className="name-fields">
            <input className="signupInput firstName"
              id="first-name"
              type="text"
              value={firstName}
              required
              placeholder="John"
              onChange={handleFirstName}
            />
            <input className="signupInput lastName"
              id="last-name"
              type="text"
              value={lastName}
              placeholder="Smith"
              required
              onChange={handleLastName}
            />
          </div>
          

          <input className="signupInput"
            id="email"
            type="text"
            value={email}
            placeholder="name@example.com"
            required
            onChange={handleEmailChange}
          />

          <div className="psw-input-container">
            <input className="signupInput"
              id="password"
              type={showPassword ? "text" : "password"}
              onChange={handlePasswordChange}
              placeholder="Password"
              required
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
            <img 
              src={showPassword ? eye : hidden} 
              alt={showPassword ? 'Hide password' : 'Show password'}
              style={{ width: '15px', height: '15px' }} 
            />
            </button>
          </div>

          <div className="psw-input-container">
            <input className="signupInput"
              id="confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              onChange={handleConfirmPassword}
              placeholder="Confirm Password"
              required
              value={confirmPassword}
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
            >
            <img 
              src={showConfirmPassword ? eye : hidden} 
              alt={showConfirmPassword ? 'Hide password' : 'Show password'}
              style={{ width: '15px', height: '15px' }} 
            />
            </button>
          </div>
          
          <input className="loginButton" role="submit-button" id="submit" type="submit" value="Submit" />
        </form>
        <div className="signUpContainer">
          <span className="signUpLink">Already have an account? <a href="/login">Log in</a></span>
        </div>
      </div>
    </>
  );
}
