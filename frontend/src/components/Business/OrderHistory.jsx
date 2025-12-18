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
        <>
          <p>{order.total}</p>
          <p>{order.createdAt}</p>
        </>
      })}
    </div>

  );
};