import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AlthContext";
import type { ReactNode } from "react";

interface PrivateRouterProps {
    children: ReactNode;
}

export default function PrivateRouter({
    children,
}: PrivateRouterProps) {
    const { authenticated } = useAuth();

    return authenticated ? children : <Navigate to="/login" replace />;
}