import { Link } from "react-router-dom";
import "../pages/Home/HomePage.css"

// hardcoded image so we can see what it would look like & style

function RestaurantCard ({ restaurant }) {
  return (
    <div className="restaurantCard">
    <Link to={`/menuItem/${restaurant._id}`} style={{width: "100%"}}>
      <h1 className="companyName">{restaurant.companyName}</h1>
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
