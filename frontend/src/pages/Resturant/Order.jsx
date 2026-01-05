import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { createOrder } from "../../services/order";
import "./Order.css";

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
    if (state && state.order && state.restaurantId) { 
      setOrder(state.order);     //extract the order and restaurantId from the data snapshot
      setRestaurantId(state.restaurantId);

      // Save to localStorage for persistence
      localStorage.setItem("order", JSON.stringify(state.order));
      localStorage.setItem("restaurantId", state.restaurantId);
    } else {
      // Try to load from localStorage if user refreshed
      const savedOrder = localStorage.getItem("order");
      const savedRestaurant = localStorage.getItem("restaurantId");
      if (savedOrder && savedRestaurant) {
        setOrder(JSON.parse(savedOrder));
        setRestaurantId(savedRestaurant);
      } else {
        // No order found, redirect to menu
        navigate(`/menuItem/${restaurantId}`);
      }
    }
  }, [state, navigate, restaurantId]);

  //calculate total - required for order - order is an array
  const total = order.reduce((sum, item) => sum + item.price * item.quantity, 0); //sum is the accumulator with initial value of 0
  
  //place order function
    const handlePlaceOrder = async () => {
        const token = localStorage.getItem("token");
        // if (!token) {
        //     navigate("/login");
        //     return;
        // }

        //send data from front end to backend using frontend order service
        try {
            const response = await createOrder(order, total, restaurantId, new Date(), token);
            console.log("order created", response.orderId);
            setOrder([]); //clear cart order
            localStorage.removeItem("order");
            localStorage.removeItem("restaurantId");
            //can navigate to other pages like checkout 
            alert("You have successfully placed an order");
            return navigate("/");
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
          <div key={item.item} className="receipt-item">
            <p>Item: {item.item}</p>
            <p>Quantity: {item.quantity}</p>
          </div>
        ))}

        <button onClick={() => navigate(-1)}>Edit Order</button>
        <button onClick={handlePlaceOrder}>Place Order</button>
      </div>
    </div>
  );
}

export default Order;
