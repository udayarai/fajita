import { Link } from "react-router-dom";
import { getRestaurants } from "../../services/restaurants";
import { useEffect, useState } from "react";
import RestaurantCard from "../../components/RestaurantCard";

export function HomePage() {
  const [restaurants, setRestaurants] = useState([]);

  const loadRestaurants = async () => {
    try {
      const response = await getRestaurants();
      setRestaurants(response?.data?.restaurants);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadRestaurants();
  }, []);

  return (
    <div>
      {restaurants.map((restaurant) => (
        <RestaurantCard key={restaurant._id} restaurant={restaurant} />
      ))}
    </div>
  );
}

//** MUST */
// resturant page
// a resturant card component that displays the name, image
// if you click the card, you can go to the resturant page
