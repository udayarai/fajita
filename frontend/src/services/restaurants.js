// docs: https://vitejs.dev/guide/env-and-mode.html
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export const responseHandler = async (response) => {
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
    status: response.status,
    data,
  };
};

const getData = async (token, endpoint) => {
  const requestOptions = {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await fetch(`${BACKEND_URL}${endpoint}`, requestOptions);

  return responseHandler(response);
};

export const createRestaurant = async (
  companyName,
  email,
  password,
  confirmPassword,
  postcode,
  labels
) => {
  const payload = {
    companyName,
    email,
    password,
    confirmPassword,
    postcode,
    labels,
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

  return responseHandler(response);
};

export const updateRestaurantInfo = async (token, payload) => {
  const requestOptions = {
    method: "PATCH",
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

export const getRestaurantInfo = (token) => getData(token, "/restaurants/info");

export const getRestaurantOrderHistory = (token) =>
  getData(token, "/restaurants/orderhistory");

export const getRestaurantMenuItems = (token) =>
  getData(token, "/restaurants/menuitems");

export const getRestaurants = async () => {
  const response = await fetch(`${BACKEND_URL}/restaurants`);
  return responseHandler(response);
};


export const getNearbyRestaurants = async(postcode) => {
  const response = await fetch(`${BACKEND_URL}/restaurants/${postcode}`)
  return responseHandler(response);
}

export const getRestaurantData = async(restaurantId) => {
  // TODO: Create endpoint to get data by resturant ID
  const response = await fetch(`${BACKEND_URL}/restaurants/${restaurantId}`)
  return responseHandler(response);
}