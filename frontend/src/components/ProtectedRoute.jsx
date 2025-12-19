import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children, tokenName="token" }) {
  const token = localStorage.getItem(tokenName);
  const location = useLocation();
  console.log(tokenName);
  const loginRedirect = tokenName === "businessToken" ? "/business/login" : "/login"

  if (!token)
    return <Navigate to={loginRedirect} replace state={{ from: location }} />;

  return children;
}
