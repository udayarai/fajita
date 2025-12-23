import "./BusinessMenuItem.css";

function BusinessMenuItem({ item }) {
    return (
        <div className="menu-item">
            <h4 className="food-title">{item.foodName}</h4>
            <p className="food-price">£{item.price}</p>
            {/* <p>{item.description}</p>
            <p>{item.category}</p> */}
            {item.image && <img src={item.image} alt={item.foodName} />}
            <button className="edit-button">Edit</button>
        </div>
    )
}


export default BusinessMenuItem;