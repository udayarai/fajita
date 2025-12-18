import { useEffect, useState } from "react";
import { getRestaurantOrderHistory } from "../../services/restaurants";

export const OrderHistory = ({token, setToken}) => {
  const [orderHistory, setOrderHistory] = useState(null);
  const [orderMessage, setOrderMessage] = useState(null);
  
  useEffect(() => {
    const fetchOrderHistory = async () => {
      const result = await getRestaurantOrderHistory(token);

      if (!result.ok) {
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

  return (
    <div>
      <h3>Order History</h3>
      {orderMessage ?
        <h4>{orderMessage}</h4> 
      :
      orderHistory && orderHistory.map(order => {
        return (<div key={order._id}>
          <h4>{order.createdAt.split("T")[0]}</h4>
          <p>Total Price: {order.total}</p>
          <h4>Items:</h4>
          {order.itemsOrdered.map((orderItem) => {
            return (
              <p key={orderItem.item._id}>{orderItem.quantity}x {orderItem.item.foodName}: {orderItem.item.price}</p>
            );
          })}
        </div>);
      })}
    </div>

  );


};