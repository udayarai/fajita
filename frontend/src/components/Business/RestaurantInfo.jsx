import { useEffect, useState } from "react";
import { getRestaurantInfo } from "../../services/restaurants";
import "./RestaurantInfo.css";
import { getOrderRating } from "../../services/order";
import { getUserIdFromToken } from "../../services/authentication";

export const RestaurantInfo = ({token, setToken}) => {
  const [restaurantInfo, setRestaurantInfo] = useState(null);
  const [averageRating, setAverageRating] = useState("No rating yet");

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


  useEffect(() => {
    const fetchOrderRatings = async () => {
      const id = getUserIdFromToken(token);
      const orders = await getOrderRating(id, token);

      const ratings = orders.map((o) => o.serviceRating);
      const average =
        ratings.reduce((sum, r) => sum + r, 0) / (ratings.length || 1);

      setAverageRating(average);
    }

    fetchOrderRatings();

}, [token]);

  if (restaurantInfo) {
    return (
      <div className="restaurant-details-container">
        <h2 className="restaurant-details-title">Restaurant Details</h2>
        <p>Name: {restaurantInfo.companyName}</p>
        <p>Email: {restaurantInfo.email}</p>
        <p>Postcode: {restaurantInfo.address.postcode}</p>
        <p>Rating: {averageRating}</p>
        <p>Labels: {restaurantInfo.labels.length > 0 ? restaurantInfo.labels.join(", ") : "No labels"}</p>
      </div>
    )
  }
};