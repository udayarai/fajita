import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCustomerInfo, updateCustomerInfo } from "../services/authentication";

export function CustomerAccountPage () {
    const token = localStorage.getItem("customerToken");
    const [customer, setCustomer] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        if (!token) {
            navigate("/customer/login");
        }
    }, [token, navigate]);

    useEffect(() => {
        const CustomerInfo = async () => {
            const response = await getCustomerInfo(token);
            if (!response.ok) {
                return <>Something went wrong!</>;
            }

            const customer = {
                firstName: response.data.customer.firstName,
                lastName: response.data.customer.lastName,
                email: response.data.customer.email,
                password: response.data.customer.password,
                address: response.data.customer.address,
            };

            setCustomer(customer);
        };

        if (!customer) {
            CustomerInfo();
        }
    });

    const updateFirstNameChange = (event) => {
        setCustomer({
            ...customer,
            firstName: event.target.value,
        });
    };

    const updateLastNameChange = (event) => {
        setCustomer({
            ...customer,
            lastName: event.target.value,
        });
    };

    const updateEmailChange = (event) => {
        setCustomer({
            ...customer,
            email: event.target.value,
        });
    };

    const updatePasswordChange = (event) => {
        setCustomer({
            ...customer,
            password: event.target.value,
        });
    };

    const updateAddressChange = (event) => {
        setCustomer({
            ...customer,
            address: event.target.value,
        });
    };

    const handleUpdateAccount = async (e) => {
        e.preventDefault();
        try {
            const response = await updateCustomerInfo(token, customer);

        if (response.ok) {
        // to trigger a refresh
            setCustomer(customer);
            alert("Your account was updated!");
        }
    } catch (error) {
        console.error("Update failed:", error);
        alert("Could not update your account details.");
        }
    };

    return (
        <div>

            <h1>Update your Account</h1>

            <h2>Update your Name @{customer.firstName} @{customer.lastName}</h2>
            <form>
                <label>Current First Name:</label>
                <input
                    id="firstName"
                    type="text"
                    value={customer.firstName}
                    onChange={updateFirstNameChange}
                />
                <button onClick={handleUpdateAccount}>Update First Name</button>
            </form>

            <form>
                <label>Current Last Name</label>
                <input 
                    id="lastName" 
                    type="text" 
                    value={customer.lastName} 
                    onChange={updateLastNameChange}
                />
                <button onClick={handleUpdateAccount}>Update Last Name</button>
            </form>

            <h2>Email</h2>
            <form>
                <label>Current Email:</label>
                <input
                    id="email"
                    type="text"
                    value={customer.email}
                    onChange={updateEmailChange}
                />
                <button onClick={handleUpdateAccount}>Update Email</button>
            </form>

            <h2>Password</h2>
            <form>
                <label>Current Password:</label>
                <input
                    id="password"
                    type="password"
                    value={customer.password}
                    onChange={updatePasswordChange}
                />
                <button onClick={handleUpdateAccount}>Update Password</button>
            </form>

            <h2>Address</h2>
            <form>
                <label>Current Address:</label>
                <input
                id="address"
                type="text"
                value={customer.address}
                onChange={updateAddressChange}
            />
                <button onClick={handleUpdateAccount}>Update Address</button>
            </form>

        </div>
    );
}
