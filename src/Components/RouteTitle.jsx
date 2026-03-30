import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ROUTE_TITLES = {
  "/": "KajKori - Premium Freelance Marketplace",
  "/add-task": "Create a New Task | KajKori",
  "/browse-tasks": "Browse Active Tasks | KajKori",
  "/my-tasks": "My Workspace | KajKori",
  "/profile": "Profile Settings | KajKori",
  "/sign-in": "Sign In | KajKori",
  "/sign-up": "Sign Up | KajKori",
};

const RouteTitle = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname.startsWith("/tasks/")) {
      document.title = "Task Details | KajKori";
      return;
    }
    document.title = ROUTE_TITLES[pathname] || "KajKori - Freelance Marketplace";
  }, [pathname]);

  return null;
};

export default RouteTitle;
