import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { RestaurantInfo } from "../../components/Business/RestaurantInfo";
import { OrderHistory } from "../../components/Business/OrderHistory";
import MenuItemForm from "./BusinessMenuForm";
import BusinessMenu from "../Resturant/BusinessMenu";

export const BusinessDashboard = () => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const navigate = useNavigate();
  const loggedIn = token !== null;
  const [items, setItems] = useState([]);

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
    <>
      <h2>This is the Business Dashboard</h2>
      <RestaurantInfo token={token} setToken={setToken}/>
      <OrderHistory token={token} setToken={setToken}/>
      <Link to="/business/manage"><button>Manage Menu</button></Link>
    </>
  )
};