import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import eye from "../assets/eye.png";
import hidden from "../assets/hidden.png";
import { signup } from "../../services/authentication";
import { isValid } from "../../services/validation";
import "./SignupPage.css";

export function SignupPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate();
  const [passwordChecks, setPasswordChecks] = useState({
    hasMinLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
    hasSpecialChar: false,
    passwordMatch: false,
  });
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  useEffect(() => {
    const hasMinLength = password.length >= 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*()_+]/.test(password);
    const passwordsMatch = password === confirmPassword && password !== "";

    setPasswordChecks({
      hasMinLength,
      hasUpperCase,
      hasLowerCase,
      hasNumber,
      hasSpecialChar,
      passwordsMatch,
    });
  }, [password, confirmPassword]);

  function validationCheck() {
    if (
      firstName.trim() === "" ||
      lastName.trim() === "" ||
      email.trim() === "" ||
      password.trim() === "" ||
      confirmPassword === ""
    ) {
      setErrorMessage("All fields must be filled");
      return false;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match");
      return false;
    }

    if (!isValid(password)) {
      setErrorMessage(
        "Password must be at least 8 characters long and include: 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character: !@#$%^&*()_+"
      );
      return false;
    }

    return true;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const inputsAreValid = validationCheck();

    if (inputsAreValid) {
      const response = await signup(
        firstName,
        lastName,
        email,
        password,
        confirmPassword
      );
      const body = await response.json();

      if (!response.ok) {
        setErrorMessage(body.message);
        return;
      }

      const token = body.token;
      localStorage.setItem("token", token);
      navigate(from, { replace: true });
    }
  }

  function handleFirstName(event) {
    setFirstName(event.target.value);
  }

  function handleLastName(event) {
    setLastName(event.target.value);
  }

  function handleEmailChange(event) {
    setEmail(event.target.value);
  }

  return (
    <>
      <h1 className="title">FAJITA</h1>
      <div className="signupContainer">
        <h3 className="signupHeader">Create Account</h3>
        <form onSubmit={handleSubmit}>
          <div className="name-fields">
            <input
              className="signupInput firstName"
              id="first-name"
              type="text"
              value={firstName}
              required
              placeholder="John"
              onChange={handleFirstName}
            />
            <input
              className="signupInput lastName"
              id="last-name"
              type="text"
              value={lastName}
              placeholder="Smith"
              required
              onChange={handleLastName}
            />
          </div>

          <input
            className="signupInput"
            id="email"
            type="text"
            value={email}
            placeholder="name@example.com"
            required
            onChange={handleEmailChange}
          />

          <div className="psw-input-container">
            <input
              className="signupInput"
              id="password"
              type={showPassword ? "text" : "password"}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              <img
                src={showPassword ? eye : hidden}
                alt={showPassword ? "Hide password" : "Show password"}
                style={{ width: "15px", height: "15px" }}
              />
            </button>
          </div>

          <div className="password-req">
            <p>Password must contain:</p>
            <ul>
              <li className={passwordChecks.hasUpperCase ? "valid" : "invalid"}>
                1 uppercase letter
              </li>
              <li className={passwordChecks.hasLowerCase ? "valid" : "invalid"}>
                1 lowercase letter
              </li>
              <li className={passwordChecks.hasNumber ? "valid" : "invalid"}>
                1 number
              </li>
              <li
                className={passwordChecks.hasSpecialChar ? "valid" : "invalid"}
              >
                1 special character: !@#$%^&*()_+
              </li>
              <li className={passwordChecks.hasMinLength ? "valid" : "invalid"}>
                8 characters or more
              </li>
              <li
                className={passwordChecks.passwordsMatch ? "valid" : "invalid"}
              >
                Passwords match
              </li>
            </ul>
          </div>

          <div className="psw-input-container">
            <input
              className="signupInput"
              id="confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm Password"
              required
              value={confirmPassword}
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              aria-label={
                showConfirmPassword ? "Hide password" : "Show password"
              }
            >
              <img
                src={showConfirmPassword ? eye : hidden}
                alt={showConfirmPassword ? "Hide password" : "Show password"}
                style={{ width: "15px", height: "15px" }}
              />
            </button>
          </div>

          <input
            className="loginButton"
            role="submit-button"
            id="submit"
            type="submit"
            value="Submit"
          />
        </form>
        <div className="signUpContainer">
          <span className="signUpLink">
            Already have an account? <a href="/login">Log in</a>
          </span>
        </div>
        {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
      </div>
    </>
  );
}
