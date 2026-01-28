import { Navigate } from "react-router-dom";
import type{ JSX } from "react";
export default function RequireRole({
  role,
  children,
}: {
  role: string;
  children: JSX.Element;
}) {
  const userRole = localStorage.getItem("role");
  return userRole === role ? children : <Navigate to="/" />;
}
