import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const BusinessDashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const loggedIn = token !== null;

    if (!loggedIn) {
      return navigate("/business/login");
    }
  });

  return (
    <>
      <h2>This is the Business Dashboard</h2>
      <p>Soon, you will be able to view and edit your menu, as well as see your restaurant order history</p>
    </>
  )
};