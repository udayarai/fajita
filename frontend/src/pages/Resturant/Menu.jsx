import { useState, useEffect } from "react"
import { getAll } from "../../../../api/controllers/menuItem";
import { useNavigate } from "react-router-dom";

import MenuItem from "./MenuItem";                                                                                                                                                                                                                                                       

function Menu() {
    const navigate = useNavigate();
    const [items, setItems] = useState([]);

   useEffect(() => {
    const token = localStorage.getItem("token");
        if (!token) {
        navigate("/login");
            return;
        }
        const loggedIn = token !== null;
        if (loggedIn) {
        getAll(token)
         .then((data) => {
            setItems(data.MenuItem)
         .catch((err) => {
            console.error(err)
            navigate("/login")
         })
        });
    }
}, [navigate])

    return (
        <div>
           {items.map(item => (
            <MenuItem 
            key={item._id}
            item={item}
            />
           )
           )}
        </div>
    )
}   

export default Menu