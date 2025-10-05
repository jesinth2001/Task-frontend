import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const AuthenticatedRoute = () => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  console.log("is",isAuthenticated)

  return isAuthenticated ? <Outlet /> : <Navigate to="/" replace />;
};

export default AuthenticatedRoute;
