import { useContext } from "react";
import { Navigate } from "react-router-dom";

import { AuthContext } from "../../context/AuthContext";

function ProtectedRoute({ children, role }) {

    const {

        user,

        loading

    } = useContext(AuthContext);

    if (loading) {

        return <h3>Loading...</h3>;

    }

    if (!user) {

        return <Navigate to="/login" />;

    }

    if (role && user.role !== role) {

        if (user.role === "admin") {

            return <Navigate to="/admin/dashboard" />;

        }

        return <Navigate to="/user/dashboard" />;

    }

    return children;

}

export default ProtectedRoute;