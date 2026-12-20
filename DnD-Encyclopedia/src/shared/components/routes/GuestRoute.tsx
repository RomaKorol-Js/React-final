import type { ReactNode } from "react";
import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../../Auth/hooks/useAuth";

export function GuestRoute({ children }: { children?: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isAuthenticated) {
    return <Navigate to="/monsters" replace />;
  }

  return children ? <>{children}</> : <Outlet />;
}
