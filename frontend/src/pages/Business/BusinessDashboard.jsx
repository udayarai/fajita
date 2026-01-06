import { useEffect, useState } from "react";
import { RestaurantInfo } from "../../components/Business/RestaurantInfo";
import { OrderHistory } from "../../components/Business/OrderHistory";
import { BusinessMenu } from "../../components/Business/BusinessMenu";
import { useNavigate } from "react-router-dom";
import "./Styling/BusinessDashboard.css";

export const BusinessDashboard = () => {
  const [token, setToken] = useState(localStorage.getItem("businessToken"));
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      localStorage.setItem("businessToken", token);
    } else {
      localStorage.removeItem("businessToken");
      return navigate("/business/login");
    }
  }, [token, navigate]);

  return (
    <div className="business-dashboard">
      <h1 className="business-dashboard-title">Business Dashboard</h1>
      <RestaurantInfo token={token} setToken={setToken}/>
      <div className="menu-history-content">
        <div className="left-column">
          <BusinessMenu token={token} setToken={setToken} />
        </div>
        <div className="right-column">
          <OrderHistory token={token} setToken={setToken}/>
        </div>
      </div>
    </div>
  )
};
