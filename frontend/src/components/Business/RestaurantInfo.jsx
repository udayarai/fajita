import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRestaurantInfo } from "../../services/restaurants";

export const RestaurantInfo = ({token, setToken}) => {
  const [restaurantInfo, setRestaurantInfo] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRestaurantInfo = async () => {
      const result = await getRestaurantInfo(token);

      if (!result.ok) {
        return navigate("/business/login");
      }

      const newToken = result.data.token;
      setToken(newToken);
      setRestaurantInfo(result.data.restaurant);
    };

    fetchRestaurantInfo();
  }, []);

  if (restaurantInfo) {
    console.log(restaurantInfo.labels);
    return (
      <div>
        <h3>Restaurant Details</h3>
        <p>Name: {restaurantInfo.companyName}</p>
        <p>Email: {restaurantInfo.email}</p>
        <p>Address: {restaurantInfo.address}</p>
        <p>Rating: {restaurantInfo.rating || "No rating yet"}</p>
        <p>Labels: {restaurantInfo.labels.length > 0 ? restaurantInfo.labels.join(", ") : "No labels"}</p>
      </div>
    )
  }
};