import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCustomerInfo, updateCustomerInfo } from "../../services/authentication.js";
import "./SettingsPage.css";

export function SettingsPage() {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [errorMessage, setErrorMessage] = useState("");
    const [customerInfo, setCustomerInfo] = useState({});
    const [password, setPassword] = useState(""); //password works differently because it's not fetched from info
    const navigate = useNavigate();

    useEffect(() => {
        if (token) {
        localStorage.setItem("token", token);
        } else {
        localStorage.removeItem("token");
        return navigate("/login");
        }
    }, [token, navigate]);

    useEffect(() => {
        const fetchCustomerInfo = async () => {
            if (errorMessage === null) return; //we only want to trigger this when errorMessage becomes something
            const response = await getCustomerInfo(token);
            
            if (!response.ok) {
                return setToken(null);
            }

            const customerDetails = response.data.customer;
            
            if (customerDetails.address) {
                customerDetails.postcode = customerDetails.address.postcode;
                delete customerDetails.address; //instead of address.postcode, we can just make it .postcode for simplicity on the frontend
            }


            setCustomerInfo(customerDetails);
        };

        fetchCustomerInfo();
    }, [token, errorMessage]);

    const updateCustomerInfoNow = event => {
        const { name, value } = event.target;
        console.log(name, value)
        setCustomerInfo(prev => ({ ...prev, [name]: value }));
    };

    const handleUpdateAccount = async (e) => {
        e.preventDefault();
        setErrorMessage(null);

        let fullCustomerInfo = {...customerInfo};

        if (password) {
            fullCustomerInfo = {...customerInfo, password}
        }

        const response = await updateCustomerInfo(token, fullCustomerInfo);

        if (!response.ok) {
            if (response.status === 401) { //JWT token has expired
                return setToken(null);
            } 
            return setErrorMessage(response.error);
        }

        if (response.status === 200) { //backend sends 200 if no changes are made, and 201 if changes were made
         return setErrorMessage("No changes were made");
        }

        setPassword("");
        alert("Your account was updated!");
    };

    return (
        <div className="customer-page">
            <div className="customer-card">
            <h2 className="update-account-title">Update Account</h2>
            <form onSubmit={handleUpdateAccount} className="customer-account-form">
                <label className="inputTitle" htmlFor="firstName">First Name:</label>
                <input
                    name="firstName"
                    id="firstName"
                    type="text"
                    value={customerInfo?.firstName || ""}
                    onChange={updateCustomerInfoNow}
                />
                <label className="inputTitle" htmlFor="lastName">Last Name:</label>
                <input
                    name="lastName"
                    id="lastName"
                    type="text"
                    value={customerInfo?.lastName || ""}
                    onChange={updateCustomerInfoNow}
                />
                <label className="inputTitle" htmlFor="email">Email:</label>
                <input
                    name="email"
                    id="email"
                    type="text"
                    value={customerInfo?.email || ""}
                    onChange={updateCustomerInfoNow}
                />
                <label className="inputTitle" htmlFor="password">Password:</label>
                <input
                    name="password"
                    id="password"
                    type="password"
                    value={password}
                    placeholder="Update password"
                    onChange={e => setPassword(e.target.value)}
                    autoComplete="new-password"
                />
                <label className="inputTitle" htmlFor="postcode">Postcode:</label>
                <input
                    name="postcode"
                    id="postcode"
                    type="text"
                    value={customerInfo?.postcode || ""} 
                    onChange={updateCustomerInfoNow}
                    placeholder={customerInfo?.postcode ? "" : "Add postcode"}
                />
                {errorMessage && <p className="error-message">{errorMessage}</p>}
                <button type="submit" className="customer-account-submit">Update Account</button>
            </form>
            </div>
        </div>
    );
} 
