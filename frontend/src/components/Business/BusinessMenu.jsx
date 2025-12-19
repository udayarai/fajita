import { useEffect, useState } from "react";
import { getRestaurantMenuItems } from "../../services/restaurants";
import { useNavigate } from "react-router-dom";
import BusinessMenuItem from "./BusinessMenuItem";


function Menu({items, setItems, token, setToken}) {
  const navigate = useNavigate();
  const [menuMessage, setMenuMessage] = useState(null);
  
  useEffect(() => {
    getRestaurantMenuItems(token)
    .then((data) => {
      if (data.ok) {
        setMenuMessage(null);
        setItems(data.data.menuItems)
        setToken(data.data.token);
        return;
      }
      setMenuMessage("No menu items found");
    })
    .catch((err) => {
      console.error(err);
      navigate("/business/login");
    })
  }, [navigate]);

  if (menuMessage || !items) {
    return <p>{menuMessage}</p>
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
