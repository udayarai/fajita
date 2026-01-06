// docs: https://vitejs.dev/guide/env-and-mode.html
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export async function createCheckoutSession(order, restaurantId, token) {
    const payload = {
        items: order,
        restaurantId: restaurantId
    };

    const response = await fetch(`${BACKEND_URL}/payment/create-checkout-session`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(payload)
    });

    if (response.status !== 200) {
        throw new Error(
            `Failed to create checkout session. Status code: ${response.status}`
        );
    }

    return response.json(); //this should be the url 
}