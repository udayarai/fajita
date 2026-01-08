import { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { createOrder } from "../../services/order";
import { getUserIdFromToken } from "../../services/authentication";
import "./Order.css";
import { createCheckoutSession } from "../../services/payment";

//display order information
//total the sum of the order - possibly done in the menuitem ccomponent?
//create confirm order button that sends the order to the database

function Order() {
  const navigate = useNavigate();
  const { state } = useLocation(); //gets the data snapshot sent from previous Menu page
  const [order, setOrder] = useState([]);
  const [restaurantId, setRestaurantId] = useState(null);
  //const {order, restaurantId} = state;  //extract the order and restaurantId from the data snapshot
  const alertShown = useRef(false);

  //Load order from state or localStorage
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = getUserIdFromToken(token);

    if (!userId) {
      navigate("/login");
      return;
    }

    const orderKey = `order_${userId}`;
    const restaurantKey = `restaurant_${userId}`;

    if (state?.order && state?.restaurantId) { //if previous page has specified order or restuarant id use it
      setOrder(state.order);
      setRestaurantId(state.restaurantId);
    } else {
      const savedOrder = localStorage.getItem(orderKey);  //else use it from local storage
      const savedRestaurant = localStorage.getItem(restaurantKey);

      if (!savedOrder && !savedRestaurant) {
        if (!alertShown.current){
          alert("Cart is empty !")
          navigate("/");  // safe fallback
          alertShown.current = true;
        }
      } else {
        setOrder(JSON.parse(savedOrder));
        setRestaurantId(savedRestaurant);
      }
    }
  }, []); //[] means only run it once, once page loads we do not need this to update



  //calculate total - required for order - order is an array
  const total = order.reduce((sum, item) => sum + item.price * item.quantity, 0); //sum is the accumulator with initial value of 0

  //place order function
  const handlePlaceOrder = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
        navigate("/login");
        return;
    }

    //send data from front end to backend using frontend order service and open payment url
    try {
      const { url } = await createCheckoutSession(order, restaurantId, token);
      window.location.href = url; //open stripe checkout page

    } catch (err) {
      console.error(err);
      alert("Failed to place order")
      throw new Error("Failed to create checkout session")
    }
  }

  return (
    <div className="order-page">
    <div className="receipt">
      <h1>Order Summary</h1>
      {order.map((item) => (
        <div className="itemsContainer" key={item.item}>
          <p><span className="makeItalic">Item: </span>{item.foodName}</p>
          <p><span className="makeItalic">Price: £</span>{item.price}</p>
          <p><span className="makeItalic">Quantity: </span>{item.quantity}</p>
        </div>
      ))}

      <h2>Total: £{total.toFixed(2)}</h2>

      <button className="editButton" onClick={() => navigate(`/menuItem/${restaurantId}`)}>Edit Order</button>
      <button className="placeOrderButton" onClick={handlePlaceOrder} disabled={order.length === 0}>Place Order</button>
      </div>
    </div>
  );
}

export default Order;

