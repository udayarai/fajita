import { useEffect, useState } from "react";
import { createMenu } from "../../services/menuItem";
import "./BusinessMenuForm.css";

export const BusinessMenuForm = ({setItems, token, dialog, errorMessage, setErrorMessage, setMenuMessage, existingItem=null}) => {
  const [foodName, setFoodName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(""); 
  const [ingredients, setIngredients] = useState(""); 

  useEffect(() => {
    if (existingItem) {
      setFoodName(existingItem.foodName);
      setPrice(existingItem.price);
      setDescription(existingItem.description);
      setCategory(existingItem.category);
      setImage(existingItem.image);
      setIngredients(existingItem.ingredients);
    } 
  }, [existingItem]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    let result;

    if (existingItem) { //edit menu item
      result = [];
    } else { //add menu item
      result = await createMenu(foodName, price, description, category, image, ingredients.split(","), token);
    } 
    
    if (!result.ok) {
      setErrorMessage(result.error);
      return;
    }

    dialog.current.close();
    clearFields();
    setItems(prevItems => [...prevItems, result.data.menuItem]);
    setMenuMessage(null);
  }

  const clearFields = () => {
    setFoodName("");
    setPrice("");
    setDescription("");
    setCategory("");
    setImage("");
    setIngredients("");
    setErrorMessage("");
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
          required
        />

        <label htmlFor="price">Price:</label>
        <input
          id="price"
          type="number"
          value={price}
          onChange={(e) => handleChange(e, setPrice)}
          required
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
        {errorMessage && <p style={{color: "red", marginTop: "0"}}>{errorMessage}</p>}
        <input type="submit" value={
          existingItem ? "Edit" : "Add"
        } />
      </form>
    </div>
  );
}

export default BusinessMenuForm;