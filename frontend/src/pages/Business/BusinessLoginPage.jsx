import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { logInRestaurant } from "../../services/restaurants";

export const BusinessLoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const result = await logInRestaurant(email, password);

      if (!result.ok) {
        return navigate("/business/login");
      }

      const token = result.data.token;
      localStorage.setItem("businessToken", token);

      return navigate("/business/dashboard");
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
    <>
      <h2>Business Login</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email:</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={handleEmailChange}
        />
        <label htmlFor="password">Password:</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={handlePasswordChange}
        />
        <input role="submit-button" id="submit" type="submit" value="Login" />
      </form>
      <Link to="/business/signup">{"Don't have a business account?"}</Link>
    </>
  );
};




