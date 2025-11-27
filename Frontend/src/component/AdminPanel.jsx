import { useState, useEffect } from "react";

export default function AdminPanel({ onProductAdded, editProduct, onProductUpdated }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [message, setMessage] = useState("");

  // Track EDIT or ADD mode
  const isEditMode = !!editProduct;

  // Load existing product data into form (for edit)
  useEffect(() => {
    if (editProduct) {
      setName(editProduct.name);
      setPrice(editProduct.price);
      setDescription(editProduct.description);
      setImage(editProduct.image);
    }
  }, [editProduct]);

  // ADD product
  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, price, description, image }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage("Product added successfully!");
        resetForm();
        onProductAdded && onProductAdded();
      } else {
        setMessage(data.message || "Failed to add product");
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error");
    }
  };

  // UPDATE product
  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:5000/api/products/${editProduct.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, price, description, image }),
      });

      if (res.ok) {
        setMessage("Product updated successfully!");
        resetForm();
        onProductUpdated && onProductUpdated();
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error");
    }
  };

  const resetForm = () => {
    setName("");
    setPrice("");
    setDescription("");
    setImage("");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mt-8">
      <h2 className="text-2xl font-bold mb-4">
        {isEditMode ? "Edit Product" : "Admin Panel - Add Product"}
      </h2>

      {message && <p className="text-green-500 mb-4">{message}</p>}

      <form
        className="flex flex-col gap-3"
        onSubmit={isEditMode ? handleUpdateProduct : handleAddProduct}
      >
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-gray-300 px-4 py-2 rounded"
          required
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border border-gray-300 px-4 py-2 rounded"
          required
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border border-gray-300 px-4 py-2 rounded"
          required
        />

        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="border border-gray-300 px-4 py-2 rounded"
          required
        />

        <button
          type="submit"
          className="mt-2 bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
          {isEditMode ? "Update Product" : "Add Product"}
        </button>
      </form>
    </div>
  );
}
