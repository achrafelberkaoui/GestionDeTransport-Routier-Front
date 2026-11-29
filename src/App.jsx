import Login from "./pages/auth/Login";
import AdminDashboard from "./pages/admin/AdminDAshboard";
import DriverDashboard from "./pages/driver/DriverDashboard";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import Forbidden from "./pages/errors/Forbidden";
import ProtectedRoutes from "./components/Routes/ProtectedRoutes";
import NotFound from "./pages/errors/NotFound";
import useAuth from "./hooks/useAuth";

function App() {
  const { user, loading } = useAuth();
  if (loading) {
    return <p>Vérification de votre session...</p>;
  }
  return (
    <Routes>
      <Route path="/login" element={<LoginRoute user={user} />} />

      <Route path="/403" element={<Forbidden />} />

      <Route element={<ProtectedRoutes user={user} />}>
        <Route
          path="/admin/*"
          element={
            user?.role === "admin" ? (
              <AdminDashboard />
            ) : (
              <Navigate to="/403" replace />
            )
          }
        />
        <Route
          path="/driver/*"
          element={
            user?.role === "driver" ? (
              <DriverDashboard />
            ) : (
              <Navigate to="/403" replace />
            )
          }
        />
      </Route>
      <Route
        path="/"
        element={
          <Navigate
            to={
              !user
                ? "/login"
                : user.role === "admin"
                  ? "/admin"
                  : user.role === "driver"
                    ? "/driver"
                    : "/403"
            }
            replace
          />
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
function LoginRoute({ user }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const getDashboardPath = (role) => {
    if (role === "admin") return "/admin";
    if (role === "driver") return "/driver";
    return "/403";
  };

  if (user) {
    return <Navigate to={getDashboardPath(user.role)} replace />;
  }

  const handleLoginSuccess = async (credentials) => {
    const result = await login(credentials);
    const dashboardPath = getDashboardPath(result.user?.role);
    const requestedPath = location.state?.from?.pathname;
    const isAllowedPath =
      (result.user?.role === "admin" && requestedPath?.startsWith("/admin")) ||
      (result.user?.role === "driver" && requestedPath?.startsWith("/driver"));
    navigate(
     isAllowedPath ? requestedPath : dashboardPath,
      { replace: true },
    );
  };

  return <Login onLoginSuccess={handleLoginSuccess} />;
}

export default App;
