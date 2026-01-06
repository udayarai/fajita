import { getRestaurants } from "../../services/restaurants";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RestaurantCard from "../../components/RestaurantCard";
import { getNearbyRestaurants } from "../../services/restaurants";
import "./HomePage.css";

export function HomePage() {
  const [restaurants, setRestaurants] = useState([]);
  const [label, setSelectLabel] = useState(null);
  const [search, setSearch] = useState(``);
  const { postcode } = useParams();

  const loadRestaurants = async () => {
    try {
      const response = await getNearbyRestaurants(postcode);
      setRestaurants(response?.data?.restaurants || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadRestaurants();
  }, []);

  const allLabels = [...new Set(restaurants.flatMap((r) => r.labels || []))];

  const limitedLabels = allLabels.slice(0, 10);
  //only shows the first 10 labels, need to find a way to show the first x amount
  //and then display a 'show more' button that reveals more labels

  const filteredRestaurants = label
    ? restaurants.filter((r) => r.labels?.includes(label))
    : restaurants;

  const searchedResturants = filteredRestaurants.filter((restaurant) =>
    restaurant.companyName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="homeContainer">
      <section className="searchBar">
        <input
          type="text"
          className="inputSearch"
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Restaurants... "
        />
      </section>

      <div className="labelColumn">
        <h3 className="labelTitle">Catergories</h3>
        <div className="labelListCard">
          <ul className="uL">
            {limitedLabels.map((label) => (
              <li key={label}>
                <button
                  className="labelButton"
                  onClick={() => setSelectLabel(label)}
                >
                  {label}
                </button>
              </li>
            ))}
            <li key={label}>
              <button
                className="labelButton"
                onClick={() => setSelectLabel("")}
              >
                Clear
              </button>
            </li>
            {/* <button>Show more</button> */}
          </ul>
          {/* filter by rating maybe? */}
        </div>
      </div>

      <div className="restaurantColumn">
        <h1 className="restaurantTitle">Restaurants</h1>
        <div className="restaurantCardContainer">
          {restaurants.length === 0 ? (
            <p>No restaurants found</p>
          ) : (
            searchedResturants.map((restaurant) => (
              <RestaurantCard key={restaurant._id} restaurant={restaurant} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

//** MUST */
// resturant page
// a resturant card component that displays the name, image
// if you click the card, you can go to the resturant page
