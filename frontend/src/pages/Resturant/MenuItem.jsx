
  // if user is logged in:
  // button on click add to order array                                                                                                                                                                                                                                                                    

function MenuItem({foodName, price, quantity}) {
    return (
        <div>
            <h1>{foodName}</h1>
            <p>{price}</p>
            <p>{quantity}</p>               
            <button>add to order</button>
        </div>
    )
}   

export default MenuItem;