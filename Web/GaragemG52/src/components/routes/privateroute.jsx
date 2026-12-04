import { Navigate, Outlet } from "react-router-dom";
import { getAuthToken } from "../../services/authstorage";

const PrivateRoute = () => {
  const token = getAuthToken();

  // if (!token) {
  //   return <Navigate to="/login" replace />;
  // }

  return <Outlet />;
};

export default PrivateRoute;