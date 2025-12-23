import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { RestaurantInfo } from "../../components/Business/RestaurantInfo";
import { OrderHistory } from "../../components/Business/OrderHistory";
import "./Styling/BusinessDashboard.css";
import BusinessMenuGrid from "../../components/Business/BusinessMenuGrid";
import BusinessMenuForm from "../../components/Business/BusinessMenuForm";

export const BusinessDashboard = () => {
  const [token, setToken] = useState(localStorage.getItem("businessToken"));
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [menuMessage, setMenuMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const dialog = useRef();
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
          <h3>Menu</h3>
          <button 
            className="manage-menu-button"
            onClick={() => {
              setErrorMessage("");
              dialog.current.showModal();
            }}
          >Add Item</button>
          <BusinessMenuGrid items={items} setItems={setItems} token={token} setToken={setToken} menuMessage={menuMessage} setMenuMessage={setMenuMessage}/>
        </div>
      </div>
      <dialog ref={dialog} className="dialog">
        <BusinessMenuForm setItems={setItems} token={token} dialog={dialog} errorMessage={errorMessage} setErrorMessage={setErrorMessage} setMenuMessage={setMenuMessage}/>
      </dialog>
    </>
  )
};
