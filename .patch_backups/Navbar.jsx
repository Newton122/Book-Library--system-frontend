import { useState, useEffect } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import {  getCurrentUser } from "../services/authService"; // will call Java backend
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Bell, Sun, Moon } from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null); // ✅ now managed via state
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  // ✅ load user from backend when Navbar mounts
  useEffect(() => {
    const fetchUser = async () => {
      const current = await getCurrentUser();
      setUser(current);
    };
    fetchUser();
  }, []);

  const handleLogout = async () => {
    await logoutUser(); // ✅ logout through Java backend
    setUser(null);
    navigate("/login");
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
    document.documentElement.classList.toggle("dark");
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Library", path: "/library" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-gradient-to-r from-purple-700 via-blue-600 to-green-700 px-6 py-4 shadow-lg sticky top-0 z-50"
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo */}
        <h1
          onClick={() => navigate("/")}
          className="text-2xl font-extrabold text-white tracking-wide cursor-pointer hover:scale-105 transition-transform"
        >
          📚 BookVerse
        </h1>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-white font-medium">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `hover:text-yellow-300 transition relative ${
                  isActive
                    ? "after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-yellow-400"
                    : ""
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          {/* Dropdown Example */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-1 hover:text-yellow-300 transition"
            >
              Services <ChevronDown size={18} />
            </button>
            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-8 right-0 w-48 bg-white text-black rounded-lg shadow-md overflow-hidden"
                >
                  <NavLink
                    to="/ebooks"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setDropdownOpen(false)}
                  >
                    E-Books
                  </NavLink>
                  <NavLink
                    to="/audiobooks"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Audiobooks
                  </NavLink>
                  <NavLink
                    to="/chat"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Live Chat
                  </NavLink>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search books..."
            className="px-3 py-1 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />

          {/* Theme Toggle */}
          <button onClick={toggleTheme} className="hover:text-yellow-300 transition">
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Auth Section */}
          {!user ? (
            <>
              <button
                onClick={() => navigate("/login")}
                className="px-4 py-2 bg-white text-purple-700 font-semibold rounded-lg hover:bg-gray-200 transition"
              >
                Login
              </button>
              <button
                onClick={() => navigate("/signup")}
                className="px-4 py-2 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-500 transition"
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              {/* Notifications */}
              <button className="relative hover:text-yellow-300 transition">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 bg-red-500 text-xs text-white px-1 rounded-full">
                  2
                </span>
              </button>

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 hover:text-yellow-300 transition"
                >
                  <span>👤 {user.email}</span>
                  <ChevronDown size={18} />
                </button>
              </div>

              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 font-semibold rounded-lg hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden mt-4 flex flex-col gap-4 bg-white/10 backdrop-blur-lg rounded-lg p-4"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="text-white text-lg font-medium hover:text-yellow-300 transition"
            >
              {link.name}
            </NavLink>
          ))}

          {!user ? (
            <>
              <button
                onClick={() => navigate("/login")}
                className="w-full px-4 py-2 bg-white text-purple-700 font-semibold rounded-lg hover:bg-gray-200 transition"
              >
                Login
              </button>
              <button
                onClick={() => navigate("/signup")}
                className="w-full px-4 py-2 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-500 transition"
              >
                Sign Up
              </button>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="w-full px-4 py-2 bg-red-500 font-semibold rounded-lg hover:bg-red-600 transition"
            >
              Logout
            </button>
          )}
        </motion.div>
      )}
    </motion.nav>
  );
}
