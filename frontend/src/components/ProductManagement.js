import React, { useState } from "react";
import productsData from "../data/products.json";
import "../styles/ProductManagement.css";

const ProductManagement = () => {
  const [products, setProducts] = useState(productsData);
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    quantity: ""
  });
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addOrUpdateProduct = () => {
    if (!form.name || !form.price || !form.quantity) {
      alert("Please fill in all required fields!");
      return;
    }

    const updatedProducts = [...products];
    if (editIndex !== null) {
      updatedProducts[editIndex] = { ...form };
      setEditIndex(null);
    } else {
      updatedProducts.push({ ...form });
    }

    setProducts(updatedProducts);
    setForm({ name: "", description: "", category: "", price: "", quantity: "" });
  };

  const editProduct = (index) => {
    setForm({ ...products[index] });
    setEditIndex(index);
  };

  const deleteProduct = (index) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  return (
    <div className="product-management">
      <h2>Product Management</h2>

      <div className="form-grid">
        <input name="name" placeholder="Product Name" value={form.name} onChange={handleChange} />
        <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
        <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} />
        <input name="quantity" type="number" placeholder="Quantity" value={form.quantity} onChange={handleChange} />
      </div>

      <button onClick={addOrUpdateProduct}>
        {editIndex !== null ? "Update Product" : "Add Product"}
      </button>

      <table>
        <thead>
          <tr>
            <th>Name</th><th>Description</th><th>Category</th><th>Price</th><th>Quantity</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p, index) => (
            <tr key={index}>
              <td>{p.name}</td>
              <td>{p.description}</td>
              <td>{p.category}</td>
              <td>R{p.price}</td>
              <td style={{ color: p.quantity < 5 ? "red" : "green" }}>{p.quantity}</td>
              <td>{p.quantity < 5 ? "Low Stock" : "In Stock"}</td>
              <td>
                <button onClick={() => editProduct(index)}>Edit</button>
                <button onClick={() => deleteProduct(index)}>Delete</button>
              </td>
            </tr>
          ))}
          {products.length === 0 && (
            <tr>
              <td colSpan={7} style={{ textAlign: "center" }}>No products available.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductManagement;
