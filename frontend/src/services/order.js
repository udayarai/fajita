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

    const response = await fetch(`${BACKEND_URL}/orders/${orderID}/rating`, requestOptions);

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to submit rating");
    }

    return data;
}

export async function getOrderRating(restaurantId, token) {
  const response = await fetch(
    `${BACKEND_URL}/orders/restaurant/${restaurantId}/rating`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    console.log(response);
    throw new Error(data.message || "Failed to get ratings");
  }

  return data;
}