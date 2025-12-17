

function Order() {
    return(
    <div>
        <h1>Your order:</h1>
        {/* //loop/map displaying all menuItems added */}
        <p>menuItem.foodname</p>
        <p>menuItem.price</p>
        <p>order.total</p>
        <button>confirm order</button>
     </div>
    )
}

export default Order