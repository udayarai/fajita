import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getUserIdFromToken } from "../../services/authentication";

function Success() {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const sessionId = queryParams.get("session_id");

    //clear local storage on successful payment
    useEffect(() => {
        const token = localStorage.getItem("token");
        const userId = getUserIdFromToken(token);
        if (userId) {
            localStorage.removeItem(`order_${userId}`);
            localStorage.removeItem(`restaurant_${userId}`);
        }
    }, [])

    return (
        <div style={{ padding: "2rem", textAlign: "center" }}>
            <h1>Payment Successful!</h1>
            <p>Thank you for your order.</p>
            {sessionId && <p>Session ID: {sessionId}</p>}
        </div>
    );
}

export default Success;
