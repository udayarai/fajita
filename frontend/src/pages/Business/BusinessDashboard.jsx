import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { RestaurantInfo } from "../../components/Business/RestaurantInfo";
import { OrderHistory } from "../../components/Business/OrderHistory";
import "./Styling/BusinessDashboard.css";
import BusinessMenu from "../../components/Business/BusinessMenu";

export const BusinessDashboard = () => {
  const [token, setToken] = useState(localStorage.getItem("businessToken"));
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [menuMessage, setMenuMessage] = useState(null);
  const loggedIn = token !== null;

  useEffect(() => {
    if (token) {
      localStorage.setItem("businessToken", token);
    } else {
      localStorage.removeItem("businessToken");
      return navigate("/business/login");
    }
  }, [token, navigate]);

  if (!loggedIn) {
    return navigate("/business/login");
  }

  return (
    <>
      <h2>Business Dashboard</h2>
      <div className="dashboard-container">
        <div className="left-column">
          <OrderHistory token={token} setToken={setToken}/>
        </div>
        <div className="middle-column">
          <RestaurantInfo token={token} setToken={setToken}/>
        </div>
        <div className="right-column">  
          <h3>Menu</h3>
          <Link to="/business/manage"><button className="manage-menu-button">Manage Menu</button></Link>
          <BusinessMenu items={items} setItems={setItems} token={token} setToken={setToken} menuMessage={menuMessage} setMenuMessage={setMenuMessage}/>
        </div>
      </div>
    </>
  )
};
