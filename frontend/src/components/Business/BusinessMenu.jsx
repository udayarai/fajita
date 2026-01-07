import { useRef, useState } from "react";
import BusinessMenuForm from "./BusinessMenuForm";
import BusinessMenuGrid from "./BusinessMenuGrid";
import './BusinessMenu.css';

export const BusinessMenu = ({token, setToken}) => {
  const [items, setItems] = useState([]);
  const [menuMessage, setMenuMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const dialog = useRef();

  return (
    <div className="business-manage-menu"> 
      <h2 className="business-menu-title">Menu</h2>
      <button 
        className="manage-menu-button"
        onClick={() => {
          dialog.current.showModal();
        }}
      >Add Item</button>
      <dialog ref={dialog} className="dialog">
        <BusinessMenuForm 
          setItems={setItems} 
          token={token} 
          setToken={setToken}
          dialog={dialog} 
          errorMessage={errorMessage} 
          setErrorMessage={setErrorMessage} 
          setMenuMessage={setMenuMessage}
        />
      </dialog>
      <BusinessMenuGrid 
        items={items} 
        setItems={setItems} 
        token={token} 
        setToken={setToken} 
        menuMessage={menuMessage} 
        setMenuMessage={setMenuMessage}
        errorMessage={errorMessage}
        setErrorMessage={setErrorMessage}
      />
    </div>
             
  );
}