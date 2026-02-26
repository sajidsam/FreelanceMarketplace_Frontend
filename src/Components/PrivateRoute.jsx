import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../Providers/AuthContext";
import LoadingSpinner from "./LoadingSpinner";

const PrivateRoute = ({ children }) => {
  const auth = useContext(AuthContext);
  const location = useLocation();
  const localUser = localStorage.getItem("kajkori_user");

  if (auth?.loading && !localUser) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <LoadingSpinner label="Checking session..." />
      </div>
    );
  }

  if (auth?.user || localUser) {
    return children;
  }

  return <Navigate to="/sign-in" state={{ from: location.pathname }} replace />;
};

export default PrivateRoute;
