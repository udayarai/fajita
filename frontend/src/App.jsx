import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./App.css";
import { HomePage } from "./pages/Home/HomePage";
import { LoginPage } from "./pages/Login/LoginPage";
import { SignupPage } from "./pages/Signup/SignupPage";
import { SettingsPage } from "./pages/customer/SettingsPage";
import { BusinessLoginPage } from "./pages/Business/BusinessLoginPage";
import { BusinessSignupPage } from "./pages/Business/BusinessSignupPage";
import { BusinessDashboard } from "./pages/Business/BusinessDashboard";
import Menu from "./pages/Resturant/Menu";
import Order from "./pages/Resturant/Order";
import { BusinessManageMenuPage } from "./pages/Business/BusinessManageMenuPage";
import { BusinessAccountPage } from "./pages/Business/BusinessAccountPage";
import ProtectedRoute from "./components/ProtectedRoute";
import BusinessNavBar from "./components/Business/BusinessNavBar";
import NavBar from "./components/NavBar";

// docs: https://reactrouter.com/en/main/start/overview

const BusinessNavigationBar = ({ children }) => {
  return (
    <>
      <BusinessNavBar />
      {children}
    </>
  );
};

const NavigationBar = ({ children }) => {
  return (
    <>
      <NavBar />
      {children}
    </>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element:
      <NavigationBar>
        <HomePage />
      </NavigationBar>
  },
  {
    path: "/login",
    element:
      <NavigationBar>
        <LoginPage />
      </NavigationBar>
  },
  {
    path: "/signup",
    element:
      <NavigationBar>
        <SignupPage />
      </NavigationBar>
  },
  {
    path: "/account",
    element:
      <NavigationBar>
        <SettingsPage />
      </NavigationBar>
  },
  {
    path: "menuItem/:restaurantId",
    element: (
      <ProtectedRoute>
        <NavigationBar>
          <Menu />
        </NavigationBar>
      </ProtectedRoute>
    ),
  },
  {
    path: "/business/login",
    element: <BusinessLoginPage />,
  },
  {
    path: "/business/signup",
    element: <BusinessSignupPage />,
  },
  {
    path: "/business",
    element: (
      <ProtectedRoute tokenName="businessToken">
        <BusinessNavigationBar>
          <BusinessDashboard />
        </BusinessNavigationBar>
      </ProtectedRoute>
    ),
  },
  {
    path: "/menuItem/order-summary",
    element: <Order />
  },
  {
    path: "/business/manage",
    element: (
      <ProtectedRoute tokenName="businessToken">
        <BusinessNavigationBar>
          <BusinessManageMenuPage />
        </BusinessNavigationBar>
      </ProtectedRoute>
    ),
  },
  {
    path: "/business/account",
    element: (
      // <ProtectedRoute tokenName="businessToken">
        <BusinessNavigationBar>
        <BusinessAccountPage />
        </BusinessNavigationBar>
      // </ProtectedRoute>
    ),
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
