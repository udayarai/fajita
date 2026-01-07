import { useEffect, useState } from "react";
import { getRestaurantInfo } from "../../services/restaurants";
import "./RestaurantInfo.css";

export const RestaurantInfo = ({token, setToken}) => {
  const [restaurantInfo, setRestaurantInfo] = useState(null);

  useEffect(() => {
    const fetchRestaurantInfo = async () => {
      const result = await getRestaurantInfo(token);

      if (!result.ok) {
        return setToken(null); //removes token and redirects to login
      }

      const newToken = result.data.token;
      setToken(newToken);
      setRestaurantInfo(result.data.restaurant);
    };

    fetchRestaurantInfo();
  }, [token, setToken]);

  if (restaurantInfo) {
    return (
      <div className="restaurant-details-container">
        <h2 className="restaurant-details-title">Restaurant Details</h2>
        <p>Name: {restaurantInfo.companyName}</p>
        <p>Email: {restaurantInfo.email}</p>
        <p>Postcode: {restaurantInfo.address.postcode}</p>
        <p>Rating: {restaurantInfo.rating || "No rating yet"}</p>
        <p>Labels: {restaurantInfo.labels.length > 0 ? restaurantInfo.labels.join(", ") : "No labels"}</p>
      </div>
    )
  }
};