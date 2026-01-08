import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RestaurantCard from "../../components/RestaurantCard";
import { getNearbyRestaurants } from "../../services/restaurants";
import { getOrderRating } from "../../services/order";
import StarIcon from "../Resturant/Stars";
// import StarIcon from "./Stars";
import "./HomePage.css";
import { getFavouriteRestaurants } from "../../services/authentication";

export function HomePage() {
  const [restaurants, setRestaurants] = useState([]);
  const [label, setSelectLabel] = useState(null);
  const [search, setSearch] = useState(``);
  const [selectedRating, setSelectedRating] = useState(null);
  const [favourites, setFavourites] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [showFavFilter, setShowFavFilter] = useState(false);
  const { postcode } = useParams();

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
  }, [postcode]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const fetchFavourites = async () => {
      if (token) {
        const response = await getFavouriteRestaurants(token);

        if (!response.ok) {
          console.log(response.error);
          return;
        }

        if (response.status === 200) { //user is not signed in
          return setShowFavFilter(false);
        }

        setShowFavFilter(true);
        setFavourites(response.data.favouriteRestaurants);
      }
    }

    fetchFavourites();
  }, [label]);

  useEffect(() => {
    let newFilteredRestaurants;
    if (label === "favourites") {
      newFilteredRestaurants = restaurants.filter(r => favourites.includes(r._id));
    } else if (label) {
      newFilteredRestaurants = restaurants.filter((r) => r.labels?.includes(label));
    } else {
      newFilteredRestaurants = restaurants;
    }

    console.log("wefjwefwef", newFilteredRestaurants)
    console.log(selectedRating);

    if (selectedRating) {
      newFilteredRestaurants = filteredRestaurants.filter(r => (r.averageRating || 0) === selectedRating);
    }
    
    
    console.log("NEW: ", newFilteredRestaurants)
    setFilteredRestaurants(newFilteredRestaurants);                      
  }, [favourites, label, restaurants, selectedRating]);

  const allLabels = [...new Set(restaurants.flatMap((r) => r.labels || []))];

  const limitedLabels = allLabels.slice(0, 10);
  //only shows the first 10 labels, need to find a way to show the first x amount
  //and then display a 'show more' button that reveals more labels


//   const filteredRestaurants = restaurants.filter((r) => {
//     const labelPass = label ? r.labels?.includes(label) : true;
//     const ratingPass = selectedRating
//       ? (r.averageRating || 0) === selectedRating
//       : true;
//     return labelPass && ratingPass;
//   });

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
            {limitedLabels.map((lbl) => (
              <li key={lbl}>
                <button
                  className={label === lbl ? "labelButton clickedLabel" : "labelButton"}
                  onClick={() => setSelectLabel(lbl)}
                >
                  {lbl}
                </button>
              </li>
            ))}
            {showFavFilter && (
              <li>
                <button
                  className={label === "favourites" ? "labelButton clickedLabel" : "labelButton"}
                  onClick={() => setSelectLabel("favourites")}
                >
                  Favourites
                </button>
              </li>
            )}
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
            searchedResturants.map((restaurant) => {
              let isFavourited = false;
              if (favourites.includes(restaurant._id)) {
                isFavourited = true;
              }
              const token = localStorage.getItem("token");
              return (
                <RestaurantCard key={restaurant._id} restaurant={restaurant} isFavourited={isFavourited} token={token}/>
              )
            })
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
