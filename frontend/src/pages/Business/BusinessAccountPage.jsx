import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRestaurantInfo } from "../../services/restaurants";
import { updateRestaurantInfo } from "../../services/restaurants";
import "./Styling/BusinessAccount.css";

export function BusinessAccountPage() {
  const [token, setToken] = useState(localStorage.getItem("businessToken"));
  const [errorMessage, setErrorMessage] = useState(null);
  const [restaurantInfo, setRestaurantInfo] = useState({});
  const [password, setPassword] = useState(""); //password works differently because it's not fetched from info
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      localStorage.setItem("businessToken", token);
    } else {
      localStorage.removeItem("businessToken");
      return navigate("/business/login");
    }
  }, [token, navigate]);

  useEffect(() => {
    const fetchRestaurantInfo = async () => {
      const response = await getRestaurantInfo(token);
      if (!response.ok) {
        return setToken(null);
      }

      const restaurantDetails = response.data.restaurant;
      restaurantDetails.labels = restaurantDetails.labels.join(",");
      restaurantDetails.postcode = restaurantDetails.address.postcode;
      delete restaurantDetails.rating; //rating can't be changed so don't need it
      delete restaurantDetails.location;
      delete restaurantDetails.address;
      setRestaurantInfo(restaurantDetails);
    };

    fetchRestaurantInfo();
  }, [token]);

  const updateInfo = (event, item) => {
    const newRestaurantDetails = {...restaurantInfo};
    newRestaurantDetails[item] = event.target.value;
    setRestaurantInfo(newRestaurantDetails);
  };

  const handleUpdateAccount = async (e) => {
    e.preventDefault();
    setErrorMessage(null);
    let fullRestaurantInfo = {...restaurantInfo};

    if (password) {
      fullRestaurantInfo = {...restaurantInfo, password}
    }

    const response = await updateRestaurantInfo(token, fullRestaurantInfo);

    if (!response.ok) {
      if (response.status === 401) { //JWT token has expired
        return setToken(null);
      } 
      return setErrorMessage(response.error);
    }

    if (response.status === 200) { //backend sends 200 if no changes are made, and 201 if changes were made
      return setErrorMessage("No changes were made");
    }

    setPassword("");
    alert("Your account was updated!");
  };

  return (
    <div className="business-account-page">
      <div className="business-account-card">
        <h2 className="business-account-title">Update Account</h2>
        <form autoComplete="off" className="business-update-form" onSubmit={handleUpdateAccount}>
          <label htmlFor="companyName">Company Name: </label>
          <input
            id="companyName"
            type="text"
            value={restaurantInfo.companyName || ""}
            onChange={e => updateInfo(e, "companyName")}
          />
          <label htmlFor="email">Email: </label>
          <input
            id="email"
            type="email"
            value={restaurantInfo.email || ""}
            onChange={e => updateInfo(e, "email")}
          />
          <label htmlFor="password">Password: </label>
          <input
            id="password"
            type="password"
            value={password}
            placeholder="Update password"
            onChange={e => setPassword(e.target.value)}
            autoComplete="new-password"
          />
          <label htmlFor="postcode">Postcode: </label>
          <input
            id="postcode"
            type="text"
            value={restaurantInfo.postcode || ""}
            onChange={e => updateInfo(e, "postcode")}
          />
          <label htmlFor="description">Description: </label>
          <input
            id="description"
            type="text"
            value={restaurantInfo.description || ""}
            onChange={e => updateInfo(e, "description")}
          />
          <label htmlFor="labels">Labels: </label>
          <input
            id="labels"
            type="text"
            value={restaurantInfo.labels || ""}
            onChange={e => updateInfo(e, "labels")}
          />
          <label htmlFor="image">Image: </label>
          <input
            id="image"
            type="text"
            value={restaurantInfo.image || ""}
            onChange={e => updateInfo(e, "image")}
          />
          {errorMessage && <p className="error-message">{errorMessage}</p>}
          <button type="submit" className="update-submit-button">Update Account</button>
        </form>
      </div>
    </div>
  );
}

export default BusinessAccountPage;
