import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";

/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
import "../pages/Home/navBar.css";
library.add(fas, far, fab);

const NavBar = () => {
  return (
    <header>
      <div className="navBar">
        {/* redirect to homepage */}
        <NavLink
          to="/"
          className={({ isActive, isPending }) =>
            isPending
              ? "pending nav-item nav-link"
              : isActive
                ? "active nav-item nav-link"
                : "nav-item nav-link"
          }
        >
          <h1 className="home">
            MEALDASH <FontAwesomeIcon className="logoIcon" icon="fa-pizza-slice" />
          </h1>
        </NavLink>

        <div className="linksContainer">
          {/* redirect to log in */}
          <div className="links">
            <NavLink
              to="/login"
              className={({ isActive, isPending }) =>
                isPending
                  ? "pending nav-item nav-link"
                  : isActive
                    ? "active nav-item nav-link"
                    : "nav-item nav-link"
              }
            >
              <FontAwesomeIcon className="logInIcon" icon="fa-solid fa-user" />
            </NavLink>
          </div>

          {/* redirect to order summary or log in page without token */}
          <div className="links">
            <NavLink
              to="/menuItem/order-summary"
              className={({ isActive, isPending }) =>
                isPending
                  ? "pending nav-item nav-link"
                  : isActive
                    ? "active nav-item nav-link"
                    : "nav-item nav-link"
              }
            >
              <FontAwesomeIcon
                className="cartIcon"
                icon="fa-solid fa-cart-shopping"
              ></FontAwesomeIcon>
            </NavLink>
          </div>

          {/* redirect to account settings or log in page without token */}
          <div className="links">
            <NavLink
              to="/account"
              className={({ isActive, isPending }) =>
                isPending
                  ? "pending nav-item nav-link"
                  : isActive
                    ? "active nav-item nav-link"
                    : "nav-item nav-link"
              }
            >
              <FontAwesomeIcon
                className="settingsIcon"
                icon="fa-solid fa-gear"
              />
            </NavLink>
          </div>

          {/* redirect to sign up */}
          <div className="links">
            <NavLink
              to="/signup"
              className={({ isActive, isPending }) =>
                isPending
                  ? "pending nav-item nav-link"
                  : isActive
                    ? "active nav-item nav-link"
                    : "nav-item nav-link"
              }
            >
              <FontAwesomeIcon
                className="signUpIcon"
                icon="fa-solid fa-user-plus"
              />
            </NavLink>
          </div>

          {/* redirects to business */}
          <div className="links">
            <NavLink
              to="/business/signup"
              className={({ isActive, isPending }) =>
                isPending
                  ? "pending nav-item nav-link"
                  : isActive
                    ? "active nav-item nav-link"
                    : "nav-item nav-link"
              }
            >
              <FontAwesomeIcon
                className="businessIcon"
                icon="fa-solid fa-briefcase"
              />
            </NavLink>
          </div>

          {/* logs out user */}
          <div className="links">
            <NavLink
              to="/"
              onClick={() => localStorage.removeItem("token")}
              className="nav-item nav-link"
            >
              <FontAwesomeIcon
                className="logOutIcon"
                icon="fa-solid fa-right-to-bracket"
              />
            </NavLink>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
