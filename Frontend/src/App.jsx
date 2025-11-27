import { useState, useRef } from "react";
import Navbar from "./component/Navbar";
import LoginForm from "./component/Login";
import Create from "./component/Create";
import AdminPanel from "./component/AdminPanel";
import About from "./component/About";
import Hero from "./component/Hero";
import Products from "./component/Product";
import Footer from "./component/Footer";

export default function App() {
  const [user, setUser] = useState(null);
  const [showModal, setShowModal] = useState(null); // "login" | "create" | "admin"
  const [admin, setAdmin] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [refreshProducts, setRefreshProducts] = useState(0); // trigger product refresh

  // Section refs for smooth scrolling
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const productsRef = useRef(null);
  const contactRef = useRef(null);

  const handleLogin = (u) => {
    setUser(u);
    setAdmin(u.role === "admin");
    setShowModal(null); // close modal
  };

  const handleLogout = () => {
    setUser(null);
    setAdmin(false);
  };

  // Admin delete
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        alert("Product deleted!");
        setRefreshProducts(prev => prev + 1);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to delete product");
    }
  };

  // Admin edit
  const handleEdit = async (product) => {
    const newName = prompt("Enter new name:", product.name);
    if (!newName) return;
    const newPrice = prompt("Enter new price:", product.price);
    if (!newPrice) return;
    const newDescription = prompt("Enter new description:", product.description);
    if (!newDescription) return;

    try {
      const res = await fetch(`http://localhost:5000/api/products/${product.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newName,
          price: newPrice,
          description: newDescription,
        }),
      });
      if (res.ok) {
        alert("Product updated!");
        setRefreshProducts(prev => prev + 1);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to update product");
    }
  };

  // Scroll to section
  const scrollToSection = (section) => {
    if (section === "home") homeRef.current?.scrollIntoView({ behavior: "smooth" });
    if (section === "about") aboutRef.current?.scrollIntoView({ behavior: "smooth" });
    if (section === "products") productsRef.current?.scrollIntoView({ behavior: "smooth" });
    if (section === "contact") contactRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-gradient-to-b from-[#0a1a4a] via-[#0d2c78] to-[#1e40af] min-h-screen">
      {/* NAVBAR */}
      <Navbar
        user={user}
        onLogin={() => setShowModal("login")}
        onAdmin={() => setShowModal("admin")}
        onLogout={handleLogout}
        scrollToSection={scrollToSection}
      />

      {/* HERO SECTION */}
      <div ref={homeRef}><Hero /></div>

      {/* MAIN CONTENT */}
      <div className="pt-20 px-4 md:px-8">
        <div ref={aboutRef}><About /></div>
        <div ref={productsRef}>
          <Products
            user={user}
            refreshTrigger={refreshProducts}
            onEdit={(product) => setEditProduct(product)}
            onDelete={handleDelete}
          />
        </div>

        {/* ADMIN PANEL ONLY FOR ADMIN */}
        {admin && (
          <AdminPanel
            onProductAdded={() => setRefreshProducts(prev => prev + 1)}
            onProductUpdated={() => {
              setRefreshProducts(prev => prev + 1);
              setEditProduct(null);
            }}
            editProduct={editProduct}
          />
        )}

        {/* CONTACT SECTION */}
        <div ref={contactRef} className="mt-20">
          {/* <h2 className="text-3xl font-bold text-white mb-4">Contact Us</h2>
          <p className="text-white">Email: support@example.com</p>
          <p className="text-white">Phone: +1234567890</p> */}
        </div>
      </div>

      <Footer />

      {/* MODALS */}
      {showModal && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/50 flex items-center justify-center z-50">
          {showModal === "login" && (
            <LoginForm
              onLogin={handleLogin}
              onClose={() => setShowModal(null)}
              switchToRegister={() => setShowModal("create")}
            />
          )}
          {showModal === "create" && (
            <Create
              onLogin={handleLogin}
              switchToLogin={() => setShowModal("login")}
            />
          )}
          {showModal === "admin" && (
            <LoginForm
              adminOnly={true}
              onLogin={handleLogin}
              onClose={() => setShowModal(null)}
            />
          )}
        </div>
      )}
    </div>
  );
}
