import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createRestaurant } from "../../services/restaurants";
import "../Business/Styling/BusinessSignUp.css";
import eye from "../assets/eye.png";
import hidden from "../assets/hidden.png";
import { isValid } from "../../services/validation";

export const BusinessSignupPage = () => {
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [postcode, setPostcode] = useState("");
  const [labels, setLabels] = useState([]);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [passwordChecks, setPasswordChecks] = useState({
    hasMinLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
    hasSpecialChar: false,
    passwordsMatch: false,
  });
  const navigate = useNavigate();

  useEffect(() => { //if they go to the signup page but are already signed in, get redirected to dashboard
    const token = localStorage.getItem("businessToken");

    if (token) {
      return navigate("/business");
    }
  }, [navigate]);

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
      companyName.trim() === "" ||
      email.trim() === "" ||
      password.trim() === "" ||
      confirmPassword === "" ||
      postcode.trim() === ""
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
    if (!inputsAreValid) return;

    try {
      const result = await createRestaurant(
        companyName,
        email,
        password,
        confirmPassword,
        postcode,
        labels.length > 0 && labels.split(",")
      );

      if (!result.ok) {
        const errorData = await result.json();
        setErrorMessage(
          errorData.message || "Signup failed. Please try again."
        );
        return;
      }

      const token = result.data.token;
      localStorage.setItem("businessToken", token);
      return navigate("/business");
    } catch (err) {
      console.error(err);
      setErrorMessage("An error occurred. Please try again.");
    }
  }

  const handleChange = (event, handler) => {
    handler(event.target.value);
  };

  return (
    <div className="signUpContainer businessSignupContainer">
      <div className="funShape"></div>
      <section className="sectionLeft">
        <h1 className="signUpHeader">Sign up your business:</h1>
        <div className="signUpForm">
          {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}

          <form onSubmit={handleSubmit}>
            <div>
              <input
                className="signupInput"
                placeholder="Company Name"
                id="companyName"
                type="text"
                value={companyName}
                onChange={(event) => handleChange(event, setCompanyName)}
              />
            </div>

            <input
              className="signupInput"
              placeholder="Email"
              id="email"
              type="text"
              value={email}
              onChange={(event) => handleChange(event, setEmail)}
            />

            <div className="psw-input-container">
              <input
                className="signupInput"
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => handleChange(event, setPassword)}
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
                <li
                  className={passwordChecks.hasUpperCase ? "valid" : "invalid"}
                >
                  1 uppercase letter
                </li>
                <li
                  className={passwordChecks.hasLowerCase ? "valid" : "invalid"}
                >
                  1 lowercase letter
                </li>
                <li className={passwordChecks.hasNumber ? "valid" : "invalid"}>
                  1 number
                </li>
                <li
                  className={
                    passwordChecks.hasSpecialChar ? "valid" : "invalid"
                  }
                >
                  1 special character: !@#$%^&*()_+
                </li>
                <li
                  className={passwordChecks.hasMinLength ? "valid" : "invalid"}
                >
                  8 characters or more
                </li>
                <li
                  className={
                    passwordChecks.passwordsMatch ? "valid" : "invalid"
                  }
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
                value={confirmPassword}
                onChange={(event) => handleChange(event, setConfirmPassword)}
                placeholder="Confirm Password"
                required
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
              className="signupInput"
              placeholder="Postcode"
              id="postcode"
              type="text"
              value={postcode}
              onChange={(event) => handleChange(event, setPostcode)}
            />

            <input
              className="signupInput"
              placeholder="Labels: American, Chinese, Vegan, etc..."
              id="labels"
              type="text"
              value={labels}
              onChange={(event) => handleChange(event, setLabels)}
            />

            <input
              className="signupButton"
              role="submit-button"
              id="submit"
              type="submit"
              value="Submit"
            />
          </form>
          <Link to="/business/login" className="redirectText">Already have a business account?</Link>
          -
          <Link to="/" className="redirectText">Log in as customer</Link>
        </div>
      </section>

      <div>
        <img className="phoneImage" src="/phonemenu.png" />
      </div>
    </div>
  );
};
