import { useRef } from "react";
import BusinessMenuForm from "./BusinessMenuForm";
import "./BusinessMenuItem.css";
import { removeMenuItem } from "../../services/menuItem";
import { useNavigate } from "react-router-dom";

function BusinessMenuItem({
  item,
  setErrorMessage,
  setItems,
  token,
  errorMessage,
  setMenuMessage,
}) {
  const dialog = useRef();
	const navigate = useNavigate();

  const editItem = () => {
    dialog.current.showModal();
  };

  const removeItem = async () => {
		const result = await removeMenuItem(item._id, token);
		if (result.ok) {
			setItems(prevItems => {
				const items = prevItems.filter(i => i._id !== item._id);
				return items;
			});
		} else {
			console.log(`Something went wrong: ${result.error}`);
			return navigate("/business/login");
		}
  };

  return (
    <>
      <div className="menu-item">
				<div className="text-container">
					<h4 className="food-title" title={item.foodName}>{item.foodName}</h4>
				</div>
        <p className="food-price">£{item.price}</p>
        {item.image && (
					<div className="image-container">
						<img src={item.image} alt={item.foodName} />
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
