import "./BusinessMenuItem.css";

function BusinessMenuItem({ item }) {
    return (
        <div className="menu-item">
            <h4>{item.foodName}</h4>
            <p>£{item.price}</p>
            <p>x{item.quantity}</p>
            <p>{item.description}</p>
            <p>{item.category}</p>
            {item.image && <img src={item.image} alt={item.foodName} />}
        </div>
    )
}


export default BusinessMenuItem;