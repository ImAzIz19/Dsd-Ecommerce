import { useLocation, Navigate, Outlet } from "react-router-dom";
import useAuth from "../_hooks/useAuth";

const RequireAuth = ({ allowedRoles }) => {
    const { auth } = useAuth();
    const location = useLocation();

    return (
        auth?.roles?.find(role => allowedRoles?.includes(role))
            ? <Outlet />
            : auth?.user
                ? <Navigate to="/unauthorized" state={{ from: location }} replace />
                : <Navigate to="/mon-Compte" state={{ from: location }} replace />
    );
}

export default RequireAuth;