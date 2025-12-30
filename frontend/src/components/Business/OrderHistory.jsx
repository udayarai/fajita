import { useEffect, useState } from "react";
import { getRestaurantOrderHistory } from "../../services/restaurants";
import "./OrderHistory.css"
import { useNavigate } from "react-router-dom";

export const OrderHistory = ({token, setToken}) => {
  const [orderHistory, setOrderHistory] = useState(null);
  const [orderMessage, setOrderMessage] = useState(null);
  const navigate = useNavigate();
  
  useEffect(() => {
    const fetchOrderHistory = async () => {
      const result = await getRestaurantOrderHistory(token);

      if (!result.ok) {
        if (result.status === 400) { //this is an auth error which likely means their session has timed out
          return navigate("/business/login");
        }
        
        setOrderMessage(result.error);
        return;
      }

      const newToken = result.data.token;
      setToken(newToken);
      setOrderHistory(result.data.orders);
      setOrderMessage(null);
    };

    fetchOrderHistory();
  }, []);

  const formatDateTimeString = (dateTimeString) => { //expecting the format: 2025-12-18T17:18:36.396Z
    const [date, time] = dateTimeString.split("T");
    const [year, month, day] = date.split("-");
    const [hour, minutes] = time.split(":");
    return [`${day}/${month}/${year}`, `${hour}:${minutes}`];
  }

  return (
    <div className="order-history-container">
      <h3>Order History</h3>
      {orderMessage ?
        <p>{orderMessage}</p> 
      :
      orderHistory && orderHistory.map(order => {
        const [date, time] = formatDateTimeString(order.createdAt);
        let missingCount = 0;
        return (
          <div key={order._id} className="order-container">
            <div className="top-order-container">
              <div className="top-order-container-first-row">
                <p className="order-id">Order ID: {order._id}</p>
              </div>
              <div className="top-order-container-second-row">
                <p className="order-time">{time}</p>
                <p className="order-date">{date}</p>
                <p className="order-total-price">£{order.total}</p>
              </div>
            </div>
            <div className="bottom-order-container">
              <h4 className="items-title">Items:</h4>
                {order.itemsOrdered.map((orderItem) => {
                  if (!orderItem.item) {
                    missingCount++;
                    return <p className="order-item" key={missingCount}>Item not found</p> //item has been deleted from database at some point since the order was placed :/
                  }
                  const itemPrice = orderItem.quantity*orderItem.item.price;
                  return (
                    <p className="order-item" key={orderItem.item._id}>{orderItem.quantity}x {orderItem.item.foodName}: £{itemPrice}</p>
                  );
                })}
            </div>
        </div>);
      })}
    </div>

  );


};