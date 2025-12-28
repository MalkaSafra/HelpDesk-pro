import React from "react";
import { Navigate } from "react-router-dom";
interface protectedProps {
    children: React.ReactNode;
    isOk?: boolean;
}
const ProtectedRoute = ({ children, isOk }:protectedProps ) => {

  if (isOk) {
    return <>{children}</>;
  } 
};

export default ProtectedRoute;