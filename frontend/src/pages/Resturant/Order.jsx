import MenuItem from "../../components/MenuItem";

//display order information
//total the sum of the order - possibly done in the menuitem ccomponent?
//create confirm order button that sends the order to the database

function Order() {
  const [items, setItems] = useState([]);

    // useeffect if logged in - no setitems data as it isn't in database ?
  //handelclick function

  return (
    <div>
      <h1>Your order:</h1>
      {items.map((item) => (
        <MenuItem key={item._id} item={item} />
      ))}
      <p> order total </p>
      <button onClick=""> confirm order </button>
    </div>
  );
}

export default Order;
