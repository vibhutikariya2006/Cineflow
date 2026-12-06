
import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  Search,
  User,
  LogOut,
  Bookmark,
  Shield,
  ChevronDown,
  LayoutDashboard,
  Film,
  Users,
  Menu,
  X,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();

  const [adminMenuOpen, setAdminMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const navigate = useNavigate();

  const linkStyle = ({ isActive }) =>
    `transition-colors duration-200 ${
      isActive
        ? "text-red-500"
        : "text-gray-300 hover:text-white"
    }`;

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setAdminMenuOpen(false);
    setProfileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenus();
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" onClick={closeMenus} className="text-2xl font-bold tracking-wide">
          <span className="text-red-600">CINE</span>
          <span className="text-white">FLOW</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">

          <NavLink to="/" className={linkStyle}>
            Home
          </NavLink>

          <NavLink to="/movies" className={linkStyle}>
            Movies
          </NavLink>

          {isAuthenticated && (
            <NavLink to="/watchlist" className={linkStyle}>
              Watchlist
            </NavLink>
          )}

          {/* Admin Dropdown */}
          {user?.role === "admin" && (
            <div className="relative">

              <button
                onClick={() => setAdminMenuOpen(!adminMenuOpen)}
                className="flex items-center gap-2 text-gray-300 hover:text-red-500 transition"
              >
                <Shield size={18} />
                Admin
                <ChevronDown size={16} />
              </button>

              {adminMenuOpen && (
                <div className="absolute top-full right-0 mt-3 w-52 bg-[#16161D] border border-gray-800 rounded-xl shadow-xl overflow-hidden">

                  <Link
                    to="/admin"
                    onClick={closeMenus}
                    className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-white/5 hover:text-white"
                  >
                    <LayoutDashboard size={18} />
                    Dashboard
                  </Link>

                  <Link
                    to="/admin/movies"
                    onClick={closeMenus}
                    className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-white/5 hover:text-white"
                  >
                    <Film size={18} />
                    Manage Movies
                  </Link>

                  <Link
                    to="/admin/users"
                    onClick={closeMenus}
                    className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-white/5 hover:text-white"
                  >
                    <Users size={18} />
                    Manage Users
                  </Link>

                </div>
              )}
            </div>
          )}

        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">

          <Link
            to="/movies"
            onClick={closeMenus}
            className="text-gray-300 hover:text-white transition"
          >
            <Search size={20} />
          </Link>

          {/* Authenticated User */}
          {isAuthenticated ? (
            <div className="relative hidden md:block">

              <button
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className="flex items-center gap-2 text-gray-300 hover:text-white"
              >
                <User size={20} />
                <span className="text-sm">
                  {user?.name || "Account"}
                </span>
                <ChevronDown size={16} />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 top-full mt-3 w-48 bg-[#16161D] border border-gray-800 rounded-xl shadow-xl overflow-hidden">

                  <div className="px-4 py-3 border-b border-gray-800">
                    <p className="text-white font-medium">
                      {user?.name}
                    </p>
                    <p className="text-gray-400 text-xs break-all">
                      {user?.email}
                    </p>
                  </div>

                  <Link
                    to="/watchlist"
                    onClick={closeMenus}
                    className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-white/5"
                  >
                    <Bookmark size={17} />
                    My Watchlist
                  </Link>

                  <Link
  to="/profile"
  onClick={closeMenus}
  className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-white/5"
>
  <User size={17} />
  My Profile
</Link>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-white/5"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>

                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              onClick={closeMenus}
              className="hidden md:block bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg text-white font-medium transition"
            >
              Sign In
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#111116] border-t border-white/10 px-6 py-5 space-y-5">

          <NavLink
            to="/"
            onClick={closeMenus}
            className={({ isActive }) =>
              `block ${linkStyle({ isActive })}`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/movies"
            onClick={closeMenus}
            className={({ isActive }) =>
              `block ${linkStyle({ isActive })}`
            }
          >
            Movies
          </NavLink>

          {isAuthenticated && (
            <NavLink
              to="/watchlist"
              onClick={closeMenus}
              className={({ isActive }) =>
                `block ${linkStyle({ isActive })}`
              }
            >
              Watchlist
            </NavLink>

            
          )}

          {/* Mobile Admin Links */}
          {user?.role === "admin" && (
            <div className="border-t border-gray-800 pt-4 space-y-4">

              <p className="text-red-500 font-semibold flex items-center gap-2">
                <Shield size={18} />
                Admin Panel
              </p>

              <Link
                to="/admin"
                onClick={closeMenus}
                className="flex items-center gap-3 text-gray-300 hover:text-white"
              >
                <LayoutDashboard size={18} />
                Dashboard
              </Link>

              <Link
                to="/admin/movies"
                onClick={closeMenus}
                className="flex items-center gap-3 text-gray-300 hover:text-white"
              >
                <Film size={18} />
                Manage Movies
              </Link>

              <Link
                to="/admin/users"
                onClick={closeMenus}
                className="flex items-center gap-3 text-gray-300 hover:text-white"
              >
                <Users size={18} />
                Manage Users
              </Link>

            </div>
          )}

          {/* Mobile Account */}
          <div className="border-t border-gray-800 pt-4">

            {isAuthenticated ? (
              <>
                <p className="text-white font-medium">
                  {user?.name}
                </p>

                <p className="text-gray-400 text-xs mt-1 break-all">
                  {user?.email}
                </p>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-400 hover:text-red-300 mt-4"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={closeMenus}
                className="block text-center bg-red-600 hover:bg-red-700 px-5 py-3 rounded-lg text-white font-medium"
              >
                Sign In
              </Link>
            )}

          </div>
        </div>
      )}

    </nav>
  );
}

export default Navbar;
