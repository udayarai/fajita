import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { signup } from "../../services/authentication";

export function SignupPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>

        <label htmlFor="first-name">First Name:</label>
        <input
        id="first-name"
        type="text"
        value={firstName}
        required
        placeholder="John"
        onChange={handleFirstName}
        />

        <label htmlFor="last-name">Last Name:</label>
        <input
        id="last-name"
        type="text"
        value={lastName}
        placeholder="Smith"
        required
        onChange={handleLastName}
        />
        
        <label htmlFor="email">Email:</label>
        <input
          id="email"
          type="text"
          value={email}
          placeholder="name@example.com"
          required
          onChange={handleEmailChange}
        />
        <label htmlFor="password">Password:</label>
        <input
          id="password"
          type="password"
          minLength={8}
          value={password}
          required
          placeholder="8+ characters"
          onChange={handlePasswordChange}
        />

        <label htmlFor="confirm-password">Confirm Password:</label>
        <input
          id="confirm-password"
          type="password"
          minLength={8}
          value={confirmPassword}
          required
          placeholder="Re-enter Password"
          onChange={handleConfirmPassword}
        />
        
        <input role="submit-button" id="submit" type="submit" value="Submit" />
      </form>
    </>
  );
}
