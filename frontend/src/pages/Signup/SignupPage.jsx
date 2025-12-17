import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { signup } from "../../services/authentication";

export function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await signup(email, password, confirmPassword, firstName, lastName);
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
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>

        <label htmlFor="first-name">First Name:</label>
        <input
        id="first-name"
        type="text"
        value={firstName}
        onChange={handleFirstName}
        />

        <label htmlFor="last-name">Last Name:</label>
        <input
        id="last-name"
        type="text"
        value={lastName}
        onChange={handleLastName}
        />
        
        <label htmlFor="email">Email:</label>
        <input
          id="email"
          type="text"
          value={email}
          onChange={handleEmailChange}
        />
        <label htmlFor="password">Password:</label>
        <input
          placeholder="Password"
          id="password"
          type="password"
          value={password}
          onChange={handlePasswordChange}
        />

        <label htmlFor="confirm-password">Confirm Password:</label>
        <input
          placeholder="confirm-password"
          id="confirm-password"
          type="confirm-password"
          value={password}
          onChange={handleConfirmPassword}
        />
        
        <input role="submit-button" id="submit" type="submit" value="Submit" />
      </form>
    </>
  );
}
