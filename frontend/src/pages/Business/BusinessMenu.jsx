import { useState, useEffect } from "react";
import { getRestaurantMenuItems } from "../../services/restaurants";
import { useNavigate } from "react-router-dom";
// import MenuItem from "../../components/MenuItem";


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
        setItems(data.data.menuItems)
      })
      .catch((err) => {
        console.error(err);
        navigate("/login");
      })
    }
  }, [navigate]);

  return (
    <div>
    {items.map((item) => (
        <p key={item._id}>{item.foodName}</p>
      ))}
    </div>
  );
}

export default Menu;
