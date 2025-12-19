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
import BusinessNavBar from "./components/Business/BusinessNavBar"
import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";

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
      element: (
        <BusinessLoginPage />
      )
  },
  {
    path: "/business/signup",
    element: <BusinessSignupPage />,
  },
  {
    path: "/business/dashboard",
    element: 
      <BusinessNavigationBar>
       <BusinessDashboard />
      </BusinessNavigationBar>
  },
  {
    path: "/business/manage",
    element: 
      <BusinessNavigationBar>
        <BusinessMenuPage />
      </BusinessNavigationBar>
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
