import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createMenu } from "../../services/menuItem";
import "./BusinessMenuForm.css";

export const BusinessMenuForm = ({setItems, token, dialog}) => {
  const [foodName, setFoodName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(""); 
  const [ingredients, setIngredients] = useState(""); 
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    dialog.current.close();
    try {
      const menuItem = await createMenu(foodName, price, description, category, image, ingredients.split(","), token);
      clearFields();
      setItems(prevItems => [...prevItems, menuItem]);
    } catch (err) {
      console.error(err);
      return navigate("/business/login");
    }
  }

  const clearFields = () => {
    setFoodName("");
    setPrice("");
    setDescription("");
    setCategory("");
    setImage("");
    setIngredients("");
  };

  const handleChange = (event, handler) => {
    handler(event.target.value)
  }

  return (
    <div className="menu-form-container">
        <button onClick={() => {
          dialog.current.close()
          clearFields();
        }}
          className="close-button">X</button>
      <h2 className="add-menu-item-title">Add Menu Item</h2>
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

        <input type="submit" value="Add" />
      </form>
    </div>
  );
}

export default BusinessMenuForm;