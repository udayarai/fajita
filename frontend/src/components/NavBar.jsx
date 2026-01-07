import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import { useEffect, useState } from "react";

/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
import "./NavBar.css";
library.add(fas, far, fab);

const NavBar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(Boolean(localStorage.getItem("token")));

  useEffect(() => {
    const updateLoginState = () => {
      setIsLoggedIn(Boolean(localStorage.getItem("token")));
    };

    window.addEventListener("login", updateLoginState);
    window.addEventListener("logout", updateLoginState);

    return () => {
      window.removeEventListener("login", updateLoginState);
      window.removeEventListener("logout", updateLoginState);
    };
  }, []);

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
          {/* redirect to log in - hidden when logged in */}
          {!isLoggedIn && (
            <div className="links" title="Log In">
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
          )}

          {/* redirect to order summary - hidden when logged out */}
          {isLoggedIn && (
            <div className="links" title="Order Summary">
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
          )}
          

          {/* redirect to account settings page - hidden when logged out */}
          {isLoggedIn && (
            <div className="links" title="Account Settings">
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
          )}
          

          {/* redirect to sign up - hidden when logged in*/}
          {!isLoggedIn && (
            <div className="links" title="Sign Up">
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
          )}

          {/* redirects to business - always available */}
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

          {/* logs out user - hidden when logged out */}
          {isLoggedIn && (
            <div className="links" title="Log Out">
            <NavLink
              to="/"
               onClick={() => {
                  localStorage.removeItem("token");
                  setIsLoggedIn(false);
                  window.dispatchEvent(new Event("logout")); 
                }}
              className="nav-item nav-link"
            >
              <FontAwesomeIcon
                className="logOutIcon"
                icon="fa-solid fa-right-to-bracket"
              />
            </NavLink>
          </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default NavBar;
