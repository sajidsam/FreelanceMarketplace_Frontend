import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ROUTE_TITLES = {
  "/": "KajKori - Freelance Task Marketplace",
  "/add-task": "Add Task | KajKori",
  "/browse-tasks": "Browse Tasks | KajKori",
  "/my-tasks": "My Posted Tasks | KajKori",
  "/profile": "Profile Settings | KajKori",
  "/login": "Login | KajKori",
  "/register": "Register | KajKori",
  "/signup": "Register | KajKori",
  "/sign-in": "Login | KajKori",
  "/sign-up": "Register | KajKori",
};

const RouteTitle = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname.startsWith("/tasks/")) {
      document.title = "Task Details | KajKori";
      return;
    }
    if (pathname.startsWith("/update-task/")) {
      document.title = "Update Task | KajKori";
      return;
    }
    document.title = ROUTE_TITLES[pathname] || "KajKori - Freelance Task Marketplace";
  }, [pathname]);

  return null;
};

export default RouteTitle;
