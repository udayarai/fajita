import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createRestaurant } from "../../services/restaurants";
import "../Business/Styling/BusinessSignUp.css";

export const BusinessSignupPage = () => {
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [postcode, setPostcode] = useState("");
  const [labels, setLabels] = useState([]);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const result = await createRestaurant(
        companyName,
        email,
        password,
        confirmPassword,
        postcode,
        labels.split(",")
      );

      if (!result.ok) {
        return navigate("/business/signup");
      }

      const token = result.data.token;
      localStorage.setItem("businessToken", token);

      return navigate("/business");
    } catch (err) {
      console.error(err);
      return navigate("/business/signup");
    }
  }

  const handleChange = (event, handler) => {
    handler(event.target.value);
  };

  return (
    <div className="signUpContainer">
      <div className="funShape"></div>
      <section className="sectionLeft">
        <h1>Sign up your business today!</h1>
        <div className="signUpForm">
          <h2 className="signupHeader">Create a business account:</h2>
          <form onSubmit={handleSubmit}>
            <div className="name-fields">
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

            <input
              className="signupInput"
              placeholder="Password"
              id="password"
              type="password"
              value={password}
              onChange={(event) => handleChange(event, setPassword)}
            />

            <input
              className="signupInput"
              placeholder="Confirm Password"
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(event) => handleChange(event, setConfirmPassword)}
            />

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
          <Link to="/business/login">Already have an account?</Link>
        </div>
      </section>

      <div>
        <img className="phoneImage" src="/phonemenu.png" />
      </div>
    </div>
  );
};
