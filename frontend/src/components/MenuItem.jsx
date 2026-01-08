import { useState } from "react"
import "./MenuItem.css";

function MenuItem({ item, order, setOrder }) {
    const [quantity, setQuantity] = useState(1);

    return (
        <div className="menu-item">
            <h2>{item.foodName}</h2>
            <img className="menuItemImage" src={item.image  || "https://st.depositphotos.com/2208320/2296/v/600/depositphotos_22964970-stock-illustration-restaurant-sign-menu-fork-knife.jpg"}
            />
            <p className="menu-item-description">{item.description}</p>
            <p className="menu-item-price">Price: £{item.price}</p>
            <div className="menu-item-actions">
            <input
                type="number"
                min="1" 
                value={quantity}
                onChange={e => setQuantity(Number(e.target.value))}
                />
            <button onClick={ () => {
                const currentItem = order.find(i => i.item === item._id);
                if (currentItem) {
                    currentItem.quantity += quantity;
                } else {
                    setOrder([
                        ...order,
                        {
                            item: item._id,
                            foodName: item.foodName,
                            price: item.price,
                            quantity: quantity
                        }
                    ]);
                }
            }}> Add </button>

            <button onClick={() => {
                const currentItem = order.find(i => i.item === item._id);
                if (currentItem) {
                    currentItem.quantity -= quantity;
                    if (currentItem.quantity <= 0){
                        const updatedOrder = order.filter(i => i.item !== item._id); 
                        setOrder(updatedOrder)
                    }
                }
            }
            }> Remove </button>
            </div>
        </div>
    )
}


export default MenuItem;