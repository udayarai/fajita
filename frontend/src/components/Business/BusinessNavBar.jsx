import { NavLink } from "react-router-dom";

const BusinessNavBar = () => {
    return (
        <header>
            <NavLink
                to="/business/dashboard"
                className={({ isActive, isPending }) =>
                    isPending ? "pending nav-item nav-link" : isActive ? "active nav-item nav-link" : "nav-item nav-link"
            }>
                Dashboard
            </NavLink>
            <NavLink
                to="/business/manage"
                 className={({ isActive, isPending }) =>
                    isPending ? "pending nav-item nav-link" : isActive ? "active nav-item nav-link" : "nav-item nav-link"
            }>
                Manage
            </NavLink>
            <NavLink 
                 to="/business/login"
                onClick={() => localStorage.removeItem("businessToken")}
                className="nav-item nav-link">
                Log Out
            </NavLink>
        </header>
    )
}

export default BusinessNavBar;