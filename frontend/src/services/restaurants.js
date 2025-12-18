// docs: https://vitejs.dev/guide/env-and-mode.html
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const responseHandler = async (response) => {
  const data = await response.json();

  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      error: data.message ?? "An error has occurred", //?? means if data.message is null or undefined, it will use the string instead
    };
  }

  return {
    ok: true,
    data,
  };
};

export const createRestaurant = async (
  companyName,
  email,
  password,
  confirmPassword,
  address
) => {
  const payload = {
    companyName,
    email,
    password,
    confirmPassword,
    address,
  };

  const requestOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  };

  const response = await fetch(
    `${BACKEND_URL}/restaurants/new`,
    requestOptions
  );

  return responseHandler(response);
};

export const logInRestaurant = async (email, password) => {
  const payload = {
    email,
    password,
  };

  const requestOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  };

  const response = await fetch(
    `${BACKEND_URL}/restaurants/login`,
    requestOptions
  );
  console.log(response);

  return responseHandler(response);
};

export const updateRestaurantInfo = async (token, updates) => {
  const payload = {
    updates,
  };
  const requestOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  };

  const response = await fetch(
    `${BACKEND_URL}/restaurants/updateinfo`,
    requestOptions
  );

  return responseHandler(response);
};

export const getRestaurantMenuItems = async (token) => {
  const requestOptions = {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await fetch(
    `${BACKEND_URL}/restaurants/menuitems`,
    requestOptions
  );

  return responseHandler(response);
};

export const getRestaurantOrderHistory = async (token) => {
  const requestOptions = {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await fetch(
    `${BACKEND_URL}/restaurants/orderhistory`,
    requestOptions
  );

  return responseHandler(response);
};

export async function getRestaurants(token) {
  const response = await fetch(`${BACKEND_URL}/restuarants`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = response.json();
  return data;
}
