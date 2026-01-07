// docs: https://vitejs.dev/guide/env-and-mode.html
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export async function createOrder(order, total, restaurantId, createdAt, token) {
    const payload = {
        itemsOrdered: order,
        total: total,
        restaurantId: restaurantId,
        createdAt: createdAt
    }
    const requestOptions = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload),
    };

    const response = await fetch(`${BACKEND_URL}/orders`, requestOptions);

    if (response.status !== 201) {
        throw new Error(`Failed to create order. Status code: ${response.status}`);
    }

    const responseData = await response.json();
    return responseData; 
}

export async function createOrderRating(orderID, serviceRating, token) {
  const payload = {
    orderID,
    serviceRating
  };
  const requestOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(payload),
  };

    const response = await fetch(`${BACKEND_URL}/orderID/rating`, requestOptions);

    if (response.status !== 201) {
        throw new Error(`Failed to create order. Status code: ${response.status}`);
    }

    const responseData = await response.json();
    return responseData; 
}