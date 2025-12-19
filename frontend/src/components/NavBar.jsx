import { NavLink } from "react-router-dom";

const NavBar = () => {
    return (
        <header>
            <NavLink
                to="/"
                className={({ isActive, isPending }) =>
                    isPending ? "pending nav-item nav-link" : isActive ? "active nav-item nav-link" : "nav-item nav-link"
            }>
                Homepage
            </NavLink>
            <NavLink
                to="/login"
                 className={({ isActive, isPending }) =>
                    isPending ? "pending nav-item nav-link" : isActive ? "active nav-item nav-link" : "nav-item nav-link"
            }>
                Log In
            </NavLink>
            <NavLink
                to="/signup"
                 className={({ isActive, isPending }) =>
                    isPending ? "pending nav-item nav-link" : isActive ? "active nav-item nav-link" : "nav-item nav-link"
            }>
                Sign up
            </NavLink>
            <NavLink 
                 to="/"
                onClick={() => localStorage.removeItem("token")}
                className="nav-item nav-link">
                Log Out
            </NavLink>
        </header>
    )
}

export default NavBar;