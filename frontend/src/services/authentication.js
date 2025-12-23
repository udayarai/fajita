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
    data
  }
}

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
  confirmPassword,
  // address,
) {
  const payload = {
    firstName: firstName,
    lastName: lastName,
    email: email,
    password: password,
    confirmPassword: confirmPassword,
    // address: address,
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

export const updateCustomerInfo = async (token, updates) => {
  console.log("Update customer info")
  console.log(updates)

  const requestOptions = {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updates),
  };

const response = await fetch(
    `${BACKEND_URL}/customers/updateCustomer`,
    requestOptions
  );

return responseHandler(response);
}

const getData = async (token, endpoint) => {
    const requestOptions = {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token}`,
    }
  };
  const response = await fetch(`${BACKEND_URL}${endpoint}`, requestOptions);
  return responseHandler(response);
}
export const getCustomerInfo = (token) => getData(token, "/customers/getCustomerInfo");