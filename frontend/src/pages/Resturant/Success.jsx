import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getUserIdFromToken } from "../../services/authentication";
import { createOrderRating } from "../../services/order";
import '../Resturant/Success.css'
import StarIcon from "./Stars";

function Success() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const sessionId = queryParams.get("session_id");
  const [rating, setRating] = useState(0);
  const [rated, setRated] = useState(false);
  const [hoverValue, setHoverValue] = useState(undefined);

  //clear local storage on successful payment
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = getUserIdFromToken(token);
    if (userId) {
      localStorage.removeItem(`order_${userId}`);
      localStorage.removeItem(`restaurant_${userId}`);
    }
  }, []);

  const stars = Array(5).fill(0);

  const colors = {
    orange: "#F2C265",
    grey: "#a9a9a9",
  };

  const handleMouseOverStar = (value) => {
    setHoverValue(value);
  };

  const handleMouseLeaveStar = () => {
    setHoverValue(undefined);
  };

  const handleClickRating = (value) => {
  if (!rated) setRating(value);
};

  const handleSubmitRating = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("You must be logged in");

      // const userId = getUserIdFromToken(token);
      const orderID = queryParams.get("order_id")
      if (!orderID) return alert("No order found");
      console.log({orderID})

      await createOrderRating(orderID, rating, token);
      setRated(true);
    } catch (err) {
      console.error(err);
      alert("Failed to submit rating");
    }
  };

  return (
    <div>
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1 className="paymentTitle">Payment Successful!</h1>
        <p>Thank you for your order.</p>
        {sessionId && <p>Session ID: {sessionId}</p>}
      </div>

      <div>
        {!rated ? (
          <div>
            <h2 className="thankRating">Rate your order:</h2>
            <div>
              {stars.map((_, index) => (
                <StarIcon
                  key={index}
                  value={rating}
                  color={
                    (hoverValue || rating) > index ? colors.orange : colors.grey
                  }
                  onClick={() => handleClickRating(index + 1)}
                  onMouseOver={() => handleMouseOverStar(index + 1)}
                  onMouseLeave={() => handleMouseLeaveStar()}
                />
              ))}
            </div>
            <button className="ratingSubmitButton" onClick={handleSubmitRating} disabled={rating === 0}>
              Submit Rating
            </button>
          </div>
        ) : (
          <h2 className="thankRating">Thanks for your rating!</h2>
        )}
      </div>
    </div>
  );
}

export default Success;
