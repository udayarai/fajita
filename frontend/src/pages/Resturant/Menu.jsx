import { useState, useEffect } from "react";
import { getAllMenuItems } from "../../services/menuItem";
import { useNavigate, useParams } from "react-router-dom"; //useParams needed to extract query parameter for restaurantId
import { createOrder, getOrderRating } from "../../services/order";
import { getUserIdFromToken } from "../../services/authentication";
import { getRestaurants } from "../../services/restaurants";
import MenuItem from "../../components/MenuItem";
import "./Menu.css";
import StarIcon from "./Stars"


function Menu() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [ratedOrders, setRatedOrders] = useState([]);
  const [restaurantInfo, setRestaurantInfo] = useState(null);

  const [order, setOrder] = useState(() => {
    const token = localStorage.getItem("token");
    const userId = getUserIdFromToken(token);
    if (!userId) return [];

    const saved = localStorage.getItem(`order_${userId}`); //get order from local storage if there is one
    return saved ? JSON.parse(saved) : [];
  });
  const { restaurantId } = useParams(); //get the restaurantId parameter from restaurant page when it forwards to menu

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    const loggedIn = token !== null;
    if (loggedIn) {
      getAllMenuItems(restaurantId, token)
        .then((data) => {
          setItems(data.menuItems);
        })
        .catch((err) => {
          //moved catch outside after promise
          console.error(err);
          navigate("/login");
        });

      const fetchRestaurantInfo = async () => {
        const result = await getRestaurants();

        if (result.ok) {
          const restaurant = result.data.restaurants.find(
            (res) => res._id == restaurantId
          );

          setRestaurantInfo(restaurant);
        }
      };
      fetchRestaurantInfo();
    }
  }, [navigate, restaurantId]); //added dependency restaurantId

  //persists changes to order when it updates
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = getUserIdFromToken(token);
    if (!userId) return;

    localStorage.setItem(`order_${userId}`, JSON.stringify(order));
    localStorage.setItem(`restaurant_${userId}`, restaurantId);
  }, [order, restaurantId]);

  //calculate total - required for order - order is an array
  const total = order.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  ); //sum is the accumulator with initial value of 0

  const handlePlaceOrder = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    //send data from front end to backend using frontend order service
    try {
      const response = await createOrder(
        order,
        total,
        restaurantId,
        new Date(),
        token
      );
      console.log("order created", response.orderId);
      setOrder([]); //clear cart
      //can navigate to other pages like checkout
      alert("You have successfully placed an order");
    } catch (err) {
      console.error(err);
      alert("Failed to place order");
    }
  };

  // will hopefully calculate the average rating for a restaurant
  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");
      const orders = await getOrderRating(restaurantId, token);
      setRatedOrders(orders);

      const ratings = orders.map((o) => o.serviceRating);
      const average =
        ratings.reduce((sum, r) => sum + r, 0) / (ratings.length || 1);

      setAverageRating(average);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  console.log(restaurantInfo);

  const colors = {
    orange: "#F2C265",
    grey: "#a9a9a9",
  };

  const ratingCount = ratedOrders.filter((o) => o.serviceRating).length;

  return (
    <div className="menu-page">
      <h1 className="companyTitle">{restaurantInfo?.companyName}</h1>
      <p className="companyDescription">{restaurantInfo?.description}</p>
      <p className="companyAddress">{restaurantInfo?.address.postcode}</p>
      <p className="companyRating">
        <StarIcon
                  color={
                    colors.orange
                  }/> <span className="starRating">{Math.round(averageRating)}</span>
                  {" "} |  {" "}
                  <span className="manyRatings">
        {ratingCount} {ratingCount === 1 ? "rating" : "ratings"}
        </span>
      </p>

      {/* <button onClick={handlePlaceOrder}>Place order</button> */}
      <button
        className="review-order-btn"
        onClick={() =>
          navigate("/menuItem/order-summary", {
            state: { order, restaurantId }, //passing data from one route to another
          })
        }
      >
        Review Order
      </button>
      <div className="menu-items">
        {items.map((item) => (
          <MenuItem
            key={item._id}
            item={item}
            order={order}
            setOrder={setOrder}
          /> //already passing state as a prop
        ))}
      </div>
    </div>
  );
}

export default Menu;
