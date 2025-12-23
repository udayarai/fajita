import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { RestaurantInfo } from "../../components/Business/RestaurantInfo";
import { OrderHistory } from "../../components/Business/OrderHistory";
import "./Styling/BusinessDashboard.css";
import { BusinessMenu } from "../../components/Business/BusinessMenu";

export const BusinessDashboard = () => {
  const [token, setToken] = useState(localStorage.getItem("businessToken"));
  const navigate = useNavigate();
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
          <RestaurantInfo token={token} setToken={setToken}/>
        </div>
        <div className="middle-column">
          <OrderHistory token={token} setToken={setToken}/>
        </div>
        <div className="right-column">  
        <BusinessMenu 
          token={token} 
          setToken={setToken} 
        />
        </div>
      </div>
    </>
  )
};
