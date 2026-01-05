import { Link } from "react-router-dom";
import "../pages/Home/HomePage.css"

function RestaurantCard ({ restaurant }) {
  return (
    <div className="restaurantCard">
    <Link to={`/menuItem/${restaurant._id}`} style={{width: "100%"}}>
      <h1 className="companyName">{restaurant.companyName}</h1>
      <p className="companyDescription">{restaurant.description}</p>
      <p className="companyPostcode">{restaurant.address.postcode}</p>
    </Link>
     </div>
  );
}

export default RestaurantCard;
