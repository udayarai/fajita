import { useRef } from "react";
import BusinessMenuForm from "./BusinessMenuForm";
import "./BusinessMenuItem.css";

function BusinessMenuItem({ item, setErrorMessage, setItems, token, errorMessage, setMenuMessage }) {
    const dialog = useRef();

    const editItem = () => {
        dialog.current.showModal();
    };

    const removeItem = () => {
        //call function from services to remove menu item
    }

    return (
        <>
            <div className="menu-item">
                <h4 className="food-title">{item.foodName}</h4>
                <p className="food-price">£{item.price}</p>
                {item.image && <img src={item.image} alt={item.foodName} />}
                <div className="buttons-row">
                    <button className="edit-button" onClick={editItem}>Edit</button>
                    <button className="remove-button" onClick={removeItem}>Remove</button>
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
    )
}


export default BusinessMenuItem;