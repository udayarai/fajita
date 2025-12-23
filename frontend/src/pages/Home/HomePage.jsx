import { getRestaurants } from "../../services/restaurants";
import { useEffect, useState } from "react";
import RestaurantCard from "../../components/RestaurantCard";
import "./HomePage.css"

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

  const limitedLabels = allLabels.slice(0, 10);
  //only shows the first 10 labels, need to find a way to show the first x amount
  //and then display a 'show more' button that reveals more labels


  const filteredRestaurants = 
  label ? restaurants.filter(r => r.labels?.includes(label)): restaurants;

  return (
    <div className="homeContainer">
      {/* search bar */}
      <div className="labelListCard">
      <h3>Catergories</h3>
      <ul className="uL">
        {limitedLabels.map(label => (
          <li key={label}>
            <button onClick={() => setSelectLabel(label)}>{label}</button>
          </li>
        ))}
        {/* <button>Show more</button> */}
      </ul>
      {/* filter by rating maybe? */}
      </div>
      <div className="restaurantCards">
      {filteredRestaurants.map((restaurant) => (
        <RestaurantCard key={restaurant._id} restaurant={restaurant} />
      ))}
      </div>
    </div>
  );
}

//** MUST */
// resturant page
// a resturant card component that displays the name, image
// if you click the card, you can go to the resturant page
