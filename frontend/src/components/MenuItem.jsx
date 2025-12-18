import { useState } from "react"


function MenuItem({ item, order, setOrder }) {

    // const [order, setOrder] = useState([])
    const [quantity, setQuantity] = useState(1)

    return (
        <div>
            <h1>{item.foodName}</h1>
            <p>{item.price}</p>
            <p>{quantity}</p>
            <input
                type="number"
                min="1" //removed '
                value={quantity}
                onChange={e => setQuantity(Number(e.target.value))}
                />
            <button onClick={ () => {
                setOrder([
                    ...order,
                    {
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