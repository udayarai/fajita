import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MenuItemForm from "./BusinessMenuForm";
import BusinessMenu from "../Resturant/BusinessMenu";

export const BusinessDashboard = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const loggedIn = token !== null;

    if (!loggedIn) {
      return navigate("/business/login");
    }
  });

  return (
    <>
      <h2>This is the Business Dashboard</h2>
      <p>Soon, you will be able to view and edit your menu, as well as see your restaurant order history</p>
      <MenuItemForm items={items} setItems={setItems}/>
      <BusinessMenu items={items} setItems={setItems}/>
    </>
  )
};