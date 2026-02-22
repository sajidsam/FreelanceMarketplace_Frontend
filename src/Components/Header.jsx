import React, { useState, useEffect, useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Briefcase, User, LogOut, Menu, X, PlusCircle, Search, Compass, FolderKanban, Sun, Moon } from "lucide-react";
import { Tooltip } from "react-tooltip";
import { useAuthUser } from "../hooks/useAuthUser";
import { AuthContext } from "../Providers/AuthContext";
import { notifySuccess } from "../utils/notify";
import { getInitials } from "../utils/formatters";

const Navbar = () => {
  const storedUser = useAuthUser();
  const auth = useContext(AuthContext);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("kajkori_theme") || "light");
  const navigate = useNavigate();

  const activeUser = auth?.user
    ? {
        displayName: auth.user.displayName || storedUser?.displayName || storedUser?.name || auth.user.email?.split("@")[0] || "User",
        email: auth.user.email || storedUser?.email || "",
        photoURL: auth.user.photoURL || storedUser?.photoURL || storedUser?.avatar || "",
      }
    : storedUser
    ? {
        displayName: storedUser.displayName || storedUser.name || storedUser.email?.split("@")[0] || "User",
        email: storedUser.email || "",
        photoURL: storedUser.photoURL || storedUser.avatar || "",
      }
    : null;

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("kajkori_theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  useEffect(() => {
    if (!isDropdownOpen && !isMobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsDropdownOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDropdownOpen, isMobileMenuOpen]);

  const handleLogout = async () => {
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
    if (auth?.logOut) {
      await auth.logOut();
    } else {
      localStorage.removeItem("kajkori_user");
      window.dispatchEvent(new Event("auth-change"));
    }
    notifySuccess("Logged out successfully.");
    navigate("/");
  };

  const navClass = ({ isActive }) => {
    return `relative py-2 text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
      isActive
        ? "text-emerald-600 font-semibold"
        : "text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:translate-y-[-1px]"
    }`;
  };

  const renderAvatar = (sizeClass = "w-9 h-9") => {
    if (activeUser?.photoURL && !avatarFailed) {
      return (
        <img
          src={activeUser.photoURL}
          alt={activeUser.displayName}
          onError={() => setAvatarFailed(true)}
          className={`${sizeClass} rounded-full object-cover border border-emerald-500/40`}
        />
      );
    }
    return (
      <div className={`${sizeClass} rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold text-sm`}>
        {getInitials(activeUser?.displayName)}
      </div>
    );
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/55 transition-all duration-300 transform group-hover:rotate-6">
              <Briefcase className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-700 dark:from-white dark:via-slate-200 dark:to-emerald-400 bg-clip-text text-transparent">
              Kaj<span className="text-emerald-600 dark:text-emerald-400">Kori</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <ul className="flex items-center gap-6">
              <li>
                <NavLink to="/" className={navClass}>
                  {({ isActive }) => (
                    <>
                      <Compass className="w-4 h-4" />
                      Home
                      {isActive && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500 rounded-full" />}
                    </>
                  )}
                </NavLink>
              </li>
              <li>
                <NavLink to="/add-task" className={navClass}>
                  {({ isActive }) => (
                    <>
                      <PlusCircle className="w-4 h-4" />
                      Add Task
                      {isActive && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500 rounded-full" />}
                    </>
                  )}
                </NavLink>
              </li>
              <li>
                <NavLink to="/browse-tasks" className={navClass}>
                  {({ isActive }) => (
                    <>
                      <Search className="w-4 h-4" />
                      Browse Tasks
                      {isActive && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500 rounded-full" />}
                    </>
                  )}
                </NavLink>
              </li>
              <li>
                <NavLink to="/my-tasks" className={navClass}>
                  {({ isActive }) => (
                    <>
                      <FolderKanban className="w-4 h-4" />
                      My Posted Tasks
                      {isActive && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500 rounded-full" />}
                    </>
                  )}
                </NavLink>
              </li>
            </ul>

            <span className="h-5 w-px bg-slate-200 dark:bg-slate-800" />

            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Toggle Theme"
                data-tooltip-id="nav-tooltip"
                data-tooltip-content={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              >
                {theme === "light" ? (
                  <Moon className="w-4.5 h-4.5" />
                ) : (
                  <Sun className="w-4.5 h-4.5 text-amber-400" />
                )}
              </button>

              {activeUser ? (
                <div className="relative">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center gap-2 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition duration-200 border border-slate-200/60 dark:border-slate-700/60 cursor-pointer"
                    aria-label="User account menu"
                    data-tooltip-id="nav-tooltip"
                    data-tooltip-content={activeUser.displayName}
                  >
                    {renderAvatar("w-9 h-9")}
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-60 rounded-xl bg-white dark:bg-slate-900 shadow-xl border border-slate-100 dark:border-slate-800 py-2 z-50">
                      <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800">
                        <p className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate">
                          {activeUser.displayName}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {activeUser.email}
                        </p>
                      </div>
                      <Link
                        to="/my-tasks"
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
                      >
                        <FolderKanban className="w-4 h-4" />
                        My Posted Tasks
                      </Link>
                      <Link
                        to="/profile"
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
                      >
                        <User className="w-4 h-4" />
                        Profile Settings
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 transition text-left cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        Log out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition px-3 py-1.5"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition px-4 py-2 rounded-xl shadow-sm hover:shadow-md hover:scale-[1.02]"
                  >
                    Signup
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Toggle Theme Mobile"
            >
              {theme === "light" ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5 text-amber-400" />
              )}
            </button>

            {activeUser && (
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Open mobile user menu"
                className="cursor-pointer"
              >
                {renderAvatar("w-8 h-8")}
              </button>
            )}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-2 pb-6 space-y-3">
          <div className="space-y-1">
            <NavLink
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-emerald-600"
            >
              <Compass className="w-5 h-5 text-slate-400" />
              Home
            </NavLink>
            <NavLink
              to="/add-task"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-emerald-600"
            >
              <PlusCircle className="w-5 h-5 text-slate-400" />
              Add Task
            </NavLink>
            <NavLink
              to="/browse-tasks"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-emerald-600"
            >
              <Search className="w-5 h-5 text-slate-400" />
              Browse Tasks
            </NavLink>
            <NavLink
              to="/my-tasks"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-emerald-600"
            >
              <FolderKanban className="w-5 h-5 text-slate-400" />
              My Posted Tasks
            </NavLink>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
            {activeUser ? (
              <>
                <div className="px-3 py-2">
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate">{activeUser.displayName}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{activeUser.email}</p>
                </div>
                <Link
                  to="/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <User className="w-5 h-5 text-slate-400" />
                  Profile Settings
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 px-3 py-2.5 rounded-lg text-base font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 cursor-pointer"
                >
                  <LogOut className="w-5 h-5" />
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-base font-medium hover:bg-emerald-700 shadow-sm"
                >
                  Signup
                </Link>
              </>
            )}
          </div>
        </div>
      )}
      <Tooltip id="nav-tooltip" place="bottom" />
    </nav>
  );
};

export default Navbar;
