import { useState } from "react";

function Navbar({ user, onLogin, onAdmin, onLogout, scrollToSection }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-gradient-to-r from-[#0a1a4a] via-[#0d2c78] to-[#1e40af] text-white px-6 py-4 flex justify-between items-center shadow-xl fixed top-0 left-0 z-50">
      {/* Logo */}
      <h1 className="font-bold text-2xl cursor-pointer" onClick={() => scrollToSection("home")}>
        Ecommerities
      </h1>

      {/* Hamburger */}
      <button className="md:hidden text-3xl" onClick={() => setOpen(!open)}>
        ☰
      </button>

      {/* LINKS */}
      <ul
        className={`md:flex gap-8 font-medium absolute md:static 
        left-0 w-full md:w-auto px-6 py-5 md:p-0 top-16
        transition-all duration-300 rounded-b-xl
        ${open ? "block bg-[#000000c0] backdrop-blur-md" : "hidden md:block"}`}
      >
        <li>
          <button
            onClick={() => scrollToSection("home")}
            className="py-3 md:py-2 block hover:text-transparent bg-clip-text hover:bg-gradient-to-r hover:from-blue-300 hover:via-blue-400 hover:to-cyan-300 transition-all duration-300"
          >
            Home
          </button>
        </li>
        <li>
          <button
            onClick={() => scrollToSection("about")}
            className="py-3 md:py-2 block hover:text-transparent bg-clip-text hover:bg-gradient-to-r hover:from-blue-300 hover:via-blue-400 hover:to-cyan-300 transition-all duration-300"
          >
            About
          </button>
        </li>
        <li>
          <button
            onClick={() => scrollToSection("products")}
            className="py-3 md:py-2 block hover:text-transparent bg-clip-text hover:bg-gradient-to-r hover:from-blue-300 hover:via-blue-400 hover:to-cyan-300 transition-all duration-300"
          >
            Products
          </button>
        </li>
        <li>
          <button
            onClick={() => scrollToSection("contact")}
            className="py-3 md:py-2 block hover:text-transparent bg-clip-text hover:bg-gradient-to-r hover:from-blue-300 hover:via-blue-400 hover:to-cyan-300 transition-all duration-300"
          >
            Contact
          </button>
        </li>

        {/* ADMIN — ALWAYS VISIBLE */}
        <li>
          <button
            onClick={onAdmin}
            className="py-3 md:py-2 block text-yellow-300 font-semibold hover:text-white transition"
          >
            Admin
          </button>
        </li>

        {/* LOGIN / LOGOUT */}
        <li className="md:ml-4">
          {user ? (
            <div className="flex items-center gap-3 py-2">
              <span className="text-gray-200">Hi, {user.username}</span>
              <button
                onClick={onLogout}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={onLogin}
              className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
            >
              Login
            </button>
          )}
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
