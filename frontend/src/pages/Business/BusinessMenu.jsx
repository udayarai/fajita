import { useState, useEffect } from "react";
import { getRestaurantMenuItems } from "../../services/restaurants";
import { useNavigate } from "react-router-dom";
import BusinessMenuItem from "../../components/BusinessMenuItem";


function Menu({items, setItems}) {
  const navigate = useNavigate();
  // const [items, setItems] = useState([]);
  
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    const loggedIn = token !== null;
    if (loggedIn) {
      getRestaurantMenuItems(token)
      .then((data) => {
        if (data.ok) {
          setItems(data.data.menuItems)
        }
      })
      .catch((err) => {
        console.error(err);
        navigate("/login");
      })
    }
  }, [navigate]);

    if (!items) {
      return <></>
    }
  return (
    <div>
    {items.map((item) => (
      <BusinessMenuItem key={item._id} item={item}/> 
      ))}
    </div>
  );
}

export default Menu;
