// docs: https://vitejs.dev/guide/env-and-mode.html
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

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
  address,
) {
  const payload = {
    firstName: firstName,
    lastName: lastName,
    email: email,
    password: password,
    confirmPassword: confirmPassword,
    address: address,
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

export const updateCustomerInfo = async (updates, token ) => {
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
    `${BACKEND_URL}/customer/updateCustomer`,
    requestOptions
  );
return response;
}

export const getCustomerInfo = async (customerId, token) => {
  console.log("Update customer info")

  const requestOptions = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(customerId),
  };

const response = await fetch(
    `${BACKEND_URL}/customer/getCustomerInfo`,
    requestOptions
  );
  return response;
}
