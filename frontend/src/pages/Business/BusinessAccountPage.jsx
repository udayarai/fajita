import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BusinessMenuForm from "./BusinessMenuForm";
import BusinessMenu from "./BusinessMenu";

export const BusinessAccountPage = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const loggedIn = token !== null;

    if (!loggedIn) {
      return navigate("/business/login");
    }
  });

  return (
    <>
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", gap: "150px"  }}>
        <BusinessMenuForm items={items} setItems={setItems}/>
        <BusinessMenu items={items} setItems={setItems}/>
    </div>
    </>
  )
};

export default BusinessAccountPage;