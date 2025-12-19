import { Link } from "react-router-dom";
function RestaurantCard ({ restaurant }) {
  return (
    <Link to={`/menuItem/${restaurant._id}`}>
    <div>
      <h1>{restaurant.companyName}</h1>
      <p>{restaurant.description}</p>
      <p>{restaurant.address}</p>
    </div>
    </Link>
  );
}

export default RestaurantCard;
