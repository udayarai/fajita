import { useLocation } from "react-router-dom";

function Success() {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const sessionId = queryParams.get("session_id");

    return (
        <div style={{ padding: "2rem", textAlign: "center" }}>
            <h1>Payment Successful!</h1>
            <p>Thank you for your order.</p>
            {sessionId && <p>Session ID: {sessionId}</p>}
        </div>
    );
}

export default Success;
