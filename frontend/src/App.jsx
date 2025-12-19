import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./App.css";
import { HomePage } from "./pages/Home/HomePage";
import { LoginPage } from "./pages/Login/LoginPage";
import { SignupPage } from "./pages/Signup/SignupPage";
import { BusinessLoginPage } from "./pages/Business/BusinessLoginPage";
import { BusinessSignupPage } from "./pages/Business/BusinessSignupPage";
import { BusinessDashboard } from "./pages/Business/BusinessDashboard";
import Menu from "./pages/Resturant/Menu";
import { BusinessMenuPage } from "./pages/Business/BusinessMenuPage";
import ProtectedRoute from "./components/ProtectedRoute";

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
    element: (
      <ProtectedRoute>
        <Menu />
      </ProtectedRoute>
    ),
  },
  {
    path: "/business/login",
    element: <BusinessLoginPage />,
  },
  {
    path: "/business/signup",
    element:  <BusinessSignupPage />,
  },
  {
    path: "/business/dashboard",
    element: (
      <ProtectedRoute tokenName="businessToken">
        <BusinessDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: "/business/manage",
        element: (
      <ProtectedRoute tokenName="businessToken">
        <BusinessMenuPage />
      </ProtectedRoute>
    ),
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
