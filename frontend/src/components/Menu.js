import React, { useState } from 'react';
import '../styles/Menu.css';

const Menu = () => {
  const [menuItems, setMenuItems] = useState([
    { id: 1, name: "Buffalo Wings", category: "Wings", price: 12.99, description: "Spicy buffalo sauce", active: true },
    { id: 2, name: "BBQ Wings", category: "Wings", price: 12.99, description: "Sweet BBQ sauce", active: true },
    { id: 3, name: "Garlic Parmesan Wings", category: "Wings", price: 13.99, description: "Garlic and parmesan", active: true },
    { id: 4, name: "Plain Wings", category: "Wings", price: 11.99, description: "No sauce", active: true },
    { id: 5, name: "French Fries", category: "Sides", price: 4.99, description: "Crispy golden fries", active: true },
    { id: 6, name: "Onion Rings", category: "Sides", price: 5.99, description: "Beer-battered rings", active: false },
    { id: 7, name: "Celery Sticks", category: "Sides", price: 3.99, description: "Fresh celery", active: true },
    { id: 8, name: "Carrot Sticks", category: "Sides", price: 3.99, description: "Fresh carrots", active: true }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
    active: true
  });

  const toggleItemStatus = (id) => {
    setMenuItems(menuItems.map(item => 
      item.id === id ? { ...item, active: !item.active } : item
    ));
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingItem) {
      // Update existing item
      setMenuItems(menuItems.map(item => 
        item.id === editingItem.id 
          ? { ...item, ...formData, price: parseFloat(formData.price) }
          : item
      ));
      setEditingItem(null);
    } else {
      // Add new item
      const newItem = {
        id: menuItems.length + 1,
        ...formData,
        price: parseFloat(formData.price)
      };
      setMenuItems([...menuItems, newItem]);
    }
    
    // Reset form
    setFormData({
      name: '',
      category: '',
      price: '',
      description: '',
      active: true
    });
    setShowForm(false);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      price: item.price.toString(),
      description: item.description,
      active: item.active
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this menu item?')) {
      setMenuItems(menuItems.filter(item => item.id !== id));
    }
  };

  const cancelEdit = () => {
    setEditingItem(null);
    setShowForm(false);
    setFormData({
      name: '',
      category: '',
      price: '',
      description: '',
      active: true
    });
  };

  const categories = [...new Set(menuItems.map(item => item.category))];

  return (
    <div className="menu">
      <h1>Menu Management</h1>
      
      <div className="menu-header">
        <h2>Menu Items</h2>
        <button 
          className="add-item-btn"
          onClick={() => setShowForm(true)}
        >
          + Add Menu Item
        </button>
      </div>
      
      {showForm && (
        <div className="menu-form-container">
          <h3>{editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}</h3>
          <form className="menu-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Item Name</label>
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
                <option value="Wings">Wings</option>
                <option value="Sides">Sides</option>
                <option value="Beverages">Beverages</option>
                <option value="Desserts">Desserts</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Price (M)</label>
              <input
                type="number"
                step="0.01"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                required
                min="0"
              />
            </div>
            
            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                rows="3"
              />
            </div>
            
            <div className="form-group checkbox">
              <label>
                <input
                  type="checkbox"
                  name="active"
                  checked={formData.active}
                  onChange={handleInputChange}
                />
                Active
              </label>
            </div>
            
            <div className="form-actions">
              <button type="submit" className="save-btn">
                {editingItem ? 'Update Item' : 'Add Item'}
              </button>
              <button 
                type="button" 
                className="cancel-btn" 
                onClick={cancelEdit}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
      
      {categories.map(category => (
        <div key={category} className="menu-category">
          <h3>{category}</h3>
          <div className="menu-items-grid">
            {menuItems
              .filter(item => item.category === category)
              .map(item => (
                <div key={item.id} className={`menu-item ${item.active ? '' : 'inactive'}`}>
                  <div className="item-info">
                    <h4>{item.name}</h4>
                    <p className="item-description">{item.description}</p>
                    <p className="item-price">R{item.price.toFixed(2)}</p>
                  </div>
                  <div className="item-actions">
                    <button 
                      className={`status-btn ${item.active ? 'active' : 'inactive'}`}
                      onClick={() => toggleItemStatus(item.id)}
                    >
                      {item.active ? 'Active' : 'Inactive'}
                    </button>
                    <button 
                      className="edit-btn"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                    <button 
                      className="delete-btn"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            }
          </div>
        </div>
      ))}
    </div>
  );
};

export default Menu;