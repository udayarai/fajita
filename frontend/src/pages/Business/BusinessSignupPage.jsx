import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {createRestaurant} from "../../services/restaurants";

export const BusinessSignupPage = () => {
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [address, setAddress] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const result = await createRestaurant(companyName, email, password, confirmPassword, address);

      if (!result.ok) {
        return navigate("/business/signup");
      }

      const token = result.data.token;
      localStorage.setItem("token", token);

      return navigate("/business/dashboard");
    } catch (err) {
      console.error(err);
      return navigate("/business/signup");
    }
  }

  const handleChange = (event, handler) => {
    handler(event.target.value)
  }

  return (
    <>
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="companyName">Company Name:</label>
        <input
          id="companyName"
          type="text"
          value={companyName}
          onChange={(event) => handleChange(event, setCompanyName)}
        />
        <label htmlFor="email">Email:</label>
        <input
          id="email"
          type="text"
          value={email}
          onChange={(event) => handleChange(event, setEmail)}
        />
        <label htmlFor="password">Password:</label>
        <input
          placeholder="Password"
          id="password"
          type="password"
          value={password}
          onChange={(event) => handleChange(event, setPassword)}
        />
        <label htmlFor="confirmPassword">Confirm Password:</label>
        <input
          placeholder="Confirm Password"
          id="confirmPassword"
          type="password"
          value={confirmPassword}
          onChange={(event) => handleChange(event, setConfirmPassword)}
        />
        <label htmlFor="address">Address:</label>
        <input
          placeholder="Postcode"
          id="address"
          type="text"
          value={address}
          onChange={(event) => handleChange(event, setAddress)}
        />
        <input role="submit-button" id="submit" type="submit" value="Submit" />
      </form>
      <Link to="/business/login">Already have an account?</Link>
    </>
  );
}
