import { useEffect } from "react";
import { getRestaurantMenuItems } from "../../services/restaurants";
import { useNavigate } from "react-router-dom";
import BusinessMenuItem from "./BusinessMenuItem";
import "./BusinessMenuGrid.css";

function BusinessMenuGrid({items, setItems, token, setToken, setMenuMessage, menuMessage, setErrorMessage, errorMessage}) {
  const navigate = useNavigate();
  
  useEffect(() => {
    getRestaurantMenuItems(token)
    .then((data) => {
      if (data.ok) {
        setMenuMessage(null);
        setItems(data.data.menuItems)
        setToken(data.data.token);
        return;
      }

      if (data.status === 404) { //404 is okay, we don't need to redirect cause it just means they have no menu items yet
        setMenuMessage("No menu items found");
        return;
      }

      //if we've reached here it means fetching items has returned a bad response that is not 404
      return navigate("/business/login");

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
    <>
      <div className="business-menu-container">
        {items.map((item) => {
          console.log(item);
          return (
            <BusinessMenuItem 
              key={item._id} 
              item={item} 
              setErrorMessage={setErrorMessage}
              setItems={setItems} 
              token={token}
              errorMessage={errorMessage} 
              setMenuMessage={setMenuMessage}
            /> 
          )
          })}
      </div>
    </>
  );
}

export default BusinessMenuGrid;
