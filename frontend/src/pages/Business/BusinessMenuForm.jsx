import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createMenu } from "../../services/menuItem";

export const MenuItemForm = ({setItems}) => {
  const [foodName, setFoodName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(""); 
  const [ingredients, setIngredients] = useState(""); 
  const [token, setToken] = useState(localStorage.getItem("token"));
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
      return navigate("/business/login");
    }
  }, [token, navigate]);


  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const menuItem = await createMenu(foodName, price, quantity, description, category, image, ingredients, token);
      setItems(prevItems => [...prevItems, menuItem]);
      // if (!result.ok) {
      //   return navigate("/business/login");
      // }

      // const newToken = result.data.token;
      // setToken(newToken);

    } catch (err) {
      console.error(err);
      return navigate("/business/signup");
    }
  }

  const handleChange = (event, handler) => {
    handler(event.target.value)
  }

  return (
    <>
      <h2>Manage Menu</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="foodName">Food Name:</label>
        <input
          id="foodName"
          type="text"
          value={foodName}
          onChange={(event) => handleChange(event, setFoodName)}
        />
        <label htmlFor="price">Price:</label>
        <input
          id="price"
          type="number"
          value={price}
          onChange={(event) => handleChange(event, setPrice)}
        />
        <label htmlFor="quantity">Quantity:</label>
        <input
          min="1"
          id="quantity"
          type="number"
          value={quantity}
          onChange={(event) => handleChange(event, setQuantity)}
        />
        <label htmlFor="quantity">Description:</label>
        <input
          id="description"
          type="text"
          value={description}
          onChange={(event) => handleChange(event, setDescription)}
        />
        <label htmlFor="quantity">Category:</label>
        <input
          id="category"
          type="text"
          value={category}
          onChange={(event) => handleChange(event, setCategory)}
        />
        <label htmlFor="quantity">Image:</label>
        <input
          id="image"
          type="url"
          value={image}
          onChange={(event) => handleChange(event, setImage)}
        />
        <label htmlFor="quantity">Ingredients:</label>
        <input
          id="ingredients"
          type="text"
          value={ingredients}
          onChange={(event) => handleChange(event, setIngredients)}
        />
        <input role="submit-button" id="submit" type="submit" value="Submit" />
      </form>
    </>
  );
}

export default MenuItemForm;