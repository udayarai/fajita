import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./FindPage.css";

export function FindPage() {
  const [postcode, setPostcode] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(Boolean(localStorage.getItem("token")));
  const navigate = useNavigate();

  useEffect(() => {
    const savedPostcode = localStorage.getItem('savedPostcode');
    if (savedPostcode) {
      setPostcode(savedPostcode);
      const cleanedPostcode = savedPostcode.trim().toUpperCase().replace(/\s+/g, "");
      if (cleanedPostcode) {
        navigate(`/restaurants/${encodeURIComponent(cleanedPostcode)}`);
      }
    }
  }, [navigate]);

  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(Boolean(localStorage.getItem("token")));
    };

    window.addEventListener("focus", checkLogin);

    return () => {
      window.removeEventListener("focus", checkLogin);
    };
  }, []);

  useEffect(() => {
    const updateLoginState = () => {
      setIsLoggedIn(Boolean(localStorage.getItem("token")));
    };

    window.addEventListener("login", updateLoginState);
    window.addEventListener("logout", updateLoginState);

    return () => {
      window.removeEventListener("login", updateLoginState);
      window.removeEventListener("logout", updateLoginState);
    };
  }, []);

  const handleChange = (e) => {
    const inputEl = e.target;
    setPostcode(inputEl.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanedPostcode = postcode.trim().toUpperCase().replace(/\s+/g, "");
    if (!cleanedPostcode) return;
    
    localStorage.setItem('savedPostcode', cleanedPostcode);
    
    navigate(`/restaurants/${encodeURIComponent(cleanedPostcode)}`);
  };

  return (
    <form className="postcode-form" onSubmit={handleSubmit}>
      <label className="postcode-label" htmlFor="postcode">Enter a postcode to see what we deliver:</label>
      <input
        className="postcode-input"
        id="postcode"
        type="text"
        name="postcode"
        value={postcode}
        onChange={handleChange}
        placeholder="e.g. PO1 3TT"
      />
      <button className="postcode-button" type="submit" disabled={!postcode.trim()}>
        Search
      </button>

      {!isLoggedIn && (
        <span>
        <a href="/login" className="postcode-login">Log in </a>
        for your recent address.
      </span>
      )}
      
    </form>
  );
}
