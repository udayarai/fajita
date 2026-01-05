import { useRef } from "react";
import BusinessMenuForm from "./BusinessMenuForm";
import "./BusinessMenuItem.css";
import { removeMenuItem, changeItemAvailability } from "../../services/menuItem";
import { useState } from "react";
import ToggleSlider from "../ToggleSlider";

function BusinessMenuItem({
  item,
  setErrorMessage,
  setItems,
  token,
  errorMessage,
  setMenuMessage,
  setToken
}) {
  const [available, setAvailable] = useState(item.available);
  const dialog = useRef();

  const editItem = () => {
    dialog.current.showModal();
  };

  const removeItem = async () => {
		const result = await removeMenuItem(item._id, token);
    
    dealWithResponse(result, () => {
			setItems(prevItems => {
				const items = prevItems.filter(i => i._id !== item._id);
				return items;
			});
    });
  };

  const changeAvailability = async () => {
    const newStatus = !available;
    const result = await changeItemAvailability(token, item._id, newStatus);

    dealWithResponse(result, () => {
      setAvailable(newStatus);
    });
  };

  const dealWithResponse = (result, next) => {
    if (!result.ok) {
      if (result.status === 401) { //token has expired
        return setToken(null);
      }

      console.log(`An error has occured: ${result.status} ${result.error}`);
      return;
    }
    return next();
  };

  return (
    <>
      <div className="business-menu-item">
        <div className="available-box">
          <ToggleSlider checked={available} onChange={changeAvailability} />
        </div>
				<div className="text-container">
					<h4 className="food-title" title={item.foodName}>{item.foodName}</h4>
				</div>
        <p className="food-price">£{item.price}</p>
        {item.image && (
					<div className="image-container">
						<img className={available ? "business-menu-item-image" : "business-menu-item-image-unavailable"} src={item.image} alt={item.foodName} />
					</div>
				)}
        <div className="buttons-row">
          <button className="edit-button" onClick={editItem}>
            Edit
          </button>
          <button className="remove-button" onClick={removeItem}>
            Remove
          </button>
        </div>
      </div>
      <dialog ref={dialog} className="dialog">
        <BusinessMenuForm
          setItems={setItems}
          token={token}
          dialog={dialog}
          errorMessage={errorMessage}
          setErrorMessage={setErrorMessage}
          setMenuMessage={setMenuMessage}
          existingItem={item}
        />
      </dialog>
    </>
  );
}

export default BusinessMenuItem;
