import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RestaurantCard from "../../components/RestaurantCard";
import { getNearbyRestaurants } from "../../services/restaurants";
import "./HomePage.css";
import { getFavouriteRestaurants } from "../../services/authentication";

export function HomePage() {
  const [restaurants, setRestaurants] = useState([]);
  const [label, setSelectLabel] = useState(null);
  const [search, setSearch] = useState(``);
  const [favourites, setFavourites] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [showFavFilter, setShowFavFilter] = useState(false);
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
    if (label === "favourites") {
      setFilteredRestaurants(restaurants.filter(r => favourites.includes(r._id)));
    } else if (label) {
      setFilteredRestaurants(restaurants.filter((r) => r.labels?.includes(label)));
    } else {
      setFilteredRestaurants(restaurants);
    }
  }, [favourites, label, restaurants]);

  const allLabels = [...new Set(restaurants.flatMap((r) => r.labels || []))];

  const limitedLabels = allLabels.slice(0, 10);
  //only shows the first 10 labels, need to find a way to show the first x amount
  //and then display a 'show more' button that reveals more labels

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
          {/* filter by rating maybe? */}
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
