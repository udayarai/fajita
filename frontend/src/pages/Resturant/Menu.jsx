import { useState, useEffect } from "react";
import { getAllMenuItems } from "../../services/menuItem";
import { useNavigate } from "react-router-dom";

import MenuItem from "../../components/MenuItem";

function Menu() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [order, setOrder] = useState([])
  

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    const loggedIn = token !== null;
    if (loggedIn) {
      getAllMenuItems(token).then((data) => {
        console.log(data)
        setItems(data.MenuItem).catch((err) => {
          console.error(err);
          navigate("/login");
        });
      });
    }
  }, [navigate]);

  return (
    <div>
      {items.map((item) => (
        <MenuItem 
        key={item._id} 
        item={item} 
        order={order} 
        setOrder={setOrder} />
      ))}
    </div>
  );
}

export default Menu;
