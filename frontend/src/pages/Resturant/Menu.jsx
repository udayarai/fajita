import { useState, useEffect } from "react";
import { getAllMenuItems } from "../../services/menuItem";
import { useNavigate, useParams } from "react-router-dom"; //useParams needed to extract query parameter for restaurantId
import { createOrder } from "../../services/order";
import MenuItem from "../../components/MenuItem";

function Menu() {
    const navigate = useNavigate();
    const [items, setItems] = useState([]);
    const [order, setOrder] = useState([]);
    const { restaurantId } = useParams();      //get the restaurantId parameter from restaurant page when it forwards to menu


    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login");
            return;
        }
        const loggedIn = token !== null;
        if (loggedIn) {
            getAllMenuItems(restaurantId, token)
                .then((data) => {
                    console.log(data)
                    //was setItems(data.MenuItem) but backend is passing menuItems
                    setItems(data.menuItems);
                }).catch((err) => {           //moved catch outside after promise
                    console.error(err);
                    navigate("/login");
                });
        }
    }, [navigate, restaurantId]); //added dependency restaurantId

    //calculate total - required for order - order is an array
    const total = order.reduce((sum, item) => sum + item.price * item.quantity, 0); //sum is the accumulator with initial value of 0

    //place order function
    const handlePlaceOrder = async () => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login");
            return;
        }

        //send data from front end to backend using frontend order service
        try {
            const response = await createOrder(order, total, restaurantId, new Date(), token);
            console.log("order created", response.orderId);
            setOrder([]); //clear cart
            //can navigate to other pages like checkout 
        } catch (err) {
            console.error(err);
            alert("Failed to place order")
        }
    }

    return (
        <div>
            <button onClick={handlePlaceOrder}>Place order</button>
            <div>
                {items.map((item) => (
                    <MenuItem
                        key={item._id}
                        item={item}
                        order={order}
                        setOrder={setOrder} /> //already passing state as a prop
                ))}
            </div>
        </div>
    );
}

export default Menu;
