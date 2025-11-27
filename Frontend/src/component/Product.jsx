import { useEffect, useState } from "react";

export default function Products({ user, refreshTrigger, onEdit, onDelete }) {
  const [products, setProducts] = useState([]);

  const fetchProducts = () => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchProducts();
  }, [refreshTrigger]);

  const handleAddToCart = (product) => {
    alert(`Added ${product.name} to cart!`);
  };

  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
      {products.map(product => (
        <div key={product.id} className="bg-white p-4 rounded-xl shadow-md relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
          <h2 className="text-xl font-bold">{product.name}</h2>
          <p className="text-gray-600">{product.description}</p>
          <p className="mt-2 font-semibold">${product.price}</p>

          {/* Normal user Add to Cart */}
          {user && user.role !== "admin" && (
            <button
              onClick={() => handleAddToCart(product)}
              className="mt-2 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
            >
              Add to Cart
            </button>
          )}

          {/* Admin buttons */}
          {user && user.role === "admin" && (
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => onEdit(product)}
                className="flex-1 bg-yellow-400 text-white py-2 rounded hover:bg-yellow-500 transition"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(product.id)}
                className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
