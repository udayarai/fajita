import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function FindPage() {
  const [postcode, setPostcode] = useState("");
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
    <form onSubmit={handleSubmit}>
      <label htmlFor="postcode">Enter Postcode:</label>
      <input
        id="postcode"
        type="text"
        name="postcode"
        value={postcode}
        onChange={handleChange}
        placeholder="e.g. PO1 3TT"
      />
      <button type="submit" disabled={!postcode.trim()}>
        Search
      </button>
    </form>
  );
}
