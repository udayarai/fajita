import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createMenu } from "../../services/menuItem";
import "./BusinessMenuForm.css";


export const BusinessMenuForm = ({setItems}) => {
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
    <div className="menu-form-container">
      <h2>Add Menu Item</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="foodName">Food Name:</label>
        <input
          id="foodName"
          type="text"
          value={foodName}
          onChange={(e) => handleChange(e, setFoodName)}
        />

        <label htmlFor="price">Price:</label>
        <input
          id="price"
          type="number"
          value={price}
          onChange={(e) => handleChange(e, setPrice)}
        />

        <label htmlFor="quantity">Quantity:</label>
        <input
          id="quantity"
          type="number"
          value={quantity}
          onChange={(e) => handleChange(e, setQuantity)}
        />

        <label htmlFor="description">Description:</label>
        <input
          id="description"
          type="text"
          value={description}
          onChange={(e) => handleChange(e, setDescription)}
        />

        <label htmlFor="category">Category:</label>
        <input
          id="category"
          type="text"
          value={category}
          onChange={(e) => handleChange(e, setCategory)}
        />

        <label htmlFor="image">Image URL:</label>
        <input
          id="image"
          type="url"
          value={image}
          onChange={(e) => handleChange(e, setImage)}
        />

        <label htmlFor="ingredients">Ingredients:</label>
        <input
          id="ingredients"
          type="text"
          value={ingredients}
          onChange={(e) => handleChange(e, setIngredients)}
        />

        <input type="submit" value="Submit" />
      </form>
    </div>
  );
}

export default BusinessMenuForm;