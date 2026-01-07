import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { login } from "../../services/authentication";
import eye from "../assets/eye.png";
import hidden from "../assets/hidden.png";
import "./LoginPage.css";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  async function handleSubmit(event) {
    event.preventDefault();

    if (email.trim() === "" || password.trim() === "") {
      setErrorMessage("All fields must be filled");
    } else {
      const response = await login(email, password);
      const body = await response.json();

      if (!response.ok) {
        setErrorMessage(body.message);
        return;
      }

      const token = body.token;
      localStorage.setItem("token", token);
      // need page route for after login
      window.dispatchEvent(new Event("login"));
      navigate(from, { replace: true });
    }
  }

  function handleEmailChange(event) {
    setEmail(event.target.value);
  }

  return (
    <>
    <div className="logInPageContainer">
      <div className="loginContainer">
        <h3 className="loginTitle">Log in</h3>
        <form onSubmit={handleSubmit}>
          <input
            className="loginInput"
            id="email"
            type="text"
            value={email}
            onChange={handleEmailChange}
            placeholder="Email"
            required
          />

          <div className="psw-input-container">
            <input
              className="loginInput"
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
            Need an account?{" "}
            <Link to="/signup" state={{ from: location.state?.from }}>
              Sign up
            </Link>
          </span>
        </div>
        {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
      </div>
            </div>
    </>
  );
}
