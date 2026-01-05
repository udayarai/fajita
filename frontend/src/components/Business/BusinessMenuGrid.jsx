import { useEffect } from "react";
import { getRestaurantMenuItems } from "../../services/restaurants";
import { useNavigate } from "react-router-dom";
import BusinessMenuItem from "./BusinessMenuItem";
import "./BusinessMenuGrid.css";

function BusinessMenuGrid({items, setItems, token, setToken, setMenuMessage, menuMessage, setErrorMessage, errorMessage}) {
  const navigate = useNavigate();
  
  useEffect(() => {
    const fetchRestaurantMenu = async () => {
      const result = await getRestaurantMenuItems(token);

      if (!result.ok) {
        if (result.status === 404) { //404 is okay, we don't need to redirect cause it just means they have no menu items yet
          return setMenuMessage("No menu items found");
        }

        //if we've reached here it means fetching items has returned a bad response that is not 404
        return setToken(null);
      }

      setMenuMessage(null);
      setItems(result.data.menuItems)
      setToken(result.data.token);
    };

    fetchRestaurantMenu();
  }, [token, navigate, setItems, setMenuMessage, setToken]);

  if (menuMessage || !items) {
    return <p>{menuMessage}</p>
  }

  return (
    <>
      <div className="business-menu-container">
        {items.map((item) => {
          return (
            <BusinessMenuItem 
              key={item._id} 
              item={item} 
              setErrorMessage={setErrorMessage}
              setItems={setItems} 
              token={token}
              errorMessage={errorMessage} 
              setMenuMessage={setMenuMessage}
              setToken={setToken}
            /> 
          )
          })}
      </div>
    </>
  );
}

export default BusinessMenuGrid;
