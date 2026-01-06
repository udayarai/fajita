import { useEffect, useState } from "react";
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

    if (state?.order && state?.restaurantId) {
      setOrder(state.order);
      setRestaurantId(state.restaurantId);
    } else {
      const savedOrder = localStorage.getItem(orderKey);
      const savedRestaurant = localStorage.getItem(restaurantKey);

      if (savedOrder && savedRestaurant) {
        setOrder(JSON.parse(savedOrder));
        setRestaurantId(savedRestaurant);
      } else {
        navigate("/restaurants"); // safe fallback
      }
    }
  }, []); //[] means only run it once, once page loads we do not need this to update



  //calculate total - required for order - order is an array
  const total = order.reduce((sum, item) => sum + item.price * item.quantity, 0); //sum is the accumulator with initial value of 0

  //place order function
  const handlePlaceOrder = async () => {
    const token = localStorage.getItem("token");
    const userId = getUserIdFromToken(token)
    // if (!token) {
    //     navigate("/login");
    //     return;
    // }

    //send data from front end to backend using frontend order service and open payment url
    try {
      const { url } = await createCheckoutSession(order, restaurantId, token);
      window.location.href = url; 



      // const response = await createOrder(order, total, restaurantId, new Date(), token);
      // console.log("order created", response.orderId);
      // setOrder([]); //clear cart order
      // localStorage.removeItem(`order_${userId}`);
      // localStorage.removeItem(`restaurant_${userId}`);
      // //can navigate to other pages like checkout 
      // alert("You have successfully placed an order");
      // return navigate("/");
    } catch (err) {
      console.error(err);
      alert("Failed to place order")
    }
  }

  return (
    <div className="order-page">
    <div className="receipt">
      <h1>Order Summary</h1>
      {order.map((item) => (
        <div key={item.item}>
          <p>Item: {item.foodName}</p>
          <p>Price: {item.price}</p>
          <p>Quantity: {item.quantity}</p>
        </div>
      ))}

      <h2>Total: £{total.toFixed(2)}</h2>

      <button onClick={() => navigate(-1)}>Edit Order</button>
      <button onClick={handlePlaceOrder}>Place Order</button>
      </div>
    </div>
  );
}

export default Order;
