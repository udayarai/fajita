import { useState } from "react"


function MenuItem({ item, order, setOrder }) {
    const [quantity, setQuantity] = useState(1);

    return (
        <div>
            <h2>{item.foodName}</h2>
            <img src={item.image  || "https://st.depositphotos.com/2208320/2296/v/600/depositphotos_22964970-stock-illustration-restaurant-sign-menu-fork-knife.jpg"}
            style={{width: "20%"}}/>
            <p>Price: £{item.price}</p>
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
            }}> Add to order </button>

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
            }> Remove from order </button>

            {/* <button onClick={() => {
                const currentItem = order.find(i => i.item === item._id);
                if (currentItem) {
                    const updatedOrder = order.filter(i => i.item !== item._id); 
                    setOrder(updatedOrder)
                }
            }
            }>Remove</button> */}
        </div>
    )
}


export default MenuItem;