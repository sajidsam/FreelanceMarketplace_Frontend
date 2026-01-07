import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../Providers/AuthContext";
import LoadingSpinner from "./LoadingSpinner";

const PrivateRoute = ({ children }) => {
  const auth = useContext(AuthContext);
  const location = useLocation();
  const localUser = localStorage.getItem("kajkori_user");

  if (auth?.loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
        <LoadingSpinner label="Restoring your session..." />
      </div>
    );
  }

  if (auth?.user || localUser) {
    return children;
  }

  return (
    <Navigate
      to="/login"
      state={{ from: `${location.pathname}${location.search}` }}
      replace
    />
  );
};

export default PrivateRoute;
