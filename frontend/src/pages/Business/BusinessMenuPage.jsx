import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BusinessMenuForm from "../../components/Business/BusinessMenuForm";
import BusinessMenu from "../../components/Business/BusinessMenu";

export const BusinessMenuPage = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
      return navigate("/business/login");
    }
  }, [token, navigate]);

  return (
    <>
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", gap: "150px"  }}>
      <BusinessMenuForm setItems={setItems} token={token}/>
      <BusinessMenu items={items} setItems={setItems} token={token} setToken={setToken}/>
    </div>
    </>
  )
};

export default BusinessMenuPage;