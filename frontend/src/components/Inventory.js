import React, { useState, useEffect } from 'react';
import '../styles/Inventory.css';

const Inventory = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    stock: '',
    minStock: '',
    unit: ''
  });

  useEffect(() => {
    // Simulate API call to fetch products
    const fetchProducts = async () => {
      try {
        const response = await fetch('/data/products.json');
        const data = await response.json();
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const updateStock = (id, newStock) => {
    setProducts(products.map(product => 
      product.id === id ? { ...product, stock: newStock } : product
    ));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingProduct) {
      // Update existing product
      setProducts(products.map(product => 
        product.id === editingProduct.id 
          ? { ...product, ...formData, stock: parseInt(formData.stock), minStock: parseInt(formData.minStock) }
          : product
      ));
      setEditingProduct(null);
    } else {
      // Add new product
      const newProduct = {
        id: products.length + 1,
        ...formData,
        stock: parseInt(formData.stock),
        minStock: parseInt(formData.minStock)
      };
      setProducts([...products, newProduct]);
    }
    
    // Reset form
    setFormData({
      name: '',
      category: '',
      stock: '',
      minStock: '',
      unit: ''
    });
    setIsAdding(false);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      stock: product.stock.toString(),
      minStock: product.minStock.toString(),
      unit: product.unit
    });
    setIsAdding(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(product => product.id !== id));
    }
  };

  const cancelEdit = () => {
    setEditingProduct(null);
    setIsAdding(false);
    setFormData({
      name: '',
      category: '',
      stock: '',
      minStock: '',
      unit: ''
    });
  };

  const getStockStatus = (product) => {
    if (product.stock <= product.minStock) return 'critical';
    if (product.stock <= product.minStock * 1.5) return 'warning';
    return 'good';
  };

  if (loading) {
    return <div className="inventory-loading">Loading inventory...</div>;
  }

  return (
    <div className="inventory">
      <h1>Inventory Management</h1>
      
      <div className="inventory-header">
        <p>Total Items: {products.length}</p>
        <button 
          className="add-product-btn"
          onClick={() => setIsAdding(true)}
        >
          + Add New Item
        </button>
      </div>
      
      {isAdding && (
        <div className="product-form-container">
          <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
          <form className="product-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Product Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Main">Main</option>
                <option value="Side">Side</option>
                <option value="Sauce">Sauce</option>
                <option value="Beverage">Beverage</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Current Stock</label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleInputChange}
                required
                min="0"
              />
            </div>
            
            <div className="form-group">
              <label>Minimum Stock</label>
              <input
                type="number"
                name="minStock"
                value={formData.minStock}
                onChange={handleInputChange}
                required
                min="0"
              />
            </div>
            
            <div className="form-group">
              <label>Unit</label>
              <select
                name="unit"
                value={formData.unit}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Unit</option>
                <option value="lbs">Pounds (lbs)</option>
                <option value="kg">Kilograms (kg)</option>
                <option value="gallons">Gallons</option>
                <option value="liters">Liters</option>
                <option value="units">Units</option>
              </select>
            </div>
            
            <div className="form-actions">
              <button type="submit" className="save-btn">
                {editingProduct ? 'Update Product' : 'Add Product'}
              </button>
              <button type="button" className="cancel-btn" onClick={cancelEdit}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
      
      <div className="inventory-table-container">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Category</th>
              <th>Current Stock</th>
              <th>Min Stock</th>
              <th>Unit</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => {
              const status = getStockStatus(product);
              return (
                <tr key={product.id} className={status}>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>
                    <input 
                      type="number" 
                      value={product.stock} 
                      onChange={(e) => updateStock(product.id, parseInt(e.target.value) || 0)}
                      min="0"
                      className="stock-input"
                    />
                  </td>
                  <td>{product.minStock}</td>
                  <td>{product.unit}</td>
                  <td>
                    <span className={`stock-status ${status}`}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </span>
                  </td>
                  <td>
                    <button 
                      className="edit-btn"
                      onClick={() => handleEdit(product)}
                    >
                      Edit
                    </button>
                    <button 
                      className="delete-btn"
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Inventory;