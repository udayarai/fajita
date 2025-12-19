import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRestaurantInfo } from "../../services/restaurants";
import { updateRestaurantInfo } from "../../services/restaurants";
// import { updateRestaurantInfo } from "../../../../api/controllers/restaurants";
// import BusinessMenuForm from "./BusinessMenuForm";
// import BusinessMenu from "./BusinessMenu";

export function BusinessAccountPage() {
    const token = localStorage.getItem("businessToken");
    const [restaurant, setRestaurant] = useState("")
    const navigate = useNavigate();

    
    useEffect(() => {
        if (!token) {
            return navigate("/business/login");
        } 
    }, [token, navigate]);

    useEffect(() => {

        const RestaurantInfo = async () => {
            const response = await getRestaurantInfo(token);
            if (!response.ok) {
                return <>Something went wrong!</>;
            }

            const restaurant = {
                companyName: response.data.restaurant.companyName, 
                email: response.data.restaurant.email,
                address: response.data.restaurant.address,
                // labels: response.data.restaurant.labels,
                description: response.data.restaurant.description,
                password: response.data.restaurant.password,
            }

            setRestaurant(restaurant);
        };

        if (!restaurant){
            RestaurantInfo();
        }
    });

    const updateCompanyNameChange = (event) => {
        setRestaurant({
        ...restaurant,
        companyName: event.target.value,
        });
        }
    
    const updateEmailChange = (event) => {
        setRestaurant({
        ...restaurant,
        email: event.target.value,
        });
        }
    const updatePasswordChange = (event) => {
        setRestaurant({
        ...restaurant,
        password: event.target.value,
        });
        }
    const updateAddressChange = (event) => {
        setRestaurant({
        ...restaurant,
        address: event.target.value,
        });
        }
    const updateDescriptionChange = (event) => {
        setRestaurant({
        ...restaurant,
        description: event.target.value,
        });
        }

    const updateLabelsChange = (event) => {
        setRestaurant({
        ...restaurant,
        labels: event.target.value,
        });
        }

    const handleUpdateAccount = async (e) => {
        e.preventDefault();
        try {
            const response = await updateRestaurantInfo(token, restaurant);

            if (response.ok) {
                // to trigger a refresh 
                setRestaurant(restaurant)
                alert("Your account was updated!")
            }
        } catch (error) {
            console.error("Update failed:", error);
            alert("Could not update your account details.");
        }
    };
    return (
        <div>
        <h2>Update your account @{restaurant.companyName}</h2>
            <form>
            <label>Current Company Name:</label>
            <input
                id="companyName"
                type="text"
                value={restaurant.companyName}
                onChange={updateCompanyNameChange}
            />
            <button onClick={handleUpdateAccount}>Update Company Name</button>
            </form>
        <h2>Email</h2>
            <form>
            <label>Current Email:</label>
            <input
            id="email"
            type="text"
            value={restaurant.email}
            onChange={updateEmailChange}
            />
        </form>
        <h2>Password</h2>
            <form>
            <label>Current Password:</label>
            <input
            id="password"
            type="password"
            value={restaurant.password}
            onChange={updatePasswordChange}
            />
        </form>
        <h2>Address</h2>
            <form>
            <label>Current Address:</label>
            <input
            id="address"
            type="text"
            value={restaurant.address}
            onChange={updateAddressChange}
            />
        </form>
        <h2>Description</h2>
            <form>
            <label>Current Description:</label>
            <input
            id="description"
            type="text"
            value={restaurant.description}
            onChange={updateDescriptionChange}
            />
        </form>
        <h2>Labels</h2>
            <form>
            <label>Current Labels:</label>
            <input
            id="labels"
            type="text"
            value={restaurant.labels}
            onChange={updateLabelsChange}
            />
        </form>
        </div>
    );
}

export default BusinessAccountPage;