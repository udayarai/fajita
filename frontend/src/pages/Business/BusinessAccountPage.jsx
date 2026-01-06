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
      console.log(restaurantDetails);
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
    <div>
      <h2>Update Account</h2>
      <form autoComplete="off" className="update-form" onSubmit={handleUpdateAccount}>
        <label htmlFor="companyName">Company Name: </label>
        <input
          id="companyName"
          type="text"
          value={restaurantInfo.companyName || ""}
          onChange={e => updateInfo(e, "companyName")}
        />
        <h2>Email</h2>
        <label htmlFor="email">Email: </label>
        <input
          id="email"
          type="email"
          value={restaurantInfo.email || ""}
          onChange={e => updateInfo(e, "email")}
        />
        <h2>Password</h2>
        <label htmlFor="password">Password: </label>
        <input
          id="password"
          type="password"
          value={password}
          placeholder="Update password"
          onChange={e => setPassword(e.target.value)}
          autoComplete="new-password"
        />
        <h2>Postcode</h2>
        <label htmlFor="postcode">Postcode: </label>
        <input
          id="postcode"
          type="text"
          value={restaurantInfo.postcode || ""}
          onChange={e => updateInfo(e, "postcode")}
        />
        <h2>Description</h2>
        <label htmlFor="description">Description: </label>
        <input
          id="description"
          type="text"
          value={restaurantInfo.description || ""}
          onChange={e => updateInfo(e, "description")}
        />
        <h2>Labels</h2>
        <label htmlFor="labels">Labels: </label>
        <input
          id="labels"
          type="text"
          value={restaurantInfo.labels || ""}
          onChange={e => updateInfo(e, "labels")}
        />
        <h2>Image</h2>
        <label htmlFor="image">Image: </label>
        <input
          id="image"
          type="text"
          value={restaurantInfo.image || ""}
          onChange={e => updateInfo(e, "image")}
        />
        {errorMessage && <p className="error-message">{errorMessage}</p>}
        <input type="submit" value="Update Account" className="update-submit-button"/>
      </form>
    </div>
  );
}

export default BusinessAccountPage;
