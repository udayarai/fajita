// docs: https://vitejs.dev/guide/env-and-mode.html
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export async function createMenu(foodName, restaurantId, price, quantity, description, category, image, ingredients, token) {
    const payload = {
        foodName: foodName,
        restaurantId: restaurantId,
        price: price,
        quantity: quantity,
        description: description,
        category: category,
        image: image,
        ingredients: ingredients,
    };

    const requestOptions = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload),
    };

    const response = await fetch(`${BACKEND_URL}/menuItem`, requestOptions);

    if (response.status !== 201) {
        throw new Error(`Failed to create menu item. Status code: ${response.status}`);
    }

    const responseData = await response.json();
    return responseData.menuItem;  //return the created menu item (single object)
}

export async function getAllMenuItems(restaurantId, token) {
    const requestOptions = {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`
        },
    };

    const response = await fetch(`${BACKEND_URL}/menuItem/${restaurantId}`, requestOptions);

    if (response.status !== 200) {
        throw new Error(`Failed to fetch menu items. Status code: ${response.status}`);
    }
    
    const responseData = await response.json();
    return responseData; //this is array of menu items
}