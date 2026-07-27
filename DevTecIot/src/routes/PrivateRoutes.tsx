import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "../context/useAurh";

interface PrivateRouterProps {
    children: ReactNode;
}

export default function PrivateRouter({
    children,
}: PrivateRouterProps) {
    const { authenticated } = useAuth();

    return authenticated ? children : <Navigate to="/login" replace />;
}