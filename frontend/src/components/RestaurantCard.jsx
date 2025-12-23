import { Link } from "react-router-dom";
import "../pages/Home/HomePage.css"

function RestaurantCard ({ restaurant }) {
  return (
    <Link to={`/menuItem/${restaurant._id}`}>
    <div className="restaurantCard">
      <h1>{restaurant.companyName}</h1>
      <p>{restaurant.description}</p>
      <p>{restaurant.address}</p>
    </div>
    </Link>
  );
}

export default RestaurantCard;
