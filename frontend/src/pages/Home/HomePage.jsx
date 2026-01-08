import { getRestaurants } from "../../services/restaurants";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RestaurantCard from "../../components/RestaurantCard";
import { getNearbyRestaurants } from "../../services/restaurants";
import { getOrderRating } from "../../services/order";
import StarIcon from "../Resturant/Stars";
// import StarIcon from "./Stars";
import "./HomePage.css";

export function HomePage() {
  const [restaurants, setRestaurants] = useState([]);
  const [label, setSelectLabel] = useState(null);
  const [search, setSearch] = useState(``);
  const [selectedRating, setSelectedRating] = useState(null);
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
    console.log(
      restaurants.map((r) => ({ name: r.companyName, avg: r.averageRating }))
    );
    loadRestaurants();
  }, []);

  const allLabels = [...new Set(restaurants.flatMap((r) => r.labels || []))];

  const limitedLabels = allLabels.slice(0, 10);
  //only shows the first 10 labels, need to find a way to show the first x amount
  //and then display a 'show more' button that reveals more labels

  useEffect(() => {
    const loadRestaurantsWithRatings = async () => {
      try {
        const response = await getNearbyRestaurants(postcode);
        const restaurants = response?.data?.restaurants || [];
        const token = localStorage.getItem("token");
        // Fetch orders for each restaurant
        const restaurantsWithRatings = await Promise.all(
          restaurants.map(async (r) => {
            const orders = await getOrderRating(r._id, token); // your service fetch
            const ratings = orders.map((o) => o.serviceRating);
            console.log({ ratings });
            const average = Math.round(
              ratings.reduce((sum, r) => sum + r, 0) / (ratings.length || 1)
            );
            return { ...r, averageRating: average };
          })
        );

        console.log({ restaurantsWithRatings });
        setRestaurants(restaurantsWithRatings);
      } catch (err) {
        console.error(err);
      }
    };

    loadRestaurantsWithRatings();
  }, []);

  const filteredRestaurants = restaurants.filter((r) => {
    const labelPass = label ? r.labels?.includes(label) : true;
    const ratingPass = selectedRating
      ? (r.averageRating || 0) === selectedRating
      : true;
    return labelPass && ratingPass;
  });

  const searchedResturants = filteredRestaurants.filter((restaurant) =>
    restaurant.companyName.toLowerCase().includes(search.toLowerCase())
  );
const colors = {
    orange: "#F2C265",
    grey: "#a9a9a9",
  };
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
        <h3 className="labelTitle">Categories</h3>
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
        </div>

        <div className="ratingFilter">
          <h3 className="labelTitle">Rating</h3>
          <div className="labelListCard">
          <ul className="uL">
            {[5, 4, 3, 2, 1].map((r) => (
              <li key={r}>
                <button
                  className={`labelButton ${selectedRating === r ? "active" : ""}`}
                  onClick={() => setSelectedRating(r)}
                >
                  <StarIcon
                  className="starRatings"
                  color={
                    colors.orange
                  }/> {r}
                </button>
              </li>
            ))}
            <li>
              <button
                className="labelButton"
                onClick={() => setSelectedRating(null)}
              >
                Clear
              </button>
            </li>
          </ul>
        </div>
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
