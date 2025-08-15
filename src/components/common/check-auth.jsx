import { Navigate, useLocation } from "react-router-dom";

function CheckAuth({ isAuthenticated, user, children }) {
  const location = useLocation();

  const isAdminEmail = user?.email === "admin@ayushi.com"; // your fixed admin email

  console.log("Path:", location.pathname);
  console.log("Auth:", isAuthenticated);
  console.log("User:", user);

  // Redirect to login if not authenticated
  if (
    !isAuthenticated &&
    !(
      location.pathname.includes("/login") ||
      location.pathname.includes("/register")
    )
  ) {
    return <Navigate to="/auth/login" />;
  }

  // Prevent logged-in users from seeing login/register pages
  if (
    isAuthenticated &&
    (location.pathname.includes("/login") ||
      location.pathname.includes("/register"))
  ) {
    return <Navigate to="/" />;
  }

  // Home redirect based on user type
  if (location.pathname === "/") {
    if (isAdminEmail) {
      return <Navigate to="/admin/dashboard" />;
    } else {
      return <Navigate to="/shop/home" />;
    }
  }

  // 🔒 Restrict /admin/* route to only admin email
  if (isAuthenticated && !isAdminEmail && location.pathname.includes("/admin")) {
    return <Navigate to="/unauth-page" />;
  }

  // 🔒 Restrict /shop/* route to only non-admin users (optional)
  if (isAuthenticated && isAdminEmail && location.pathname.includes("/shop")) {
    return <Navigate to="/admin/dashboard" />;
  }

  return <>{children}</>;
}

export default CheckAuth;
