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

       {/* those two will be moved into their own page, and then a button will be added to this dashboard, to go to that page
       so make sure to remove the items, setItems useState from this page and move it to that new menu editor page when it exists */}
      <MenuItemForm items={items} setItems={setItems}/>
      <BusinessMenu items={items} setItems={setItems}/>
    </>
  )
};