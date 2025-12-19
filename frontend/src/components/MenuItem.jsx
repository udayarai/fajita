import { useState } from "react"


function MenuItem({ item, order, setOrder }) {

    // const [order, setOrder] = useState([])
    const [quantity, setQuantity] = useState(1)

    return (
        <div>
            <h2>{item.foodName}</h2>
            <img src={item.img  || "https://st.depositphotos.com/2208320/2296/v/600/depositphotos_22964970-stock-illustration-restaurant-sign-menu-fork-knife.jpg"}/>
            <p>Price: £{item.price}</p>
            {/* <p>{quantity}</p> */}
            <input
                type="number"
                min="1" 
                value={quantity}
                onChange={e => setQuantity(Number(e.target.value))}
                />
            <button onClick={ () => {
                setOrder([
                    ...order,
                    {
                        itemId: item._id,
                        foodName: item.foodName,
                        price: item.price,
                        quantity: quantity
                    }
                ]);
            }}> Add to order </button>
        </div>
    )
}


export default MenuItem;