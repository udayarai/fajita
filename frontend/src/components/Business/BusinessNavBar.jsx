import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";

/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
import "../NavBar.css";
library.add(fas, far, fab);

const NavBar = () => {
  return (
    <header>
      <div className="navBar" style={{backgroundColor: "var(--colour-brown)"}}>
        {/* redirect to homepage */}
        <NavLink
          to="/business"
          className={({ isActive, isPending }) =>
            isPending
              ? "pending nav-item nav-link"
              : isActive
                ? "active nav-item nav-link"
                : "nav-item nav-link"
          }
        >
          <h1 className="home">
            MEALDASH <FontAwesomeIcon className="logoIcon" icon="fa-solid fa-briefcase" />
          </h1>
        </NavLink>

        <div className="linksContainer">
          {/* redirect to log in */}
          <div className="links" title="Log In">
            <NavLink
              to="/business/login"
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

          {/* redirect to account settings or log in page without token */}
          <div className="links" title="Account Settings">
            <NavLink
              to="/business/account"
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

          {/* redirects to customer side */}
          <div className="links" title="Mealdash">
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
                <FontAwesomeIcon className="businessIcon" icon="fa-pizza-slice" />
            </NavLink>
          </div>

          {/* logs out user */}
          <div className="links" title="Log Out">
            <NavLink
              to="/business/login"
              onClick={() => localStorage.removeItem("businessToken")}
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
