import { Link } from "react-router-dom";

import "./HomePage.css";

export function HomePage() {
  return (
    <div className="home">
      <h1>team fajita!</h1>
      <Link to="/signup">Sign Up</Link>
      <Link to="/login">Log In</Link>
    </div>
  );
}


//** MUST */
// resturant page
 // a resturant card component that displays the name, image
 // if you click the card, you can go to the resturant page
