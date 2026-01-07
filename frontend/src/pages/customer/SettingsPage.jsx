import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCustomerInfo, updateCustomerInfo } from "../../services/authentication.js";
import "./SettingsPage.css";

export function SettingsPage() {
    const token = localStorage.getItem("token");
    const [customerInfo, setCustomerInfo] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (!token) {
            navigate("/account");
        }
    }, [token, navigate]);

    useEffect(() => {
        const CustomerInfo = async () => {
            const response = await getCustomerInfo(token);
            console.log("------- response console log--------")
            console.log(response)
            if (!response.ok) {
                return "Something went wrong!";
            }
            console.log(response)
            setCustomerInfo({
                firstName: response.data.customer.firstName,
                lastName: response.data.customer.lastName,
                email: response.data.customer.email,
                password: response.data.customer.password,
                address: response.data.customer.address,
            });

        };

        if (!customerInfo) {
            CustomerInfo();
        }
    }, [token]);

    const updateCustomerInfoNow = (event) => {
        const { name, value } = event.target;

        setCustomerInfo((prev) => {
        if (name === "postcode") {
            return {
                ...prev,
                address: {
                    ...prev.address,
                    postcode: value,
                },
            };
        } else {
            return {
                ...prev,
                [name]: value,
            };
        }
    });
    };

    const handleUpdateAccount = async (e) => {
        e.preventDefault();
        try {
            const response = await updateCustomerInfo(token, customerInfo);
            console.log(response)

        if (response.ok) {
        // to trigger a refresh
            alert("Your account was updated!");
        }
    } catch (error) {
        console.error("Update failed:", error);
        alert("Could not update your account details.");
        }
    };

    return (
        <div className="customer-page">
            <div className="customer-card">
            <h2 className="update-account-title">Update Account</h2>
            <form onSubmit={handleUpdateAccount} className="customer-account-form">
                <label>First Name:</label>
                <input
                    name="firstName"
                    type="text"
                    value={customerInfo?.firstName || ""}
                    onChange={updateCustomerInfoNow}
                />
                <label>Last Name:</label>
                <input
                    name="lastName"
                    type="text"
                    value={customerInfo?.lastName || ""}
                    onChange={updateCustomerInfoNow}
                />
                <label>Email:</label>
                <input
                    name="email"
                    type="text"
                    value={customerInfo?.email || ""}
                    onChange={updateCustomerInfoNow}
                />
                <label>Password:</label>
                <input
                    name="password"
                    type="password"
                    value={customerInfo?.password || ""}
                    onChange={updateCustomerInfoNow}
                />
                <label>Postcode:</label>
                <input
                    name="address"
                    type="text"
                    value={customerInfo?.address.postcode || ""} 
                    onChange={updateCustomerInfoNow}
                />
                {/* <label>Postcode:</label>
                <input
                    name="postcode"
                    type="text"
                    value={customerInfo?.address?.postcode || ""} 
                    onChange={updateCustomerInfoNow}
                /> */}
                <button type="submit" className="customer-account-submit">Update Account</button>
            </form>
            </div>
        </div>
    );
} 
