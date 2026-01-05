// docs: https://vitejs.dev/guide/env-and-mode.html
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

import { responseHandler } from "./restaurants";

export async function createMenu(
  foodName,
  price,
  description,
  category,
  image,
  ingredients,
  token
) {
  const payload = {
    foodName: foodName,
    price: price,
    description: description,
    category: category,
    image: image,
    ingredients: ingredients,
  };

  const requestOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  };

  const response = await fetch(`${BACKEND_URL}/menuItem`, requestOptions);

  return responseHandler(response);
}

export async function editMenu(updates, menuItemId, token) {
  const payload = {
    updates, 
    menuItemId
  };

  const requestOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  };

  const response = await fetch(`${BACKEND_URL}/menuItem/edit`, requestOptions);

  return responseHandler(response);
}

export async function removeMenuItem(menuItemId, token) {
  const payload = {
    menuItemId
  };

  const requestOptions = {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  };

  const response = await fetch(`${BACKEND_URL}/menuItem/remove`, requestOptions);

  return responseHandler(response);
}

export async function getAllMenuItems(restaurantId, token) {
  const requestOptions = {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await fetch(
    `${BACKEND_URL}/menuItem/${restaurantId}`,
    requestOptions
  );

  if (response.status !== 200) {
    throw new Error(
      `Failed to fetch menu items. Status code: ${response.status}`
    );
  }

  const responseData = await response.json();
  return responseData; //this is array of menu items
}


export async function changeItemAvailability(token, menuItemId, toggleStatus) {
  const payload = {
    menuItemId,
    toggleStatus
  };

  const requestOptions = {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  };

  const response = await fetch(`${BACKEND_URL}/menuItem`, requestOptions);
  return responseHandler(response);
}