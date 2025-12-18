import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { RestaurantInfo } from "../../components/Business/RestaurantInfo";
import { OrderHistory } from "../../components/Business/OrderHistory";

export const BusinessDashboard = () => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const navigate = useNavigate();
  const loggedIn = token !== null;

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
      return navigate("/business/login");
    }
  }, [token, navigate]);

  if (!loggedIn) {
    return navigate("/business/login");
  }

  return (
    <div>
      <h2>My Business Dashboard</h2>
      <RestaurantInfo token={token} setToken={setToken}/>
      <OrderHistory token={token} setToken={setToken}/>
    </div>
  )
};