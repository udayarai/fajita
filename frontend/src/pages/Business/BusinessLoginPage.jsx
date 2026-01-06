import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { logInRestaurant } from "../../services/restaurants";
import "./Styling/businessSignUp.css";
import { useEffect } from "react";

export const BusinessLoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => { //if they go to the login page but are already signed in, get redirected to dashboard
    const token = localStorage.getItem("businessToken");

    if (token) {
      return navigate("/business");
    }
  }, [navigate]);

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const result = await logInRestaurant(email, password);

      if (!result.ok) {
        return navigate("/business/login");
      }

      const token = result.data.token;
      localStorage.setItem("businessToken", token);

      return navigate("/business");
    } catch (err) {
      console.error(err);
      return navigate("/business/login");
    }
  }

  function handleEmailChange(event) {
    setEmail(event.target.value);
  }

  function handlePasswordChange(event) {
    setPassword(event.target.value);
  }

  return (
    <div className="businessSignupContainer">
      <div className="funShape"></div>
      <section className="sectionLeft">
        <h1>Login to your business account!</h1>
        <div className="signUpForm">
          <h2 className="signupHeader">Login</h2>
          <form onSubmit={handleSubmit}>
            <input
              className="signupInput"
              placeholder="Email"
              id="email"
              type="email"
              value={email}
              onChange={handleEmailChange}
            />
            <input
              className="signupInput"
              placeholder="Password"
              id="password"
              type="password"
              value={password}
              onChange={handlePasswordChange}
            />
            <button type="submit" className="signupButton">Login</button>
          </form>
          <p>Don&apos;t have a business account? <Link to="/business/signup">Sign up</Link></p>
        </div>
      </section>
    </div>
  );
};




