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

export async function login(email, password) {

  const payload = {
    email: email,
    password: password,
  };

  const requestOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  };

  const response = await fetch(`${BACKEND_URL}/tokens`, requestOptions);

  // docs: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/201
  return response;
}

export async function signup(
  firstName,
  lastName,
  email,
  password,
  confirmPassword
) {
  const payload = {
    firstName: firstName,
    lastName: lastName,
    email: email,
    password: password,
    confirmPassword: confirmPassword,
  };

  const requestOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  };
  const response = await fetch(`${BACKEND_URL}/customers`, requestOptions);

  // docs: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/201
  return response;
}

export const updateCustomerInfo = async (token, payload) => {
  const requestOptions = {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  };

  const response = await fetch(
    `${BACKEND_URL}/customers/updateCustomer`,
    requestOptions
  );

  return responseHandler(response);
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
export const getCustomerInfo = (token) =>
  getData(token, "/customers/getCustomerInfo");

export const getFavouriteRestaurants = (token) =>
  getData(token, "/customers/favourites");

export const toggleFavouriteRestaurant = async (token, restaurantId, favourite) => {
  const payload = {
    restaurantId,
    favourite
  }

  const requestOptions = {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  };

  const response = await fetch(
    `${BACKEND_URL}/customers/favourites`,
    requestOptions
  );

  return responseHandler(response);
};

//get user id from token
export const getUserIdFromToken = (token) => {
  if (!token) return null;

  try {
    // Standard JWT decoding: split by '.' and grab the second part (payload)
    const base64Url = token.split(".")[1]; //token is split into three parts by ., [1] is payload
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/"); //convert base64Url into base64 replace all - with + and _ with /
    const payload = JSON.parse(window.atob(base64)); //decodes base64 to plain text resulting in string

    // .sub is the user mongodb id so we are returning this
    return payload.sub;
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};
