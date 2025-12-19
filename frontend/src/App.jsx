import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./App.css";
import { HomePage } from "./pages/Home/HomePage";
import { LoginPage } from "./pages/Login/LoginPage";
import { SignupPage } from "./pages/Signup/SignupPage";
import { BusinessLoginPage } from "./pages/Business/BusinessLoginPage";
import { BusinessSignupPage } from "./pages/Business/BusinessSignupPage";
import { BusinessDashboard } from "./pages/Business/BusinessDashboard";
import Menu from "./pages/Resturant/Menu";
import { BusinessAccountPage } from "./pages/Business/BusinessAccountPage";
import Order from "./pages/Resturant/Order";

// docs: https://reactrouter.com/en/main/start/overview
const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <SignupPage />,
  },
  {
    path: "menuItem/:restaurantId",
    element: <Menu />
  },
  {
    path: "/business/login",
    element: <BusinessLoginPage />
  },
  {
    path: "/business/signup",
    element: <BusinessSignupPage />
  },
  {
    path: "/business/dashboard",
    element: <BusinessDashboard />
  },
  {
    path: "/business/manage",
    element: <BusinessAccountPage />
  },
  {
    path: "/menuItem/order-summary",
    element: <Order />
  }
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
