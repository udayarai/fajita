import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BusinessMenuForm from "../../components/Business/BusinessMenuForm";
import BusinessMenuGrid from "../../components/Business/BusinessMenuGrid";
import "./Styling/BusinessManageMenuPage.css";

export const BusinessManageMenuPage = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [token, setToken] = useState(localStorage.getItem("businessToken"));
  const [menuMessage, setMenuMessage] = useState(null);

  useEffect(() => {
    if (token) {
      localStorage.setItem("businessToken", token);
    } else {
      localStorage.removeItem("businessToken");
      return navigate("/business/login");
    }
  }, [token, navigate]);

  return (
    <>
      <div className="manage-menu-container">
      {/* <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", gap: "150px"  }}> */}
        <BusinessMenuForm setItems={setItems} token={token} setMenuMessage={setMenuMessage}/>
      {/* </div> */}
      </div>
      <div className="menu-container">
        <BusinessMenuGrid items={items} setItems={setItems} token={token} setToken={setToken} menuMessage={menuMessage} setMenuMessage={setMenuMessage}/>
      </div>
    </>

  )
};

export default BusinessManageMenuPage;