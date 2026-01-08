import { Link } from "react-router-dom";
import "../pages/Home/HomePage.css"
import FavouriteButton from "./FavouriteButton";
import { useState } from "react";

// hardcoded image so we can see what it would look like & style

function RestaurantCard ({ restaurant, isFavourited, token }) {
  const [favourited, setFavourited] = useState(isFavourited);

  return (
    <div className="restaurantCard">
    <Link to={`/menuItem/${restaurant._id}`} style={{width: "100%"}}>
      <div className="rcard-top-row">
        <h1 className="companyName">{restaurant.companyName}</h1>
        <FavouriteButton 
          favourited={favourited} 
          setFavourited={setFavourited} 
          token={token}
          restaurantId={restaurant._id}
        />
      </div>

      <div className="company-img-container">
        <img className="companyImage" src={restaurant.image}></img>
      </div>
      <p className="companyDescription">{restaurant.description}</p>
      <p className="companyPostcode">{restaurant.address.postcode}</p>
    </Link>
     </div>
  );
}

export default RestaurantCard;
