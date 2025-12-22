import { Link } from "react-router-dom";
import { getRestaurants } from "../../services/restaurants";
import { useEffect, useState } from "react";
import RestaurantCard from "../../components/RestaurantCard";

export function HomePage() {
  const [restaurants, setRestaurants] = useState([]);
  const [label, setSelectLabel] = useState(null)

  const loadRestaurants = async () => {
    try {
      const response = await getRestaurants();
      setRestaurants(response?.data?.restaurants || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadRestaurants();
  }, []);

  const allLabels = [
    ...new Set(restaurants.flatMap(r => r.labels || []))
  ];

  const filteredRestaurants = 
  label ? restaurants.filter(r => r.labels?.includes(label)): restaurants;

  return (
    <div>
      <ul>
        {allLabels.map(label => (
          <li key={label}>
            <button onClick={() => setSelectLabel(label)}>{label}</button>
          </li>
        ))}
      </ul>
      {filteredRestaurants.map((restaurant) => (
        <RestaurantCard key={restaurant._id} restaurant={restaurant} />
      ))}
    </div>
  );
}

//** MUST */
// resturant page
// a resturant card component that displays the name, image
// if you click the card, you can go to the resturant page
