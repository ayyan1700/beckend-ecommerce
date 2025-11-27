import { useState } from "react";

export default function LoginForm({ onLogin, onClose, adminOnly, switchToRegister }) {
  const [email, setEmail] = useState(adminOnly ? "admin@gmail.com" : "");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Login failed");
      } else {
        onLogin(data.user);
      }
    } catch (err) {
      setMessage("Server error");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl w-[90%] sm:w-[360px] md:w-[420px] p-8 relative">

      <h2 className="text-3xl font-bold mb-6 text-center text-blue-900">
        {adminOnly ? "Admin Login" : "Login"}
      </h2>

      {message && <p className="text-red-500 mb-4 text-center">{message}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => !adminOnly && setEmail(e.target.value)}
          readOnly={adminOnly}
          className="border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-400 transition"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-400 transition"
          required
        />

        <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition">
          Login
        </button>
      </form>

      {/* Register link - sirf normal login wale ke liye */}
      {!adminOnly && (
        <p className="mt-4 text-center text-gray-700">
          Don’t have an account?{" "}
          <span
            onClick={switchToRegister}
            className="text-blue-600 font-semibold cursor-pointer hover:underline"
          >
            Create Account
          </span>
        </p>
      )}

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
      >
        ✕
      </button>
    </div>
  );
}
