import { useEffect, useState } from "react";
import { createMenu, editMenu } from "../../services/menuItem";
import "./BusinessMenuForm.css";
import { uploadSingleImage } from "../../services/cloudinary";

export const BusinessMenuForm = ({
  setItems,
  token,
  setToken,
  dialog,
  errorMessage,
  setErrorMessage,
  setMenuMessage,
  existingItem = null,
}) => {
  const [foodName, setFoodName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [error, setError] = useState(null);
  const [submitting, setSubmiting] = useState(false);
  const [imageFile, setImageFile] = useState("");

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

  const ingredientsEqual = () => {
    for (let ingredient of ingredients) {
      for (let existingIngredient of existingItem.ingredients) {
        if (ingredient !== existingIngredient) {
          return false;
        }
      }
    }

    return true;
  };

  const getUpdates = () => {
    //checks if values have changed, if so, are added to updates object for calling editMenu service
    const updates = {};
    if (foodName !== existingItem.foodName) updates.foodName = foodName;
    if (price !== existingItem.price) updates.price = price;
    if (description !== existingItem.description)
      updates.description = description;
    if (category !== existingItem.category) updates.category = category;
    if (image !== existingItem.image) updates.image = image;
    if (!ingredientsEqual()) updates.ingredients = ingredients;
    return updates;
  };

  async function handleFileChange(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/"))
      return setError("Only image files are allowed");

    if (file.size > 5 * 1024 * 1024) return setError("Image must be under 5MB");

    setImageFile(file);
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);

    if (!existingItem && !imageFile) return setError("Please select an image");

    let imageUrl = image;

    try {
      setSubmiting(true);

      if (imageFile) {
        const formData = new FormData();
        formData.append("image", imageFile);

        const res = await uploadSingleImage(formData);

        if (!res || !res.data?.imageUrl) {
          throw new Error("Image upload failed");
        }

        imageUrl = res.data.imageUrl;
      }
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setSubmiting(false);
    }

    let result;

    if (existingItem) {
      //edit menu item
      const updates = getUpdates();
      if (imageFile) {
        updates.image = imageUrl;
      }
      result = await editMenu(updates, existingItem._id, token);
    } else {
      //add menu item
      result = await createMenu(
        foodName,
        price,
        description,
        category,
        imageUrl,
        ingredients.split(","),
        token
      );
    }

    if (!result.ok) {
      if (result.status === 401) {
        //this is an auth error which likely means their session has timed out
        return setToken(null);
      }

      return setErrorMessage(result.error);
    }

    dialog.current.close();
    clearFields();
    setItems((prevItems) => {
      if (existingItem) {
        const newArray = [...prevItems];
        const existingItemIndex = newArray.findIndex(
          (item) => item._id === existingItem._id
        );
        newArray[existingItemIndex] = result.data.menuItem;
        return newArray;
      }
      return [...prevItems, result.data.menuItem];
    });
    setMenuMessage(null);
  };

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
    handler(event.target.value);
  };

  return (
    <div className="menu-form-container">
      <button
        onClick={() => {
          dialog.current.close();
          if (!existingItem) {
            clearFields();
          }
        }}
        className="close-button"
      >
        X
      </button>
      <h2 className="add-menu-item-title">
        {existingItem ? "Edit" : "Add"} Menu Item
      </h2>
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

        <label htmlFor="image">Image:</label>
        <input
          id="image"
          name="image"
          type="file"
          onChange={(e) => handleFileChange(e)}
        />

        <label htmlFor="ingredients">Ingredients:</label>
        <input
          id="ingredients"
          type="text"
          value={ingredients}
          onChange={(e) => handleChange(e, setIngredients)}
        />
        {errorMessage && (
          <p style={{ color: "red", marginTop: "0" }}>{errorMessage}</p>
        )}
        <input
          type="submit"
          disabled={submitting}
          value={submitting ? "Uploading..." : existingItem ? "Edit" : "Add"}
        />
      </form>
    </div>
  );
};

export default BusinessMenuForm;